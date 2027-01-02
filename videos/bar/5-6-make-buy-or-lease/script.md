---
number: 5.6
title: Make, buy, or lease: // only what differs
subtitle: Some costs stay, no matter what you choose
bear: bicycle
voice: Brendon
spoken: shine
links: Investment Alternatives and Financial Valuation Decision Models: the chapter, its practice questions, and a simulation
---

## Three dollars cheaper (hook)

```screen
# __@ti1* Make it yourself__, or __@ti2* buy it__?
[left 50]
image make-or-buy 1:1 w=470
[right]
big @mb Moon Bear Outdoors // builds kayaks
text @sea It makes __@sea2 its own seats__
--- @cost
# Save __@ti3* $3__ on every seat?
[left 42]
image kayak-shop 1:1 w=460
[right]
table One kayak seat | Cost
- @m Make it ourselves | ((@m2=black $17))
- @b Buy it from a supplier | ((@b2=black $14))
- (total) @s Saved on each one | $3
eq @t $3 × 20,000 seats | @t2 **= __@t3=yellow $60,000?__**
--- @yr
# A year later, profit is __@low=yellow* $40,000 lower__
[left 42]
image loss-inside 1:1 w=430
[right]
list plain
- @n1 The price was __@n1b right__
- @n2 The math was __@n2b right__
- @n3 So __@n3b* which costs__ were wrong?
```

[ti1] Should a company make a part itself, [ti2] or should it buy the part from somebody else? [mb] Moon Bear Outdoors builds kayaks, [sea] and it makes [sea2] its own seats. [cost] Each seat [m] costs [m2] $17 to make. Then a supplier calls. [b] It'll sell Moon Bear the same seat [b2] for $14. [s] That's [ti3] $3 cheaper, [t] and Moon Bear needs 20,000 of them a year. [t2] So it could save [t3] $60,000. Easy, right? [yr] Moon Bear signs the deal. And a year later, its profit is [low] $40,000 lower. [n1] Nobody [n1b] lied about the price, [n2] and nobody [n2b] added wrong. [n3] They just looked at [n3b] the wrong costs. [title] In this video, we'll find out [inside] which costs to look at, and [side] where the money went. We'll see [rent] what an empty room is worth, and [replace] when to replace a machine. Then we'll use the same idea to choose between [lease pv sale] leasing a truck and buying one.

## Which costs would go away? (inside)

```screen
# A decision needs __@ti1 a different cost__
buckets h=250
- @f ![ledger] __@f2* The balance sheet__
  - @f3 All of the cost: __@f4 $17__
- @d ![make-or-buy] __@d2* A decision__
  - @d3 Only what would __@d4 change__
text @rel These are called __@rel2* relevant costs__
--- @open
# __@ti2 Five of the $17__ will not go away
table left Cost of making one seat | Amount | If we stop
- @a Fabric and foam | $4 | @a2 Goes away
- @b Labor | $5 | @b2 Goes away
- @c Variable overhead | $2 | @c2 Goes away
- @s The seat supervisor | $1 | @s2 Goes away
- (hl@h) @e Rent and insurance on the factory | $5 | @e2 Stays
--- @sort
# Do not ask if a cost is __@ti3=yellow fixed__
table left | The supervisor | The rent
- @q1 Is it fixed? | @q1a Yes | @q1b Yes
- @q2 Would it go away? | @q2a __@q2c Yes__ | @q2b __@q2d=yellow No__
- @q3 So it is | @q3a __@q3c* Avoidable__ | @q3b __@q3d* Unavoidable__
- @q4 In the decision? | @q4a Count it | @q4b Leave it out
```

In FAR, [f] when you put a seat on [f2] the balance sheet, [f3] you count all of the factory's overhead. That's [f4] the $17. [d] But [d2] a decision needs [ti1] something else. [d3] It needs only the costs that would [d4] change. [rel] Those are called [rel2] relevant costs. [open] So let's open up the $17. [a] There's $4 of fabric and foam. If Moon Bear stops making seats, [a2] it stops buying fabric. [b] Labor is $5, [b2] and that goes away, too. [c] So does $2 of variable overhead, [c2] like the power for the sewing machines. [s] There's one supervisor, who only looks after the seats. [s2] No more seats, no more job. [e] And then there's $5 for rent and insurance. [e2] The landlord doesn't care who makes the seats. [h] Moon Bear pays that [ti2] either way. [sort] So here's the trap. Don't ask if a cost is [ti3] fixed. [q1] The supervisor's pay [q1a] is fixed, and [q1b] so is the rent. [q2] Ask if it would go away. The supervisor's pay [q2a] [q2c] would. The rent [q2b] [q2d] wouldn't. [q3] The exam calls the first kind [q3a] [q3c] avoidable, and the second [q3b] [q3d] unavoidable. [q4] Count the avoidable cost, [q4a] even though it's fixed. [q4b] And leave the unavoidable one out.

## Side by side (side)

```screen
# Making a seat is __@ti1 $2 cheaper__
svg h=570
<g data-at="same" data-fx="fade"><rect x="330" y="390" width="300" height="108" fill="var(--track)" opacity="0.5" /><rect x="1050" y="390" width="300" height="108" fill="var(--track)" opacity="0.5" /></g>
<g data-at="mk"><column x="330" y="122" width="300" height="264" class="green" /></g>
<g data-at="by"><column x="1050" y="78" width="300" height="308" class="gray" /></g>
<path d="M200 500H1480" stroke="var(--text)" stroke-width="3" />
<g data-at="same" data-fx="fade"><text x="480" y="458" text-anchor="middle" class="ax">$5</text><text x="1200" y="458" text-anchor="middle" class="ax">$5</text><text x="840" y="458" text-anchor="middle" class="ax" hl="same2">Rent and insurance</text><text x="480" y="552" text-anchor="middle">Make</text><text x="1200" y="552" text-anchor="middle">Buy</text></g>
<g data-at="mk2" data-fx="fade"><text x="480" y="103" text-anchor="middle" ring="mk3">$12</text></g>
<g data-at="by" data-fx="fade"><text x="1200" y="59" text-anchor="middle" ring="by2">$14</text></g>
--- @where
# That is __@ti2 where the $40,000 went__
table A year of 20,000 seats | Each | In all
- @w1 Costs that went away | $12 | @w1b $240,000
- @w2 Paid to the supplier | $14 | @w2b $280,000
- (total) @w3 Lower profit | $2 | ((@w3b $40,000))
text @w4 The $17 was for __@w5 the balance sheet__, not for a decision
```

Now put the two choices next to each other. [same] At the bottom, there's the $5 of [same2] rent and insurance. It's under both of them, so it can't help you choose. Leave it out. [mk] On top of that, making a seat costs $4, plus $5, plus $2, plus $1. [mk2] That's [mk3] $12. [by] Buying one costs [by2] $14. So buying isn't $3 cheaper. Making is [ti1] $2 cheaper. [where] And now we can see [ti2] where the money went. [w1] Moon Bear stopped making 20,000 seats, and it saved $12 on each one. [w1b] That's $240,000. [w2] But it paid the supplier $14 for each one, [w2b] and that's $280,000. [w3] So its profit went down by [w3b] $40,000. [w4] The $17 was a real cost. But it was for [w5] the balance sheet, and not for this decision.

## What is the empty room worth? (rent)

```screen
# What if somebody would __@ti1 rent the room__?
[left 54]
image empty-warehouse 4:3 w=640
[right]
big @r1 The shop next door // would pay $60,000 a year
text @r0 Does that __@r0b belong here__?
--- @give
# Making seats __@ti5 gives up the rent__
table left | Keep making seats | Buy the seats
- @g1 Who uses the room? | @g1a Moon Bear Outdoors | @g1b The shop next door
- @g2 Rent each year | @g2a __@g2c=yellow None__ | @g2b $60,000
eq @r2 $60,000 ÷ 20,000 seats | @r3 **= ((@r4 $3)) a seat**
text @oc What you __@oc3 give up__ is an __@oc2* opportunity cost__
--- @now
# With the rent, __@ti2 buying wins__
stack max=15 Make the seat: $15
- @m gray 12 $12 ;; Costs that go away
- @r gray 3 __@rr $3__ ;; The rent given up
stack max=15 Buy the seat: $14
- @b green 14 __@bb $14__ ;; The supplier's price
--- @top
# __@ti3 $15__ is the most to pay
table The supplier asks | Making it costs $15 | So
- @p1 $14 | $1 less | @p1b Buy
- (hl@p2c) @p2 $15 | The same | @p2b No difference
- @p3 $16 | $1 more | @p3b Make
--- @nd
# Then ask what is __@ti4 not in dollars__
cards h=220
- @x1 ![product-test] Quality ;; Are they __@x1b any good__?
- @x2 ![delivery-truck] Delivery ;; Will they come __@x2b on time__?
- @x3 ![in-charge] People ;; What happens to // __@x3b our workers__?
```

Let's change one thing. If Moon Bear stops making seats, it has a big empty room. And say that [ti1] somebody wants to rent it. [r1] The shop next door would pay $60,000 a year. [r0] Does that [r0b] belong here? [give] Well, ask what changes. [g1] If Moon Bear keeps making seats, [g1a] it's using the room. If it buys them, [g1b] the shop gets the room, [g2] [g2b] and pays the $60,000. So making seats [g2a] [g2c] means no rent. It [ti5] gives up $60,000 a year. [r2] Spread that over 20,000 seats, [r3] and it's [r4] $3 each. [oc] This is called an [oc2] opportunity cost. It's what you [oc3] give up by choosing one thing over another. Nobody sends you a bill for it, but it counts. [now] So, making a seat costs [m] the same $12 as before, [r] plus [rr] $3 of rent. That's $15. [b] And buying one is still [bb] $14. [ti2] Now buying wins. [top] The exam likes to ask for the most that you should pay a supplier. Here, it's [ti3] $15. [p1] At $14, [p1b] you buy. [p2] At $15, it costs the same either way, [p2b] [p2c] so it makes no difference. [p3] Any more than that, [p3b] and you're better off making it. [nd] Before you sign, though, ask about the things that are [ti4] not in dollars. [x1] Are the seats [x1b] any good? [x2] Will they come [x2b] on time? [x3] And what happens to [x3b] the people who make them now?

## When to replace a machine (replace)

```screen
# Forget __@ti1=yellow what it cost__
[left 40]
image machine-comes-back 1:1 w=450
[right]
table The old cutting machine | Amount
- @k1 Still on the books | __@k1b=yellow $30,000__
- @k2 Its price today | __@k2b $18,000__
text @kp Keep it or sell it, the $30,000 // is __@kp2 already spent__
text @sunk It is a __@sunk2* sunk cost__
--- @use
# The book value only __@ti2 sets the tax__
table Selling the old machine | Amount
- @u1 Sale price | $18,000
- @u2 Tax saved on the loss, 25% of $12,000 | @u2b 3,000
- (total) @u3 Cash in | ((@u3b $21,000))
text @u4 New machine: $75,000 - $21,000 = __@u4b $54,000 today__
--- @yrs
# Count only the __@ti3 extra depreciation__
table Each year, for three years | Amount | After tax
- @v1 Labor saved | $28,000 | @v1b $21,000
- @v2 New depreciation | @v2b $25,000 | 
- @v3 Old depreciation, given up | @v3b (10,000) | 
- @v4 Extra depreciation, × 25% | @v4b __@v4d $15,000__ | @v4c 3,750
- (total) @v5 Cash each year | | ((@v5b $24,750))
--- @wor
# So replacing it __@ti4 is worth it__
stack max=61550 In: three years of cash, in today's dollars
- @z1 green 61550 __@z1b $61,550__ ;; At 10%
stack max=61550 Out: what it takes today
- @z2 gray 54000 __@z2b $54,000__ ;; The new machine, less the old one's cash
text @z3 Net present value: __@z3b $7,550__
```

The same idea works for [ti1] a machine that you already own. Moon Bear has an old machine that cuts fabric. [k1] It's on the books at [k1b] $30,000, [k2] but it would sell for only [k2b] $18,000 today. So somebody says, "We can't sell it. We still have $30,000 in it." [kp] But if they keep the machine, or if they sell it, that money [kp2] is already spent. [sunk] It's [sunk2] a sunk cost, so leave it out. [use] The book value does just one thing. It [ti2] sets the tax. [u1] Sell the machine for $18,000, and there's a loss of $12,000. [u2] At a 25% tax rate, [u2b] that loss saves $3,000. [u3] So Moon Bear gets [u3b] $21,000 in cash. [u4] The new machine costs $75,000, so this takes [u4b] $54,000 today. [yrs] Now, what changes each year? [v1] The new machine saves $28,000 of labor, [v1b] or $21,000 after tax. Then there's the depreciation, which saves tax, too. [v2] The new machine has [v2b] $25,000 a year. But Moon Bear would have had [v3] some on the old one. [v3b] That was $10,000 a year, and it's gone. [v4] So count only the [ti3] extra, [v4b] [v4d] $15,000. [v4c] That saves $3,750 of tax. [v5] In all, it's [v5b] $24,750 a year. [wor] [z1] At 10%, three years of that are worth [z1b] $61,550 today. [z2] And it takes only [z2b] $54,000 to get them. [z3] So the net present value is [z3b] $7,550, and replacing the machine [ti4] is worth it.

## Lease a truck, or buy it? (lease)

```screen
# Two ways to get __@ti1 the same truck__
[left 42]
image lease-or-buy-van 1:1 w=450
[right]
table Three years with a truck | Amount
- @p1 The lease, each year | $32,000
- @p1b The lease, in all | __@p1c $96,000__
- @p2 The price to buy it | __@p2b $90,000__
text @ny This leaves out __@ny1 the tax__ // and __@ny2 the dates__
--- @owns
# __@ti3 The tax__ depends on who owns it
table left | Lease | Buy
- @t What you deduct | @t1 __@t1b The payments__ | @t2 __@t2b $30,000 of depreciation a year__
- @e At the end | @e1 The truck goes back | @e2 The truck is worn out
--- @rate
# __@ti4 Without a lease__, it needs __@ti2 a loan__
[left 42]
image truck-loan 1:1 w=450
[right]
table The rate to use | Percent
- @i1 The bank's rate | 8%
- @i2 Tax saved on the interest | @i2b (2%)
- (total) @i3 Cost of debt, after tax | ((@i3b 6%))
```

Moon Bear also needs [ti1] a truck, and it can lease one or buy one. It'll drive the same roads either way, so only the cost is different. [p1] The lease is $32,000 at the end of each year, for three years. [p1b] That's [p1c] $96,000 in all. [p2] The truck costs [p2b] $90,000. So, buy it? [ny] Not yet. We haven't looked at [ny1] the tax, or at [ny2] the dates. [owns] Here's [ti3] the tax. [t] If Moon Bear leases the truck, [t1] it deducts [t1b] the payments. [t2] If it owns the truck, it deducts [t2b] the depreciation, $30,000 a year. [e] At the end, [e1] a leased truck goes back, [e2] and this one would be worn out anyway. [rate] Now we need a rate, to bring it all back to today. If Moon Bear [ti4] didn't lease the truck, it would borrow the money. So a lease takes the place of [ti2] a loan, and we use the cost of that loan. [i1] The bank wants 8%. [i2] The interest is deductible, and at 25%, [i2b] that saves 2%. [i3] So the rate is [i3b] 6%. Remember that one. It's the cost of debt, after tax.

## Which one costs less today? (pv)

```screen
# The lease costs __@ti1 $64,152__ today
[left 64]
table Lease | Amount
- @a Payment each year | $32,000
- @b After tax, × 75% | @b2 $24,000
- @c Factor for 3 years at 6% | × 2.673012
- (total) @g Cost today | ((@g2 $64,152))
[right]
image truck-key 1:1 w=340
--- @buy
# Buying costs __@ti2 $69,952__ today
table Buy | Amount
- @d Price of the truck | @d2 $90,000
- @x1 Tax saved each year, 25% of $30,000 | @x2 $7,500
- @x3 In today's dollars, × 2.673012 | @x4 (20,048)
- (total) @y Cost today | ((@y2=black $69,952))
text @win The lease wins by __@win2 almost $6,000__
--- @loan
# Where did __@ti3 the loan__ go?
[left 60]
columns h=360 $ max=90000
- @l0 Borrowed today | 90000
- @l1 green The payments, // in today's dollars | 90000
[right]
list plain
- @l2 The payments are __@l2b after tax__
- @l3 The rate is __@l3b 6%__
- @l4 Do not __@l5=yellow add the interest again__
```

Start with the lease. [a] It's $32,000 a year. [b] The payments save 25% in tax, [b2] so each one really costs $24,000. [c] Multiply by the factor for three years at 6%, [g] and the lease costs [ti1] [g2] $64,152 today. [buy] Now, buying. [d] [d2] The truck is $90,000. [x1] The depreciation is $30,000 a year, and it saves 25% of that, [x2] so $7,500. [x3] Over three years, in today's dollars, [x4] that's about $20,000. [y] So buying costs [ti2] [y2] $69,952. [win] The lease wins, by [win2] almost $6,000, even though its payments add up to more. [loan] You might be wondering what happened to [ti3] the loan. Shouldn't we add the interest? No, and here's why. [l0] It borrows $90,000. [l2] Take the payments on that loan, [l2b] after tax. [l3] Bring them back to today [l3b] at 6%, [l1] and you get the same $90,000. So the loan is already in there. [l4] If you add the interest, [l5] you count it twice.

## What if the truck can be sold? (sale)

```screen
# Now the truck is __@ti1 worth something__ at the end
[left 40]
image truck-sale 1:1 w=450
[right]
table A sale after Year 3 | Amount
- @f1 Price | $12,000
- @f2 Tax on all of it, 25% | @f2t (3,000)
- @f2b After tax | $9,000
- @f3 In today's dollars, × 0.839619 | ((@f3b $7,557))
--- @flip
# The sale makes __@ti2 buying cheaper__
columns h=420 $ max=80000
- @l Lease | 64152
- @b0 Buy, // with no sale | 69952
- @b1 green Buy, // then sell | 62395
--- @own
# __@ti3 Who owns it__ decides the rest
table left | Lease | Buy
- @o1 Its value at the end | The lessor's | @o1b __@o1c* The buyer's__
- @o2 Repairs | Often in the lease | @o2b The buyer's
- @o3 It gets out of date | @o3c The lessor's problem | @o3b The buyer's problem
```

So how safe is that answer? Change one thing. Say that the truck [ti1] isn't worn out after three years. [f1] Moon Bear can sell it for $12,000. [f2] It has already deducted the whole cost, so all $12,000 is taxed. [f2t] At 25%, that's $3,000, [f2b] so it keeps $9,000. [f3] And since that's three years away, it's worth [f3b] $7,557 today. [flip] [l] The lease doesn't change. It's still about $64,000. [b0] Buying was almost $70,000. [b1] With the sale, it drops to $62,395. So now [ti2] buying wins. [own] Only [ti3] the owner can sell the truck. [o1] So a value at the end [o1b] [o1c] goes on the buying side. A leased truck goes back to the lessor. That's the company that owns it. [o2] Repairs are often part of a lease, [o2b] but if you buy the truck, you pay for them. [o3] And if the truck gets out of date, [o3c] that's the lessor's problem, [o3b] and not yours, unless you bought it.

## Ask what would change (recap)

```screen
# Ask __@ti1 what would change__
recap
- @k1 :equal: The same in both choices | @k1b __@k1c* Leave it out__
- @k2 :user: Fixed, but it would go away | @k2b __@k2c* Count it__
- @k3 :key: Rent that you give up | @k3b Add it to __@k3c* making__
- @k4 :history: What the old machine cost | @k4b Only for __@k4c* the tax__
- @k5 :truck: Lease or buy | @k5b Cash and rate, __@k5c* after tax__
- @k6 :calendar-check: Value at the end | @k6b Only __@k6c* the buyer's__
```

So whether it's make, buy, replace, or lease, you ask the same thing: [ti1] what would change? [k1] If a cost is the same in both choices, [k1b] [k1c] leave it out. [k2] If it's fixed, but it would go away, [k2b] [k2c] count it. [k3] If you'd give up some rent, [k3b] add it to the cost of [k3c] making. [k4] What you paid for an old machine [k4b] matters only for [k4c] the tax. [k5] For a lease, [k5b] use cash [k5c] after tax, and the cost of debt after tax. [k6] And any value at the end [k6b] belongs to [k6c] the buyer.

## Where to go next (outro)

[links] The next time you see a cheaper price, ask which costs would really go away. [next] In the next video, a jam company buys its boxes, and it could make them instead. Two machines could do it. One pays for itself sooner, and the other one is worth more.
