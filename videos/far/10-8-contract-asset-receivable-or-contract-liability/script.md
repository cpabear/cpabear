---
number: 10.8
title: Contract asset, receivable, // or contract liability?
subtitle: Who went first, and what is the money waiting for?
bear: scale
voice: Reece
spoken: shine
links: Revenue Recognition: the chapter, practice questions, and simulations
---

## Somebody has to go first (hook)

```screen
# A contract is __@ti1 two promises__
svg h=370
<picture name="panda-shop" x="150" y="290" width="250" height="250" data-at="h1" /><text class="ax" x="150" y="350" text-anchor="middle">The company</text>
<picture name="bakery" x="1430" y="290" width="250" height="250" data-at="h2" /><text class="ax" x="1430" y="350" text-anchor="middle">The customer</text>
<arrow x="310" y="40" width="960" height="92" class="green" data-at="h1" text="Goods and services" />
<arrow x="310" y="180" width="960" height="92" class="gray" way="back" data-at="h2" text="Money" />
</svg>
text @h3 When one of them goes first, __@h3b* the balance sheet shows it__
--- @tm
# Lockheed Martin has __@ti2 all three__
logo lockheed-martin
columns h=430 max=13 $
- @m1 Receivables | ((@m1b 3.9))
- @m2 Contract assets | ((@m2b 13.0))
- @m3 Contract liabilities | ((@m3b=black 11.4))
small In billions, at the end of 2025. Rounded, from Lockheed Martin's Form 10-K.
--- @why
# What stands between __@ti3 you and the money__?
cards h=270
- @w1 ![calendar] Receivable ;; __@w1b Only time__
- @w2 ![phone-ribbon] Contract asset ;; __@w2b Something else__
- @w3 ![coin-jar] Contract liability ;; __@w3b=yellow Work still owed__
```

A contract is [ti1] two promises. [h1] The company promises goods or services, [h2] and the customer promises to pay. [h3] When one of them goes first, [h3b] the balance sheet shows it, on one of three lines. [tm] Lockheed Martin has [ti2] all three. At the end of 2025, it had [m1] [m1b] $3.9 billion of receivables, [m2] [m2b] $13 billion of contract assets, [m3] and [m3b] $11.4 billion of contract liabilities. [why] The names sound alike, but they tell a reader different things about [ti3] the money. [w1] With a receivable, [w1b] only time stands in the way. [w2] With a contract asset, [w2b] something else has to happen first. [w3] And with a contract liability, [w3b] you still owe the work. [title] In this video, we'll learn [ask] two questions that sort them. Then we'll make one sale under [both days deposit due] four sets of payment terms. We'll look at [plan] a plan that's paid up front, and [held] money that's held back on a building. And we'll see [net] what you can't net, and [show] what readers get to see.

## Two questions that sort them (ask)

```screen
# Two questions __@ti1 sort any contract__
flow
- @q1 Who has gone first? | @q1n Customer > Contract liability | Company
- @q2 Is its money waiting for anything but time? | @q2y Yes > Contract asset | No
- @q3 (end) Receivable
text @q4 A bill, or the lack of one, __@q4b=yellow* is not one of the questions__
--- @deal
# Panda Industries sells __@ti2 two machines__
cards h=280
- @d1 ![oven] An oven ;; __@d1b $6,000__
- @d2 ![mixer] A mixer ;; __@d2b $3,000__
text @d3 Two promises, __@d3b $9,000 in all__, and a year that ends on __@d4* December 31__
text @d5 Only __@d5b* the payment terms__ will change
```

So ask [ti1] two questions. [q1] First, who's gone first? [q1n] If it's the customer, you have a contract liability. [q2] If it's the company, is its money waiting for anything but time? [q2y] If it is, that's a contract asset. [q3] If not, it's a receivable. [q4] Notice what we didn't ask: [q4b] whether there's a bill. [deal] Let's try it. Panda Industries sells kitchen machines, and a bakery wants two of them: [ti2] [d1] an oven for [d1b] $6,000, [d2] and a mixer for [d2b] $3,000. [d3] That's [d3b] $9,000 in all, and each machine is a promise of its own. Panda's year ends on [d4] December 31. [d5] The sale stays the same all the way through. Only [d5b] the payment terms change.

## Due once both have arrived (both)

```screen
# Terms 1: due once __@ti1 both have arrived__
svg h=370
<picture name="panda-shop" x="150" y="290" width="250" height="250" /><text class="ax" x="150" y="350" text-anchor="middle">Panda Industries</text>
<picture name="bakery" x="1430" y="290" width="250" height="250" /><text class="ax" x="1430" y="350" text-anchor="middle">The bakery</text>
<arrow x="310" y="40" width="960" height="92" class="green" data-at="a1" text="The oven, in December" />
<path d="M310 246H1270" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text class="ax" x="790" y="220" text-anchor="middle" data-at="a2">Nothing until the mixer comes</text>
</svg>
text @a3 On December 31: __@a3b* a contract asset, $6,000__
--- @ent
# The revenue __@ti2 does not wait__
[left 38]
image oven-alone 1:1 w=460
[right]
journal December, the oven
- @e1 Dr __@e1b* Contract asset__ | 6,000
- @e2 Cr __@e2b Revenue__ | 6,000
--- @jan
# In January, __@ti3 the condition is gone__
[left 62]
journal January, the mixer
- @j1 Dr __@j1b* Accounts receivable__ | 9,000
- @j2 Cr __@j2b Contract asset__ | 6,000
- @j3 Cr __@j3b Revenue__ | 3,000
[right]
image mixer 1:1 w=420
--- @ph
# A phone deal that __@ti4 comes with a condition__
logo t-mobile
[left 38]
image phone-ribbon 1:1 w=460
[right]
big @p1 The phone goes out __@p1b today__
list plain
- @p2 The credits come later, on monthly bills
- @p3 They are "contingent on the customer // __@p3b=line maintaining a service contract.__"
- @p4 So part of the revenue is __@p4b* a contract asset__
small T-Mobile's Form 10-K for 2025
```

Under the first terms, the bakery owes nothing [ti1] until both machines have arrived. [a1] In December, the oven gets there, so Panda has gone first. [a2] But the money is waiting for something, and it isn't only time. Panda still has to deliver the mixer. [a3] So on December 31, it has [a3b] a contract asset. [ent] In the entry, [e1] debit [e1b] the contract asset for $6,000, [e2] and credit [e2b] revenue. The revenue [ti2] doesn't wait, because the bakery already has its oven. [jan] In January, the mixer arrives, and [ti3] nothing stands in the way anymore. [j1] Debit [j1b] accounts receivable for the whole $9,000. [j2] Credit [j2b] the contract asset, [j3] and credit [j3b] revenue for the mixer. [ph] T-Mobile's contract assets come mostly from [ti4] deals like this. [p1] A customer gets a new phone [p1b] today, and T-Mobile records the sale. [p2] The customer also gets credits, on the monthly bills to come. [p3] But those depend on the customer [p3b] keeping the service. [p4] So part of what T-Mobile recorded isn't a receivable. It's [p4b] a contract asset.

## Due 30 days after each one (days)

```screen
# Terms 2: due __@ti1 30 days after each machine__
svg h=370
<picture name="panda-shop" x="150" y="290" width="250" height="250" /><text class="ax" x="150" y="350" text-anchor="middle">Panda Industries</text>
<picture name="bakery" x="1430" y="290" width="250" height="250" /><text class="ax" x="1430" y="350" text-anchor="middle">The bakery</text>
<arrow x="310" y="40" width="960" height="92" class="green" data-at="b1" text="The oven, in December" />
<path d="M310 246H1270" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text class="ax" x="790" y="220" text-anchor="middle" data-at="b2">$6,000, 30 days later</text>
</svg>
text @b3 On December 31: __@b3b* a receivable, $6,000__
--- @en2
# The debit __@ti3 changes, and nothing else__
[left 62]
journal December, the oven
- @w4 Dr __@w4b* Accounts receivable__ | 6,000
- @w5 Cr __@w5b Revenue__ | 6,000
[right]
image oven 1:1 w=400
--- @cmp
# The same oven, and __@ti2 a different risk__
table On December 31 | Terms 1 | Terms 2
- @c1 Revenue | $6,000 | $6,000
- @c2 The money waits for | __@c2b=yellow the mixer__ | __@c2c the calendar__
- @c3 If the mixer never comes | Panda Industries // has a problem | The $6,000 // __@c3b is still due__
- @c4 On the balance sheet | Contract asset | __@c4b* Receivable__
```

Now change one fact. [ti1] Each machine is due 30 days after it arrives. [b1] The oven comes in December, just like before. [b2] But this time, its $6,000 is due in 30 days, whatever happens with the mixer. [b3] Only time stands in the way, so it's [b3b] a receivable. [en2] In the entry, [ti3] only the debit is different. [w4] It goes straight to [w4b] accounts receivable. [w5] The credit is still [w5b] $6,000 of revenue, on the same day. [cmp] Now put the two side by side. [c1] The revenue is the same, $6,000. [c2] But under the first terms, the money waits for [c2b] the mixer, and under the second, it waits for [c2c] the calendar. [c3] So if the mixer never comes, the first Panda has a problem, and the second one [c3b] still gets paid for the oven. That's [ti2] a different risk, [c4] and it's why they get [c4b] different lines.

## A deposit with the order (deposit)

```screen
# Terms 3: a __@ti1 $2,000 deposit__ first
svg h=370
<picture name="panda-shop" x="150" y="290" width="250" height="250" /><text class="ax" x="150" y="350" text-anchor="middle">Panda Industries</text>
<picture name="bakery" x="1430" y="290" width="250" height="250" /><text class="ax" x="1430" y="350" text-anchor="middle">The bakery</text>
<path d="M310 106H1270" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text class="ax" x="790" y="80" text-anchor="middle" data-at="k2">Both machines in January, and $7,000 due 30 days later</text>
<arrow x="310" y="180" width="960" height="92" class="green" way="back" data-at="k1" text="$2,000, in December" />
</svg>
text @k4 The customer __@k4b has gone first__
text @k3 On December 31: __@k3b* a contract liability, $2,000__
--- @kd
# Cash in, but __@ti2=yellow no revenue__
[left 38]
image coin-jar 1:1 w=440
[right]
journal December, the deposit
- @n1 Dr __@n1b Cash__ | 2,000
- @n2 Cr __@n2b* Contract liability__ | 2,000
--- @kj
# The machines __@ti3 pay off the liability__
[left 64]
journal January, both machines arrive
- @n3 Dr __@n3b Contract liability__ | 2,000
- @n4 Dr __@n4b Accounts receivable__ | 7,000
- @n5 Cr __@n5b* Revenue__ | 9,000
[right]
image delivery-truck 1:1 w=400
```

Under the third terms, [k1] the bakery pays [ti1] a $2,000 deposit when it orders, in December. [k2] Both machines come in January, and the other $7,000 is due 30 days after that. [k4] So this time, [k4b] the customer went first. Panda has some of its money, and it hasn't delivered anything. [k3] On December 31, that's [k3b] a contract liability. [kd] In December, [n1] debit [n1b] cash, [n2] and credit [n2b] the contract liability. There's [ti2] no revenue yet, because the bakery has nothing yet. [kj] In January, both machines arrive, and [ti3] that settles what Panda owes. [n3] So debit [n3b] the contract liability. [n4] Debit [n4b] accounts receivable for the other $7,000, [n5] and now, credit [n5b] all $9,000 of revenue.

## Due before anything arrives (due)

```screen
# Terms 4: __@ti1 $9,000 is due__, and nobody has moved
svg h=370
<picture name="panda-shop" x="150" y="290" width="250" height="250" /><text class="ax" x="150" y="350" text-anchor="middle">Panda Industries</text>
<picture name="bakery" x="1430" y="290" width="250" height="250" /><text class="ax" x="1430" y="350" text-anchor="middle">The bakery</text>
<path d="M310 106H1270" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text class="ax" x="790" y="80" text-anchor="middle" data-at="f1">No machines until January</text>
<path d="M310 246H1270" fill="none" style="stroke:var(--road);stroke-width:3;stroke-dasharray:4 14;stroke-linecap:round" />
<text class="ax" x="790" y="220" text-anchor="middle" data-at="f2">$9,000 was due on December 15, and is not paid</text>
</svg>
text @f3 The contract __@f3b=yellow* cannot be canceled__
--- @two
# Now there are __@ti2 two lines at once__
[left 60]
journal December 15, the payment is due
- @g1 Dr __@g1b* Accounts receivable__ | 9,000
- @g2 Cr __@g2b* Contract liability__ | 9,000
[right]
list plain
- @g3 It has a right to __@g3b the money__
- @g4 It owes __@g4b two machines__
- @g5 Revenue: __@g5b=yellow none__
--- @trap
# Two facts that __@ti3 take both lines away__
buckets h=200
- @t1 ![torn-contract] The bakery can cancel
  - @t1b No right to the money
  - @t1c Record nothing // __@t1d* until it pays__
- @t2 ![envelope] It is due on January 15
  - @t2b The bill went out in December
  - @t2c Record nothing // __@t2d* until it is due__
text @t3 A bill by itself is __@t3b=yellow* only paper__
```

The fourth terms are the strange ones. [ti1] The whole $9,000 was due on December 15, [f1] before any machine arrives. [f2] It's December 31, and the bakery hasn't paid. [f3] And the contract [f3b] can't be canceled. Nobody has done a thing, so is there anything to record? [two] Yes. A contract liability starts when the customer pays, or when the payment is due, whichever comes first. [g1] So on December 15, debit [g1b] accounts receivable, [g2] and credit [g2b] a contract liability. [ti2] Two lines at once. [g3] Panda has a right to [g3b] the money, [g4] and it owes [g4b] two machines. [g5] There's still [g5b] no revenue. [trap] But change either of [ti3] two facts, and both lines go away. [t1] If the bakery can cancel, [t1b] Panda has no firm right to the money, [t1c] so it records nothing [t1d] until the bakery pays. [t2] And what if the payment isn't due until January 15? [t2b] Sending the bill in December changes nothing. [t2c] Nobody has gone first, so there's nothing to record [t2d] until it's due. [t3] A bill by itself is [t3b] only paper.

## A year of shows, paid up front (plan)

```screen
# __@ti1 Cub Entertainment__ sells a year of shows
[left 40]
image movie-night 1:1 w=460
[right]
big @s1 __@s1b $30,000__ on October 1
list plain
- @s2 For the next __@s2b 12 months__
- @s3 That is __@s3b $2,500 a month__
--- @pe
# One entry for the cash, __@ti3 and one for each month__
journal October 1, the customer pays
- @p5 Dr Cash | 30,000
- @p5 Cr __@p5b Contract liability__ | 30,000
journal Each month, the shows
- @p6 Dr __@p6b Contract liability__ | 2,500
- @p6 Cr __@p6c* Revenue__ | 2,500
--- @blk
# On December 31, __@ti2 nine months are still owed__
blocks 12 ;; October | September
- @v1 green 3
table December 31 |
- @v2 Earned, 3 × $2,500 | ((@v2b $7,500))
- @v3 (total) Contract liability, 9 × $2,500 | ((@v3b $22,500))
```

A plan that's paid up front works like that deposit, but it runs down a month at a time. [s1] On October 1, a customer pays [ti1] Cub Entertainment [s1b] $30,000 [s2] for [s2b] 12 months of shows. [s3] That's [s3b] $2,500 a month. [pe] The cash goes in [ti3] once. [p5] Debit cash, and credit [p5b] a contract liability, for all $30,000. [p6] Then, each month, Cub gives the customer a month of shows. So debit [p6b] the liability, and credit [p6c] $2,500 of revenue. [blk] By December 31, [v1] three months are gone, [v2] so Cub has earned [v2b] $7,500. [v3] It still owes [ti2] nine months, and that's [v3b] $22,500 of contract liability.

## Money held back on a building (held)

```screen
# A school __@ti1 holds back 10%__
[left 40]
image gym-inspection 1:1 w=480
[right]
big @x1 __@x1b Grizzly Inc.__ is building a gym
list plain
- @x2 It has billed __@x2b $900,000__
- @x3 The school pays 90%, // and holds back __@x3b* $90,000__
- @x4 Until when? __@x4b That decides the line__
--- @ret
# __@ti2 Retainage__ can go either way
buckets h=210
- @y1 ![tenth-bundle] Until the gym passes // its inspection
  - @y1b More than time
  - @y1c __@y1d* With the contract balance__
- @y2 ![calendar] 60 days after the school // has accepted it
  - @y2b Only time
  - @y2c __@y2d* A receivable__
--- @one
# One contract gets __@ti3 one balance__
bridge h=400 $
- @z1 (start) Held back until // the inspection | 90000
- @z2 Billed $900,000, // earned $840,000 | ((@z2b -60000))
- @z3 (total) Contract asset | ((@z3b 30000))
text @z4 Never a contract asset __@z4b=yellow* and a contract liability__ for one contract
```

Builders have a puzzle of their own. [x1] [x1b] Grizzly is building a gym for a school. [x2] It has sent bills for [x2b] $900,000. [x3] The school pays 90% of each one, and [ti1] holds back the rest, [x3b] $90,000 so far. [x4] So what is that money? It depends on [x4b] what it's waiting for. [ret] It's called [ti2] retainage, and it can go either way. [y1] Say that the school keeps it until the gym passes its inspection. [y1b] That's more than time, [y1c] so it belongs [y1d] with the contract's own balance. [y2] But if the school has accepted the gym, and the money comes 60 days later, [y2b] that's only time, [y2c] and [y2d] it's a receivable. [one] The inspection is still ahead, so we have [z1] $90,000 on the asset side. But Grizzly has earned only $840,000, [z2] so its bills are [z2b] $60,000 ahead of the work. [z3] Net the two, and [ti3] this contract has one balance, [z3b] a $30,000 contract asset. [z4] A contract never shows [z4b] both.

## Two contracts, two totals (net)

```screen
# Two contracts at __@ti2 Polar Co.__
table December 31 | Contract A | Contract B
- @c5 Revenue so far | $1,200,000 | $500,000
- @c6 Billed so far | 900,000 | 650,000
- @c7 (label) On the balance sheet | |
- @c8 Contract asset | ((@c8b $300,000)) |
- @c9 Contract liability | | ((@c9b=black* $150,000))
--- @lm
# __@ti1 Lockheed Martin__ keeps two totals apart
logo lockheed-martin
stack max=13 Contract assets: __@l1b $13.0 billion__
- @l1 green 13 The work is ahead of the bills
stack max=13 Contract liabilities: __@l2b=black $11.4 billion__
- @l2 dark 11.4 The money is ahead of the work
text @l3 Do not report __@l3b=yellow* $1.6 billion__
small Rounded, from Lockheed Martin's Form 10-K for 2025
```

So you net within a contract. But what about across contracts? No. [ti2] Polar has two. [c5] On the first, it's earned more [c6] than it's billed, and on the second, it's billed more than it's earned. [c7] So its balance sheet shows both: [c8] [c8b] a $300,000 contract asset, [c9] and [c9b] a $150,000 contract liability. [lm] That's why [ti1] Lockheed Martin's two totals are both so big. [l1] It has [l1b] $13 billion of contract assets, on contracts where the work is ahead of the bills. [l2] It also has [l2b] $11.4 billion of contract liabilities, on contracts where the customer's money is ahead. [l3] It doesn't subtract one from the other and report [l3b] $1.6 billion. That would hide both.

## What the reader gets to see (show)

```screen
# One sale, __@ti1 four balance sheets__
table Payment terms | Contract // asset | Receivable | Contract // liability
- @o1 Due once both arrive | __@o1b $6,000__ | |
- @o2 30 days after each one | | __@o2b $6,000__ |
- @o3 A deposit first | | | __@o3b $2,000__
- @o4 Due before delivery | | __@o4b $9,000__ | __@o4c $9,000__
--- @nam
# The balance sheet may use __@ti2 other names__
logo t-mobile
[left 38]
image magnifier 1:1 w=440
[right]
list plain
- @i1 Most of the contract assets: // __@i1b "Other current assets"__
- @i2 Most of the contract liabilities: // __@i2b "Deferred revenue"__
- @i3 But a reader must be able to tell // a contract asset __@i3b* from a receivable__
small T-Mobile's Form 10-K for 2025
--- @not
# The notes show __@ti3 what became of the old balance__
logo t-mobile
stack max=1219 T-Mobile's contract liabilities, start of 2025: __@u1 $1.22 billion__
- @u2 green 1173 __@u2b* $1.17 billion__ ;; Became revenue in 2025
- @u3 (hatch) 46 $0.05 ;; Did not
list plain
- @u4 The notes also give __@u4b the opening and closing balances__
- @u5 Contract assets, like receivables, // are tested for __@u5b=yellow credit losses__
small Rounded, from T-Mobile's Form 10-K for 2025
```

So here's our sale again, with [ti1] four different year-ends. [o1] If the money waits for the mixer, it's [o1b] a contract asset. [o2] If it only waits for the calendar, it's [o2b] a receivable. [o3] If a deposit comes first, it's [o3b] a contract liability. [o4] And if the money is due before delivery, it's [o4b] a receivable and [o4c] a contract liability. [nam] On a real balance sheet, you may find [ti2] other names. [i1] At T-Mobile, most of the contract assets are inside [i1b] other current assets. [i2] And the contract liabilities are mostly inside [i2b] deferred revenue. That's allowed, [i3] as long as readers can tell a contract asset [i3b] from a receivable. [not] The notes fill in [ti3] the rest. T-Mobile started 2025 with [u1] $1.22 billion of contract liabilities. [u2] During the year, almost all of it, [u2b] $1.17 billion, [u3] became revenue. [u4] The notes give [u4b] the opening and closing balances, too. [u5] And contract assets get tested for [u5b] credit losses, just like receivables, since a customer might not pay.

## The whole thing on one screen (recap)

```screen
# Ask what the money is waiting for
recap
- @r1 :hourglass: Only time | @r1b __@z1* A receivable__
- @r2 :link: Something else, too | @r2b __@z2* A contract asset__
- @r3 :piggy-bank: Paid before the work | @r3b __@z3* A contract liability__
- @r4 :calendar-days: Due before the work | @r4b __@z4* A receivable and a contract liability__
- @r5 :file-text: One contract | @r5b __@z5* One net balance__
- @r6 :files: Many contracts | @r6b __@z6* Two totals, kept apart__
```

Here's the whole thing. [r1] The company went first, and only time is left: [r1b] [z1] a receivable. [r2] If something else has to happen, too, [r2b] it's [z2] a contract asset. [r3] If the customer paid before the work, [r3b] it's [z3] a contract liability. [r4] If the payment is due before the work, and nobody can cancel, [r4b] you have [z4] a receivable and a contract liability. [r5] One contract [r5b] gets [z5] one net balance, [r6] and many contracts [r6b] give you [z6] two totals that you keep apart.

## Where to go next (outro)

[links] So the next time someone says, "They owe us for that," ask one more question: what is the money waiting for? [next] In the next video, we'll see what it costs to win a contract, and which of those costs a company can put on its balance sheet.
