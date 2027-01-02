---
number: 12.8
title: A tax provision in a year // when the rate changes
subtitle: One company, from its books to its balance sheet
bear: graduate
voice: Brendon
spoken: shine
links: Accounting for Income Taxes: the chapter, its practice questions, and a simulation
---

## The rate of a later year (hook)

```screen
# A tax provision __@a0 has two parts__
[left 38]
image calculator-tape 1:1 w=480
[right]
big @a1 It is another name for __@a1b* income tax expense__
list plain
- @a2 Current tax: __@a2b on this year's return__
- @a3 Deferred tax: __@a3b on a later return__
- @a4 So each part can have __@a4b its own rate__
--- @ne
# Nebraska's tax rate __@ne0 goes down in steps__
columns h=300 max=8 %
- @n1 gray 2023 | ((@n1b=black 7.25%))
- @n2 green 2024 | 5.84%
- @n3 green 2025 | 5.20%
- @n4 green 2026 | 4.55%
- @n5 green 2027 | ((@n5b 3.99%))
text @n6 The law passed in 2023, with __@n6b* every step in it__
small Nebraska Revised Statute 77-2734.02. In 2023 and 2024, on income over $100,000.
--- @up
# Union Pacific counted it __@up0 in 2023__
logo union-pacific
list plain
- @u1 Four states __@u1b changed their taxes__ on companies
- @u2 They are Nebraska, Iowa, Kansas, and Arkansas
big @u3 Deferred tax expense for 2023: __@u3b* $114 million lower__
text @u4 Most of the new rates __@u4b had not started yet__
small Union Pacific's Form 10-K for 2023
```

A tax provision [a0] has two parts. [a1] It's just another name for [a1b] income tax expense. [a2] The current tax [a2b] is on this year's return. [a3] The deferred tax [a3b] is on a later one. [a4] So each part can have [a4b] its own rate. Here's what that looks like for real. [ne] In 2023, Nebraska passed a law that lowers its tax on companies, [ne0] one step at a time. [n1] It was [n1b] 7.25% that year. [n2] Then it goes down [n3] each year, [n4] [n5] until it's [n5b] 3.99% in 2027. [n6] And [n6b] every step was in the law from the start. [up] Union Pacific, the railroad, has its headquarters there. [u1] Four states [u1b] changed their taxes that year, [u2] and Nebraska was one of them. [u3] So Union Pacific's deferred tax expense was [u3b] $114 million lower, [up0] all of it in 2023. [u4] And most of the new rates [u4b] hadn't even started yet. [title] In this video, we'll take one company through a year like that. We'll see [plan] what we need, and in what order. We'll sort out [rates] the three rates, and find [taxable] taxable income, [current] this year's tax, [balances] the deferred taxes, [change] and how much they changed. Then we'll write [entry] the entry, and [check] check the answer.

## What you need, and in what order (plan)

```screen
# Polar Mobility Inc. makes __@b0 wheelchairs__
[left 38]
image medical-supplies 1:1 w=500
[right]
big @b1 It earned __@b1b $900,000__ before tax in Year 2
list plain
- @b2 It needs __@b2b* its tax expense__ for the year
- @b3 And it needs what goes __@b3b on the balance sheet__
--- @ord
# Each step __@ord0 feeds the next one__
list numbers
- @c1 __@c1b Rates__ ;; @c1c Which one goes with which year
- @c2 __@c2b Taxable income__ ;; @c2c From the books to the return
- @c3 __@c3b Current tax__ ;; @c3c Taxable income, at this year's rate
- @c4 __@c4b Deferred taxes__ at year-end ;; @c4c All the differences, at the later rate
- @c5 __@c5b Deferred tax expense__ ;; @c5c How much those balances changed
- @c6 __@c6b* Tax expense__ ;; @c6c Current and deferred together
```

Polar Mobility makes [b0] wheelchairs. [b1] In Year 2, it earned [b1b] $900,000 before tax. [b2] Now it needs [b2b] its tax expense for the year, [b3] and the amounts that go [b3b] on the balance sheet. [ord] Do it in this order, because each step [ord0] feeds the next one. [c1] First, [c1b] the rates. [c1c] Which one goes with which year? [c2] Then [c2b] taxable income, [c2c] so you go from the books to the return. [c3] That gives you [c3b] the current tax, [c3c] at this year's rate. [c4] Next come [c4b] the deferred taxes at year-end, [c4c] with all the differences, at the later rate. [c5] The deferred tax expense [c5b] [c5c] is how much those balances changed. [c6] And when you put current and deferred together, [c6b] [c6c] you have the tax expense.

## Three rates, two jobs (rates)

```screen
# There are __@d0 three rates__ in the news
[left 38]
image tax-director 1:1 w=500
[right]
table The rate | Where it comes from
- @d1 __@d1b 25%__ | The rate for Year 2
- @d2 __@d2b 20%__ | A new law, from Year 3 on
- @d3 __@d3b=yellow 15%__ | A bill that has not passed
--- @li
# By year-end, __@li0 20% is the law__
timeline pad=0 0..3
- @e1 year gray 0..1 Year 2: __@e1b 25%__
- @e2 year green 1..3 Year 3 and later: __@e2b 20%__
- @e3 0.8 __@e3b* The law is signed__ ;; October
- @e4 1 ^ Year-end
--- @jo
# Give each rate __@jo0 its job__
table What you work out | The rate
- @f1 The tax on Year 2's income | __@f1b* 25%__
- @f2 Deferred taxes at the end of Year 2 | __@f2b* 20%__
- @f3 Anything from the bill | __@f3b=yellow None__
```

Start with the rates. Polar Mobility's tax director has read about [d0] three of them. [d1] [d1b] 25% is the rate for Year 2. [d2] [d2b] 20% is in a new law, and it begins in Year 3. [d3] And [d3b] 15% is in a bill, but the bill hasn't passed. [li] Put that on a line. [e1] Year 2's income is taxed at [e1b] 25%. [e3] The new law [e3b] was signed in October, [e4] so at year-end, [li0] it's already the law. [e2] From Year 3 on, the rate is [e2b] 20%. [jo] So give each rate [jo0] its job. [f1] Year 2's income gets [f1b] 25%. [f2] The deferred taxes at year-end get [f2b] 20%, because that's the rate when they'll come back. [f3] And the bill? It isn't a law, so 15% [f3b] has no job at all.

## From the books to the return (taxable)

```screen
# One item __@g0 never reverses__
[left 38]
image fine-notice 1:1 w=480
[right]
big @g1 Polar Mobility Inc. paid __@g1b a $10,000 fine__
list plain
- @g2 The books count it as an expense
- @g3 The return __@g3b=yellow never deducts it__
- @g4 So __@g4b* add back $10,000__
--- @de
# The return takes __@de0 more depreciation__
columns h=300 $
- @h1 gray On the books | 100000
- @h2 green On the return | 240000
text @h3 So __@h3b* take off $140,000__
--- @wa
# For warranties, __@wa0 compare the two amounts__
[left 38]
image wheelchair-repair 1:1 w=480
[right]
table Free repairs, Year 2 | Amount
- @i1 Expense on the books | $70,000
- @i2 Paid, so deducted on the return | (40,000)
- @i3 (double) Add back | ((@i3b $30,000))
--- @re
# Rent is taxed __@re0 when the cash comes in__
[left 38]
image dock-renter 1:1 w=480
[right]
big @j1 In December, a tenant pays __@j1b $40,000__
list plain
- @j2 It is for the first half of Year 3
- @j3 On the books: __@j3b income in Year 3__
- @j4 On the return: __@j4b income in Year 2__
- @j5 So __@j5b* add $40,000__
--- @ti
# Put them together for __@ti0 taxable income__
table Polar Mobility Inc., Year 2 | Amount
- @k1 Income before tax | $900,000
- @k2 Fine | 10,000
- @k3 Extra depreciation | (140,000)
- @k4 Warranties | 30,000
- @k5 Rent received early | 40,000
- @k6 (double) Taxable income | ((@k6b $840,000))
```

Now go from the books to the return. There are four differences, and one of them [g0] never reverses. [g1] The company paid [g1b] a $10,000 fine. [g2] The books count it as an expense, [g3] but the return [g3b] never deducts it. [g4] So [g4b] add it back. The other three do reverse. [de] First, depreciation. [h1] The books have $100,000, [h2] and the return has [de0] $240,000. [h3] So [h3b] take off the extra $140,000. [wa] Second, warranties. [i1] The books have $70,000 of expense for free repairs. [i2] But only $40,000 was paid, and that's what the return deducts. [i3] So [wa0] the difference to add back is [i3b] $30,000. [re] Third, rent. Polar Mobility rents out a building that it doesn't need. [j1] In December, the tenant pays [j1b] $40,000, [j2] for the first half of Year 3. [j3] On the books, that's [j3b] income in Year 3. [j4] But rent is taxed [re0] when the cash comes in, so on the return, it's [j4b] income in Year 2. [j5] So [j5b] add $40,000. [ti] Now put them together, [ti0] and you have taxable income. [k1] Start with $900,000. [k2] Add the fine, [k3] take off the extra depreciation, [k4] add the warranties, [k5] and add the rent. [k6] That comes to [k6b] $840,000.

## This year's tax (current)

```screen
# Current tax uses __@cu0 this year's rate__
[left 38]
image tax-return 1:1 w=460
[right]
eq @l1 $840,000 | @l2 × 25% | @l3 = ((@l3+0.3 $210,000))
text @l4 The new 20% __@l4b=yellow* does not touch it__
--- @pa
# It paid most of that __@pa0 during the year__
tacct Income taxes payable
- @m1 left Paid in four parts | 200,000
- @m2 right Year 2's tax | 210,000
- @m3 right (total) Still to pay | ((@m3b 10,000))
```

The current tax uses [cu0] this year's rate. [l1] So take the $840,000, [l2] at 25%, [l3] and that's $210,000. [l4] The new rate [l4b] doesn't touch it, because all of this is on Year 2's return. [pa] Does Polar Mobility have to pay all of that now? No, because it [pa0] paid most of it during the year. [m1] It sent $200,000 to the IRS in four parts, and it debited income taxes payable each time. [m2] The tax for the year goes on the other side. [m3] So there's [m3b] $10,000 left to pay.

## The deferred taxes at year-end (balances)

```screen
# First, add up __@ba0 each whole difference__
table Differences | Start of Year 2 | This year | End of Year 2
- @o1 Depreciation | $220,000 | @o1b $140,000 | @o1c __@o1c+0.2 $360,000__
- @o2 Warranties | 60,000 | @o2b 30,000 | @o2c __@o2c+0.2 90,000__
- @o3 Rent | 0 | @o3b 40,000 | @o3c __@o3c+0.2 40,000__
--- @wh
# Then ask what happens __@wh0 to later taxes__
buckets h=200
- @p1 ![factory-machine] Depreciation
  - @p2 Less to deduct later
  - @p3 More tax later: __@p3b=yellow* a liability__
- @p4 ![wheelchair-repair] Warranties and rent
  - @p5 Deducted later, // or not taxed again
  - @p6 Less tax later: __@p6b* an asset__
--- @tw
# All of it gets __@tw0 the later rate, 20%__
table End of Year 2 | Difference | At 20%
- @q1 Depreciation: liability | $360,000 | ((@q1b=black $72,000))
- @q2 Warranties | $90,000 | @q2b $18,000
- @q3 Rent | 40,000 | @q3b 8,000
- @q4 (double) Asset | $130,000 | ((@q4b $26,000))
text @q5 No valuation allowance: it expects __@q5b enough income__
--- @ol
# The old part needs __@ol0 the new rate, too__
stack max=83000 If the old part stays at 25%
- @ol1 gray 55000 __@ol1b $55,000__ ;; Old $220,000, at 25%
- @ol2 dark 28000 __@ol2b $28,000__ ;; New $140,000, at 20%
text @ol3 That is $83,000, and it's __@ol3b=yellow too much__
stack @ol4 max=83000 If all of it is at 20%
- @ol4 green 72000 __@ol4b* $72,000__ ;; The whole $360,000
```

Next, the deferred taxes. You need [ba0] each whole difference, and not only this year's part. [o1] Depreciation was $220,000 when the year began. [o1b] This year adds $140,000, [o1c] so now it's $360,000. [o2] Warranties were $60,000. [o2b] Add $30,000, [o2c] and you have $90,000. [o3] The rent is new, [o3b] [o3c] so it's just $40,000. [wh] Then ask what happens [wh0] to later taxes. [p1] The return took its depreciation early, [p2] so there's less to deduct later. [p3] That means more tax, and it's [p3b] a liability. [p4] Warranties and rent go the other way. [p5] The repairs will be deducted later, and the rent won't be taxed again. [p6] That means less tax, and it's [p6b] an asset. [tw] And all of it gets [tw0] the later rate, 20%. [q1] The liability is [q1b] $72,000. [q2] The warranties [q2b] are worth $18,000, [q3] and the rent, [q3b] $8,000. [q4] So the asset is [q4b] $26,000. [q5] Polar Mobility expects [q5b] enough income to use it all, so it doesn't need a valuation allowance. [ol] Watch the old part of the liability, because it needs [ol0] the new rate, too. [ol1] If you leave the old $220,000 at 25%, that's [ol1b] $55,000. [ol2] This year's $140,000, at 20%, [ol2b] adds $28,000. [ol3] And you'd have [ol3b] $83,000, which is too much. [ol4] Every dollar that's left gets 20%, so it's [ol4b] $72,000.

## How much did they change? (change)

```screen
# Deferred tax expense __@ch0 is the change__
table Year 2 | Start, at 25% | End, at 20% | Change
- @s1 Liability | $55,000 | $72,000 | @s1b __@s1b+0.2 $17,000__
- @s2 Asset | 15,000 | 26,000 | @s2b __@s2b+0.2 (11,000)__
- @s3 (double) Deferred tax expense | | | ((@s3b $6,000))
--- @nr
# What did the new rate __@nr0 do on its own__?
list plain
- @t1 The year began with $220,000 and $60,000
- @t2 One less the other is __@t2b $160,000__
eq @t3 $160,000 | @t4 × 5% | @t5 = ((@t5+0.3 $8,000))
text @t6 So the new rate __@t6b* takes $8,000 off__ the expense
--- @ty
# What did this year's differences add?
table This year | Amount
- @ty1 Extra depreciation | $140,000
- @ty2 Warranties and rent | (70,000)
- @ty3 (total) Net difference | $70,000
eq @ty4 $70,000 | @ty5 × 20% | @ty6 = ((@ty6+0.3 $14,000))
--- @br
# So the __@br0 $6,000__ has two parts
bridge h=390 $
- @v1 (start) Start // of year | 40000
- @v2 This year's // differences | +14000
- @v3 The new // rate | -8000
- @v4 (total) End // of year | ((@v4b 46000))
--- @wy
# All of it belongs __@wy0 to Year 2__
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @x1 The law was __@x1b* signed in Year 2__
- @x2 It starts in Year 3, // but __@x2b=yellow that doesn't matter__ here
```

So how much did those balances change? That's [ch0] the deferred tax expense. [s1] The liability started at $55,000, and now it's $72,000. [s1b] That's $17,000 more. [s2] The asset went from $15,000 to $26,000, [s2b] and that takes off $11,000. [s3] So the deferred tax expense is [s3b] $6,000. [nr] What did the new rate [nr0] do on its own? It changed the old differences. [t1] The year began with $220,000 of depreciation, and $60,000 of warranties. [t2] One less the other is [t2b] $160,000. [t3] On that, [t4] the rate fell by 5 points, [t5] and that's $8,000. [t6] So the new rate [t6b] takes $8,000 off the expense. [ty] And what did this year's differences add? [ty1] There's $140,000 of extra depreciation. [ty2] Take off the $70,000 of warranties and rent, [ty3] and $70,000 is left. [ty4] [ty5] At 20%, [ty6] that adds $14,000. [br] So the $6,000 [br0] has two parts. Look at the net liability, which is the liability less the asset. [v1] It started at $40,000. [v2] This year's differences added $14,000. [v3] The new rate took off $8,000. [v4] And it ends at [v4b] $46,000, which is $6,000 higher. [wy] All of it belongs [wy0] to Year 2. [x1] That's when the law was [x1b] signed. [x2] It only starts in Year 3, [x2b] but that doesn't matter here.

## The entry and the statements (entry)

```screen
# Tax expense is __@en0 current and deferred__
[left 38]
image coins 1:1 w=440
[right]
eq @y1 $210,000 | @y2 + $6,000 | @y3 = ((@y3+0.3 $216,000))
text @y4 That is __@y4b the provision for Year 2__
--- @jr
# The entry has __@jr0 four lines__
journal End of Year 2
- @w1 Dr __@w1b Income tax expense__ | 216,000
- @w2 Dr __@w2b Deferred tax asset__ | 11,000
- @w3 Cr __@w3b Deferred tax liability__ | 17,000
- @w4 Cr __@w4b Income taxes payable__ | 210,000
text @w5 Credit payable for __@w5b=yellow the whole $210,000__, not $10,000
--- @st
# Here is where __@st0 each amount goes__
[left 47]
statement Income statement | Year 2
- @z1 Income before tax | $900,000
- @z2 (label) Income tax expense |
- @z2 > Current | 210,000
- @z3 > Deferred | 6,000
- @z4 (total) Total tax expense | 216,000
- @z5 (double) Net income | ((@z5b $684,000))
[right]
statement Balance sheet | Year 2
- @z6 (label) Current liabilities |
- @z6 > Income taxes payable | __@z6b $10,000__
- @z7 (label) Noncurrent liabilities |
- @z7 > Deferred tax liability | __@z7b 46,000__
```

Now put the two parts [en0] together. [y1] Take $210,000 of current tax, [y2] add $6,000 of deferred tax, [y3] and the tax expense is $216,000. [y4] So that's [y4b] the provision for Year 2. [jr] So the entry has [jr0] four lines. [w1] Debit [w1b] income tax expense for $216,000. [w2] Debit [w2b] the deferred tax asset for the $11,000 that it grew. [w3] Credit [w3b] the deferred tax liability for the $17,000 that it grew. [w4] And credit [w4b] income taxes payable for $210,000. [w5] That last line is where people slip. It's [w5b] the whole year's tax, because the payments were recorded when they were made. [st] Here's where [st0] each amount goes. [z1] The income statement starts with $900,000. [z2] It shows the current tax [z3] and the deferred tax, [z4] $216,000 in all. [z5] So net income is [z5b] $684,000. [z6] On the balance sheet, the [z6b] $10,000 still to pay is current. [z7] The liability and the asset go together, as one noncurrent amount of [z7b] $46,000.

## Check it another way (check)

```screen
# Does __@ck0 $216,000__ make sense?
table What gets taxed, now or later | Amount
- @aa1 Income before tax, plus the fine | $910,000
- @aa2 All of it at 25% | $227,500
- @aa3 Old differences, 5 points less | (8,000)
- @aa4 This year's $70,000, 5 points less | (3,500)
- @aa5 (double) Income tax expense | ((@aa5b $216,000))
--- @wi
# What if the law came __@wi0 four months later__?
timeline pad=0 0..2
- @bb1 year gray 0..1 Year 2
- @bb2 year green 1..2 Year 3
- @bb3 0.8 __@bb3b=black October__ ;; What happened
- @bb4 1.17 ^ __@bb4b* February__ ;; What if?
--- @so
# Then Year 2 __@so0 would use the old law__
table Year 2 | Signed in October | Signed in February
- @cc1 Rate for deferred taxes | 20% | @cc1b __@cc1b+0.2 25%__
- @cc2 Tax expense | $216,000 | @cc2b ((@cc2b+0.2 $227,500))
list plain
- @cc3 The effect would count __@cc3b* in Year 3__
- @cc4 If it is large, __@cc4b tell the reader__ in Year 2's notes
```

Does [ck0] $216,000 make sense? Here's another way to get there. [aa1] Over the years, the company will be taxed on $910,000. That's its income, plus the fine. [aa2] If all of it were taxed at 25%, that's $227,500. [aa3] But the old differences will cost 5 points less, and that's $8,000. [aa4] This year's $70,000 will cost 5 points less, too, and that's $3,500. [aa5] Take both off, and you get [aa5b] $216,000 again. One more thing. [wi] What if the law came [wi0] four months later? [bb1] [bb3] It was signed in [bb3b] October. [bb2] [bb4] Say that it was signed in [bb4b] February of Year 3 instead. [so] Then Year 2 [so0] would use the old law. [cc1] At year-end, the rate for later years [cc1b] would still be 25%. [cc2] So the tax expense [cc2b] would be $227,500. [cc3] The effect of the new rate would count [cc3b] in Year 3. [cc4] And if it's large, the company [cc4b] tells the reader about it in Year 2's notes.

## On one screen (recap)

```screen
# A tax provision, step by step
recap
- @re1 :calendar: Rates | @re1b Use a law only __@re1c* once it is signed__
- @re2 :receipt-text: Current tax | @re2b Taxable income, at __@re2c* this year's rate__
- @re3 :scale: Deferred taxes | @re3b Every whole difference, at __@re3c* the later rate__
- @re4 :arrow-up-down: Deferred expense | @re4b __@re4c* The change__ in those balances
- @re5 :pen-line: The entry | @re5b Payable gets __@re5c* the whole current tax__
```

Here it all is on one screen. [re1] Look at the rates first, and [re1b] use a law only [re1c] once it's signed. [re2] For the current tax, [re2b] take taxable income at [re2c] this year's rate. [re3] For the deferred taxes, [re3b] take every whole difference at [re3c] the later rate. [re4] The deferred tax expense [re4b] is [re4c] the change in those balances. [re5] And in the entry, [re5b] the payable gets [re5c] the whole current tax.

## Where to go next (outro)

[links] So before you calculate anything, match each rate to its year, and the rest is arithmetic. [next] In the next video, we'll see why one year's tax can end up on several lines of the financial statements, and how to split it. [date] See you then.
