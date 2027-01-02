---
number: 12.7
title: Four tax questions // when plans change
subtitle: A new rate, a loss, an allowance, and an audit
bear: rocket
voice: Tegan
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## The year it happens (hook)

```screen
# Four things can __@ti1 change tax expense__
cards h=190
- @a1 ![government] __@a1+0.2 A new rate__
- @a2 ![small-harvest] __@a2+0.2 A bad year__
- @a3 ![worried] __@a3+0.2 A doubt__
- @a4 ![audit] __@a4+0.2 An audit__
text @a5 Each one goes into tax expense // __@a5b* in the year that it happens__
--- @be
# Berkshire Hathaway's __@ti2 liabilities fell__
logo berkshire-hathaway
stack max=35.6 Cut in its deferred tax liabilities, in billions: __@b1 $35.6__
- @b2 green 29.6 __@b2b $29.6__ ;; Lower tax expense in 2017
- @b3 gray 6.0 __@b3b $6.0__ ;; For customers of its utilities
small Rounded, from Berkshire Hathaway's Form 10-K for 2017. The federal rate went from 35% to 21%.
--- @bw
# It recorded that __@ti3 before the new rate began__
logo berkshire-hathaway
timeline pad=0 0..2
- @b01 year green 0..1 2017
- @b02 year gray 1..2 2018
- @b4 0.95 __@b4b* The law is enacted__ ;; In December
- @b5 1 ^ The new rate starts ;; January 1
```

Part of a year's tax expense is about other years, and that part [ti1] can change. [a1] The government can set a new tax rate. [a2] The company can have a bad year. [a3] It can start to doubt that it'll use an asset. [a4] Or the time for an audit can run out. The rule is the same for all of them. [a5] Each change goes into tax expense [a5b] in the year that it happens. [be] Look at Berkshire Hathaway, which had very large deferred tax liabilities. In 2017, a new law cut the tax rate, and [ti2] those liabilities fell by about [b1] $35.6 billion. [b3] About [b3b] $6 billion of that was set aside for the customers of its utilities. [b2] The other [b2b] $29.6 billion lowered its tax expense. [bw] And look at the dates. [b01] [b4] The law was enacted [b4b] in December 2017. [b02] [b5] The new rate only started in 2018. But the whole change [ti3] was in the 2017 statements. [title] In this video, we'll follow one company for five years, and answer four questions out loud. First, [rate] the tax rate goes up, [mix] and then we make that harder. Next, [loss] it has a very bad year, [use] and uses the loss. Then [doubt] a doubt gets smaller, [audit] and time runs out for the IRS. At the end, we'll put [total] one whole year together, and [sheet] see what can be netted.

## Question 1: the rate goes up (rate)

```screen
# Panda Industries makes kites, and __@ti1 repairs them__
[left 38]
image broken-kites 1:1 w=500
[right]
big @c1 Year 1: a __@c0* warranty__ of __@c1b $200,000__
list plain
- @c2 On the books: __@c2b an expense now__
- @c3 On the return: __@c3b* a deduction later__
--- @la
# The law changes __@ti2 in November of Year 1__
timeline pad=0 0..2
- @d0 year green 0..1 Year 1: 21%
- @d00 year gray 1..2 Year 2: __@d0b 25%__
- @d1 0.55 ^ Proposed ;; Do nothing
- @d2 0.85 __@d2b* Enacted__ ;; Change the balance
text @d3 What does that do to __@d3b* Year 1's tax expense__?
--- @re
# The asset is worth __@ti3 $8,000 more__
table End of Year 1 | Repairs | Rate | Asset
- @e1 Before the law | $200,000 | 21% | ((@e1b=black $42,000))
- @e2 After the law | 200,000 | 25% | ((@e2b $50,000))
- @e3 (double) Goes up by | | | ((@e3b $8,000))
--- @en
# It lowers __@ti4 Year 1's tax expense__
journal End of Year 1
- @f1 Dr __@f1+0.3 Deferred tax asset__ | 8,000
- @f2 Cr __@f2+0.3* Income tax expense__ | 8,000
text @f3 Tax on the Year 1 return: __@f3b still 21%__
```

Panda Industries makes kites, and when one breaks, [ti1] it repairs it for free. [c1] That's [c0] a warranty, and at the end of Year 1, it expects [c1b] $200,000 of repairs. [c2] On its books, that's [c2b] an expense already. [c3] On its tax return, it'll be [c3b] a deduction later, when it does the work. So Panda has a deferred tax asset. [la] [d0] The tax rate for Year 1 is 21%. [d1] That summer, someone proposes a higher rate, and Panda does nothing. [d2] But [ti2] in November, the law [d2b] is enacted, [d00] and it sets the rate at [d0b] 25%, starting in Year 2. So here's the first question. [d3] What does that do to [d3b] Year 1's tax expense? [re] [e1] Before the law, the asset was 21% of $200,000. That's [e1b] $42,000. [e2] The repairs will be deducted in later years, so now they'll save 25%, or [e2b] $50,000. [e3] So the asset is worth [ti3] [e3b] $8,000 more. [en] [f1] Debit the asset, because each repair will save more tax. [f2] Credit income tax expense, and that lowers it [ti4] in Year 1, when the law was enacted. [f3] Don't touch the tax on the Year 1 return. That's [f3b] still at 21%.

## The same law, two harder versions (mix)

```screen
# With a liability, the new rate __@ti1 costs more__
buckets h=210
- @g1 ![broken-kites] __@g1+0.2 A $200,000 deduction later__
  - @g2 Saves $8,000 more
  - @g3 Tax expense __@g3b* goes down__
- @g4 ![bills] __@g4+0.2 $200,000 of income later__
  - @g5 Costs $8,000 more
  - @g6 Tax expense __@g6b=yellow* goes up__
--- @sc
# What if 25% starts __@ti2 only in Year 3__?
timeline pad=0 0..2
- @h1 year gray 0..1 Year 2: 21%
- @h2 year green 1..2 Year 3: 25%
- @h3 span gray 0..1 Repairs: __@h3b $80,000__
- @h4 span green 1..2 Repairs: __@h4b $120,000__
text @h5 The law is still __@h5b* enacted in Year 1__
--- @st
# Give each year __@ti3 its own rate__
table Asset, end of Year 1 | Repairs | Enacted rate | Tax saved
- @i1 In Year 2 | $80,000 | 21% | ((@i1b=black $16,800))
- @i2 In Year 3 | 120,000 | 25% | ((@i2b $30,000))
- @i3 (double) The asset | $200,000 | | ((@i3b $46,800))
text @i4 It was $42,000, so tax expense goes down by __@i4b* $4,800__
```

Now make it harder. What if Panda had a liability instead? [g1] With the asset, a deduction in a later year [g2] saves $8,000 more, [g3] so tax expense [g3b] goes down. [g4] But say that Panda had $200,000 of income that will be taxed later. [g5] Then a higher rate [ti1] costs it $8,000 more, [g6] and tax expense [g6b] goes up. So a higher rate isn't always bad news, and a lower rate isn't always good news. [sc] Here's another version. [h5] The law is still [h5b] enacted in Year 1, but the 25% starts [ti2] only in Year 3. [h1] [h3] Panda will do [h3b] $80,000 of the repairs in Year 2, [h2] [h4] and [h4b] $120,000 in Year 3. [st] So you give each year [ti3] its own rate. [i1] The first part saves 21%, or [i1b] $16,800. [i2] The second part saves 25%, or [i2b] $30,000. [i3] Together, the asset is [i3b] $46,800. [i4] It was $42,000, so tax expense goes down by only [i4b] $4,800.

## Question 2: a very bad year (loss)

```screen
# In Year 2, __@ti1 there is no wind__
[left 38]
image no-wind 1:1 w=500
[right]
big @j1 Panda Industries loses __@j1b $300,000__
list plain
- @j2 For taxes: __@j2b* a net operating loss__
- @j3 Not back to Year 1, // only __@j3b* forward to later years__
--- @j0
# The loss creates __@ti2 a $75,000 asset__
eq @k1 $300,000 | @k1+0.4 × 25% | @k2 = ((@k2+0.4 $75,000))
journal End of Year 2
- @k3 Dr __@k3+0.3 Deferred tax asset__ | 75,000
- @k4 Cr __@k4+0.3* Income tax benefit__ | 75,000
```

In Year 2, [ti1] there's almost no wind, and nobody buys a kite. [j1] On its tax return, Panda loses [j1b] $300,000. [j2] That's [j2b] a net operating loss. [j3] It can't go back to Year 1, but it can go [j3b] forward to later years, with no time limit. [j0] The rate in those years is 25%, [k1] [k2] so the loss can save [ti2] $75,000. [k3] Debit a deferred tax asset for that, because Panda expects to use it all. [k4] And credit an income tax benefit, so that the bad year looks a little less bad.

## Use it in Year 3 and Year 4 (use)

```screen
# In Year 3, the wind __@ti1 comes back__
[left 38]
image windy-day 1:1 w=500
[right]
big @l1 It earns __@l1b $200,000__
list plain
- @l2 What is the asset // __@l2b at the end of Year 3__?
- @l3 The loss can cover // only __@l3b* 80% of the income__
--- @y3
# The asset goes down __@ti2 to $35,000__
table The loss | Amount | At 25%
- @m1 Start of Year 3 | $300,000 | $75,000
- @m2 Used: 80% of $200,000 | (160,000) | @m2b (40,000)
- @m3 (double) End of Year 3 | $140,000 | ((@m3b $35,000))
--- @nl
# Do not use __@m4=yellow all of the $200,000__
[left 38]
image coin-jar 1:1 w=460
[right]
eq @m5 $300,000 | @m5+0.4 - $200,000 | @m6 = $100,000
eq @m7 $100,000 | @m7+0.4 × 25% | @m8 = __@m8b=yellow $25,000__
text @m9 Look for __@m9b* the 80% limit__ first
--- @y4
# In Year 4, __@ti3 the limit does not matter__
stack max=400000 Income in Year 4: __@n0 $400,000__
- @n1 green 140000 __@n1b* $140,000__ ;; All that is left // of the loss
- @n3 gray 260000 __@n3b $260,000__ ;; Still taxed
- (mark) @n2 320000 80%: $320,000
--- @y5
# Use __@ti4 the smaller of the two__
table Tax for the year, at 25% | Year 3 | Year 4
- @o1 Income after the loss | $40,000 | $260,000
- @o2 Current tax | $10,000 | @o2b $65,000
- @o3 The asset that it used | 40,000 | @o3b 35,000
- @o4 (double) Tax expense | ((@o4a=black $50,000)) | ((@o4b $100,000))
```

In Year 3, the wind [ti1] comes back. [l1] Before the loss, Panda earns [l1b] $200,000. So the second question is this. [l2] What's the asset [l2b] at the end of Year 3? [l3] Remember that a loss can cover only [l3b] 80% of a year's income. [y3] [m1] Panda starts with $300,000 of loss. [m2] It can use 80% of $200,000, which is $160,000, and that takes [m2b] $40,000 off the asset. [m3] It has $140,000 of loss left, so the asset [ti2] is [m3b] $35,000. [nl] Some people forget the limit, and use [m4] all $200,000. [m5] [m6] Then $100,000 is left, [m7] [m8] and the asset is [m8b] $25,000. That's too low, so look for [m9] [m9b] the 80% limit first. [y4] In Year 4, Panda earns [n0] $400,000. [n2] The limit is 80% of that, $320,000. [n1] But it only has [n1b] $140,000 of loss left, so this time [ti3] the limit doesn't matter. It uses all of it, [n3] and [n3b] $260,000 is still taxed. [y5] So you always compare what's left with the limit, and use [ti4] the smaller one. [o1] In Year 4, that leaves $260,000 of income, [o2] and the current tax on it is [o2b] $65,000. [o3] The rest of the asset is used up, and that adds [o3b] $35,000. [o4] So the expense is [o4b] $100,000, and in Year 3 it was [o4a] $50,000. Both are 25% of the income before the loss.

## Question 3: a doubt gets smaller (doubt)

```screen
# The doubt began __@ti1 at the end of Year 4__
[left 38]
image worried 1:1 w=460
[right]
big @p1 The largest customer leaves
list plain
- @p2 Deferred tax asset: __@p2b $60,000__
- @p3 Valuation allowance: __@p3b $20,000__
--- @oe
# In Year 5, __@ti2 a very large order__ comes in
[left 38]
image big-order 1:1 w=500
[right]
big @p4 Panda Industries expects good years
list plain
- @p5 The asset grows to __@p5b $75,000__
- @p6 Only __@p6b $5,000__ is still in doubt
- @p7 What happens to // __@p7b Year 5's tax expense__?
--- @nt
# Compare __@ti3 the net amounts__
table At the end of | Year 4 | Year 5
- @q1 Deferred tax asset | $60,000 | $75,000
- @q2 Valuation allowance | (20,000) | (5,000)
- @q3 (double) Net asset | ((@q3a=black $40,000)) | ((@q3b $70,000))
--- @hf
# One line is __@ti5=yellow only half of the answer__
table What changed in Year 5 | Amount
- @q4 The asset grew | $15,000
- @q5 The allowance got smaller | 15,000
- @q6 (double) Tax expense goes down by | ((@q6b $30,000))
--- @je
# Both changes __@ti4 lower tax expense__
journal End of Year 5
- @r1 Dr __@r1+0.3 Deferred tax asset__ | 15,000
- @r2 Dr __@r2+0.3 Valuation allowance__ | 15,000
- @r3 Cr __@r3+0.3* Income tax expense__ | 30,000
```

The third question is about a doubt. [ti1] At the end of Year 4, [p1] Panda's largest customer leaves. [p2] By then, it has a new asset of [p2b] $60,000, from repairs that it hasn't done yet. [p3] It isn't sure that it'll use all of that, so it sets up an allowance of [p3b] $20,000. [oe] Then, in Year 5, a chain of toy stores [ti2] sends a very large order. [p4] Now Panda expects good years again. [p5] The asset grows to [p5b] $75,000, because there are more repairs to come. [p6] And only [p6b] $5,000 of it is still in doubt. [p7] What does all of that do to [p7b] Year 5's tax expense? [nt] The safe way is to compare [ti3] the net amounts. [q1] [q2] At the end of Year 4, the net asset was [q3] [q3a] $40,000. Now it's [q3b] $70,000. [hf] Where did that come from? [q4] The asset grew by $15,000, [q5] and the allowance got smaller by $15,000. If you look at just one line, you get [ti5] only half of the answer. [q6] Together, they lower tax expense by [q6b] $30,000. [je] The entry shows both. [r1] Debit the asset, because it grew. [r2] Debit the allowance, because there's less doubt. [r3] And credit income tax expense for $30,000, so [ti4] both changes lower it.

## Question 4: time runs out (audit)

```screen
# One deduction in Year 1 __@ti1 was not certain__
stack max=40000 Tax saved on the Year 1 return: $40,000
- @s1 gray 25000 __@s1b $25,000__ ;; Counted in Year 1
- @s2 green 15000 __@s2b* $15,000__ ;; A liability, // in case the IRS says no
--- @tl
# In Year 5, the IRS __@ti2 can't look any more__
timeline pad=0 0..5
- @t0 year gray 0..1 Year 1
- @t00 year gray 1..2 Year 2
- @t01 year gray 2..3 Year 3
- @t02 year gray 3..4 Year 4
- @t03 year green 4..5 Year 5
- @t1 1.6 Year 1 return filed
- @t2 4.6 __@t2b* Time runs out__
- @t3 span green 1.6..4.6 The IRS can still look
--- @tj
# The liability goes away, __@ti5 in Year 5__
journal Year 5
- @t4 Dr __@t4+0.3 Liability for unrecognized tax benefits__ | 15,000
- @t5 Cr __@t5+0.3* Income tax expense__ | 15,000
text @t6 Year 1 is __@t6b=yellow* not restated__
--- @tv
# It happened __@ti3 at Travelers__, too
logo travelers
[left 38]
image missed-date 1:1 w=460
[right]
big @v1 Early 2023: __@v1b $211 million__
list plain
- @v2 The time ran out for // __@v2b one tax question__
- @v3 Its effective rate for the year: __@v3b 11%__
- @v4 In 2024: __@v4b 19%__
small Rounded, from Travelers' Form 10-K for 2025.
```

The last question goes back to an old return. [s1] In Year 1, Panda took a deduction that saved $40,000 of tax, but the IRS [ti1] might not agree with it. So it counted only [s1b] $25,000, [s2] and it's had a liability for the other [s2b] $15,000 since then. [tl] [t0] [t00] It filed that return [t1] in Year 2, [t3] and from then on, the IRS had three years to look at it. [t01] Year 3 went by, [t02] and so did Year 4, and nobody ever asked. [t03] Then, in Year 5, [t2] [t2b] the time runs out, [ti2] and the IRS can't look any more. [tj] So the liability goes away, too. [t4] Debit it for $15,000, because Panda won't have to pay it. We're leaving out the interest here. [t5] And credit income tax expense, [ti5] in Year 5. [t6] Year 1 [t6b] isn't restated. [tv] The same thing happened [ti3] at Travelers, the insurance company. [v1] Early in 2023, it recorded a tax benefit of [v1b] $211 million, [v2] because the time ran out for [v2b] one tax question. [v3] That helped to bring its effective tax rate for the year down to [v3b] 11%. [v4] A year later, without it, the rate was [v4b] 19%.

## Put Year 5 together (total)

```screen
# Year 5's tax expense is __@ti1 $45,000__
statement Panda Industries ;; Income statement, Year 5 | Amount
- @w1 Income before tax | $300,000
- (label) Income tax expense
- @w2 > Tax on this year's return | 90,000
- @w3 > Net asset went up | (30,000)
- @w4 > Time ran out on Year 1 | (15,000)
- @w5 (total) __@w5b Total income tax expense__ | 45,000
- @w6 (double) Net income | $255,000
--- @ch
# Check it: 25%, __@ti2 less two changes of plan__
bridge h=330 $
- @x1 (start) 25% of $300,000 | ((@x1b=black 75000))
- @x2 Less doubt | __@x2b -15000__
- @x3 Time ran out | __@x3b -15000__
- @x4 (total) Tax expense | ((@x4b 45000))
text @x8 The extra repairs __@x8b only move tax__ to another year
--- @er
# The effective rate is __@ti3 15%, not 25%__
[left 38]
image report 1:1 w=460
[right]
eq @x5 $45,000 | @x5+0.4 ÷ $300,000 | @x6 = ((@x6+0.4 15%))
text @x7 The next year, it could be __@x7b* 25% again__
```

Now put all of Year 5 together. [w1] Panda's income before tax is $300,000. [w2] The tax on this year's return is $90,000. [w3] The net asset went up, so take off $30,000. [w4] And time ran out on Year 1, so take off $15,000. [w5] That leaves [w5b] tax expense of [ti1] $45,000, [w6] and net income of $255,000. [ch] Does that make sense? [x1] 25% of $300,000 is [x1b] $75,000. [x8] The extra repairs [x8b] only move tax to another year, so they don't matter here. But two plans changed, [ti2] and both changes were good news. [x2] There was less doubt, [x2b] and that's $15,000 less. [x3] Time ran out, [x3b] and that's another $15,000. [x4] So you're back at [x4b] $45,000. [er] [x5] Divide that by $300,000, [x6] and the effective rate [ti3] is only 15%. [x7] Good news like this comes once, so next year, it could be [x7b] 25% again.

## What can be netted? (sheet)

```screen
# Panda Industries has __@ti0 assets and liabilities__
[left 38]
image three-folders 1:1 w=460
[right]
big @y01 When can you net them?
list plain
- @y02 They are for __@y02b* the same company__
- @y03 And for __@y03b* the same government__
--- @fe
# Net __@ti1 one government at a time__
buckets h=190
- @y1 ![government] __@y1+0.2 Federal__
  - @y2 Liability: $110,000
  - @y3 Net asset: ($70,000)
  - @y4 Together: __@y4b* a $40,000 liability__
- @y6 ![statehouse] __@y6+0.2 State__
  - @y7 Asset: $10,000
  - @y8 On its own: __@y8b* a $10,000 asset__
--- @sh
# So the balance sheet shows __@ti2 two lines__
statement Panda Industries ;; Balance sheet, end of Year 5 | Amount
- (label) Noncurrent assets
- @z1 > __@z1+0.3 Deferred tax asset, state__ | $10,000
- (label) Noncurrent liabilities
- @z2 > __@z2+0.3 Deferred tax liability, federal__ | 40,000
text @z3 Not one line of $30,000: __@z3b=yellow* a state saving can't pay a federal tax__
```

How does this look on the balance sheet? Panda has [ti0] both deferred tax assets and liabilities. [y01] You can net them only when [y02] they're for [y02b] the same company, [y03] and [y03b] the same government. [fe] [y1] For the federal tax, [y2] say that its machines gave it a liability of $110,000, years ago. [y3] Take off the net asset of $70,000. [y4] That's [y4b] a liability of $40,000. [y6] But Panda also has [y7] an asset of $10,000 for its state tax. [y8] That one [y8b] stays on its own, because you net [ti1] one government at a time. [sh] So the balance sheet has [ti2] two lines, and both are noncurrent. [z1] There's a $10,000 asset for the state, [z2] and a $40,000 liability for the federal tax. [z3] You can't make them one line of $30,000, because [z3b] a saving on state tax can't pay a federal bill.

## On one screen (recap)

```screen
# Record every change __@ti1 in the year that it happens__
recap
- @u1 :landmark: New rate | @u1b When it is enacted, __@u1c* for the years it covers__
- @u2 :wind: Loss | @u2b What is left, or 80% of income: __@u2c* the smaller__
- @u3 :circle-question-mark: Doubt | @u3b Compare __@u3c* the net asset__, before and after
- @u4 :hourglass: Audit | @u4b Time runs out: __@u4c* the liability goes away__
- @u5 :scale: Balance sheet | @u5b Net __@u5c* one government at a time__
```

Here it is on one screen. You record every change [ti1] in the year that it happens. [u1] A new rate counts [u1b] when it's enacted, [u1c] for the years that it covers. [u2] A loss covers what's left of it, [u2b] or 80% of the income, [u2c] whichever is smaller. [u3] For a doubt, [u3b] compare [u3c] the net asset, before and after. [u4] When the time for an audit runs out, [u4b] [u4c] the liability goes away. [u5] And on the balance sheet, [u5b] you net [u5c] one government at a time.

## Where to go next (outro)

[links] So when a question tells you about a change, find its date first, and you'll know whose expense it is. [next] In the next video, we'll take one company from its books to its balance sheet, in a year when the tax rate changes.
