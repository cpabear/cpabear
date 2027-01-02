---
number: 12.11
title: Check a draft tax // provision and its note
subtitle: The rate table, the taxes paid, and the balance sheet
bear: checklist
voice: Wren
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## What the tax note has to say (hook)

```screen
# The income tax note __@n0 explains the tax__
[left 38]
image notes 1:1 w=460
[right]
big @n00 It answers __@n00b three questions__
list plain
- @n1 Why isn't the tax __@n1b just 21% of income__?
- @n2 How much tax was __@n2b really paid__, and where?
- @n3 What is __@n3b still to come__?
--- @al
# Every company shows __@al1 three splits__
table What | How it is split
- @a1 Income before tax | @a1b __@a1c* United States__ and __@a1d* other countries__
- @a2 Income tax expense | @a2b __@a2c* Federal, state, and foreign__
- @a3 Income taxes paid | @a3b __@a3c* Federal, state, and foreign__
--- @pu
# A public company __@pu1 shows more__
buckets h=210
- @p1 ![stock-exchange-bell] A public company
  - @p2 Adds __@p2b* a table__ that explains its tax rate
- @p3 ![family-staff] A private company
  - @p4 Can explain it __@p4b* in words__
```

A company's financial statements have a note about income taxes. [n0] It explains the tax, [n00] and answers [n00b] three questions. [n1] Why isn't the tax [n1b] just 21% of income? [n2] How much tax was [n2b] really paid, and where? [n3] And what's [n3b] still to come, in later years? [al] To answer them, every company shows [al1] three splits. [a1] It splits its income before tax [a1b] between [a1c] the United States and [a1d] other countries. [a2] It splits its tax expense [a2b] into [a2c] federal, state, and foreign. [a3] And it does the same [a3b] with the taxes [a3c] it paid. [pu] But a public company [pu1] shows more. [p1] [p2] It adds [p2b] a table that explains its tax rate, line by line. [p3] A private company [p4] can explain that [p4b] in words. [title] In this video, we'll check a draft of one company's tax note. We'll look at [draft] its rate table, [fixes cutoff] find what's wrong, and [fixed] fix it. Then we'll check [paid] the taxes it paid, and [balance uncertain] the balance sheet.

## The draft of the rate table (draft)

```screen
# Panda Industries makes __@b0 bamboo chairs__
[left 38]
image bamboo-chairs 1:1 w=480
[right]
big @b1 It is __@b1b a public company__
eq @b2 $1,000,000 | @b3 × 21% | @b4 = ((@b4+0.3=black $210,000))
text @b5 But its tax expense is ((@b5b $220,000))
--- @ef
# So its tax rate __@ef0 isn't 21%__
eq @ef1 $220,000 | @ef2 ÷ $1,000,000 | @ef3 = ((@ef3+0.3 22%))
list plain
- @ef4 This is the __@ef4b* effective tax rate__
- @ef5 The table has to go __@ef5b from 21% to 22%__
--- @dr
# Here is __@dr0 the draft__
doc Panda Industries, Year 2: draft
- @d1 Tax at the U.S. rate | 21.00%
- @d2 State taxes | 4.74%
- @d3 Foreign taxes | (1.40%)
- @d4 Extra depreciation | (0.63%)
- @d5 Credits and other | (2.34%)
- @d6 (total) Effective tax rate | ((@d6b=yellow 21.37%))
text @d7 The real rate is 22%, so __@d7b=yellow something is wrong__
```

Panda Industries makes [b0] bamboo chairs. [b1] It's [b1b] a public company, so it needs that table. [b2] In Year 2, it earned $1,000,000 before tax. [b3] At the U.S. rate, 21%, [b4] you'd expect a tax of $210,000. [b5] But its tax expense is [b5b] $220,000. [ef] So its tax rate [ef0] isn't 21%. [ef1] Take the $220,000, [ef2] and divide it by income. [ef3] That's 22%, [ef4] and it's called [ef4b] the effective tax rate. [ef5] So the table has to take you [ef5b] from 21% to 22%. [dr] Now, a new accountant wrote [dr0] this draft. [d1] It starts at 21%. [d2] It adds 4.74% for state taxes. [d3] It takes off 1.40% for foreign taxes, [d4] 0.63% for extra depreciation, [d5] and 2.34% for credits and other things. [d6] And it ends at [d6b] 21.37%. [d7] But the real rate is 22%, so [d7b] something's wrong. In fact, there are four things to fix.

## Four things to fix (fixes)

```screen
# First, it needs __@x0 the dollars, too__
[left 38]
image marked-return 1:1 w=460
[right]
list plain
- @x1 The draft has __@x1b=yellow only percentages__
- @x2 The table needs __@x2b* dollars and percentages__
- @x3 So it starts at __@x3b $210,000__, and 21.00%
--- @te
# Second, __@te0=yellow take out the depreciation__
buckets h=200
- @t1 ![tax-return] This year
  - @t2 The tax is __@t2b $6,300 lower__
- @t3 ![calendar] Later years
  - @t4 The tax is __@t4b $6,300 higher__
text @t5 The expense __@t5b* does not change__, so the rate doesn't, either
--- @ck
# That one line was __@ck0 the whole gap__
[left 38]
image puzzle-fit 1:1 w=440
[right]
eq @ck1 21.37% | @ck2 + 0.63% | @ck3 = ((@ck3+0.3 22.00%))
list plain
- @ck4 The total is right now
- @ck5 But the table __@ck5b=yellow is not finished__
--- @lu
# Third, two lines __@lu0=yellow hide too much__
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @u1 "Foreign taxes" hides __@u1b which countries__
- @u2 "Credits and other" hides __@u2b three different things__
- @u3 Anything big needs __@u3b* its own line__
--- @st
# Fourth, the state line __@st0 needs a few words__
[left 38]
image region 1:1 w=480
[right]
list plain
- @s1 No need for __@s1b a line for each state__
- @s2 But name the states that make up // __@s2b* more than half__ of it
```

[x0] First, it needs the dollars, too. [x1] The draft has [x1b] only percentages. [x2] The table has to show [x2b] both, dollars and percentages. [x3] So its first line is [x3b] $210,000, and 21%. [te] Second, [te0] take out the depreciation. It's a temporary difference. [t1] It makes this year's tax [t2] [t2b] $6,300 lower, [t3] but it makes the tax in later years [t4] [t4b] $6,300 higher. So less current tax, and more deferred tax. [t5] The expense, which has both, [t5b] doesn't change, and the tax rate doesn't, either. [ck] And that one line was [ck0] the whole gap. [ck1] Take the draft's 21.37%, [ck2] put back the 0.63%, [ck3] and you're at 22%. [ck4] So the total is right now, [ck5] but the table [ck5b] isn't finished. [lu] Third, two of its lines [lu0] hide too much. [u1] "Foreign taxes" doesn't tell you [u1b] which countries. [u2] "Credits and other" hides [u2b] three different things. [u3] Anything big needs [u3b] its own line, and we'll see in a minute what counts as big. [st] And fourth, the line for state taxes [st0] needs a few words. [s1] You don't need [s1b] a line for each state. [s2] But under the table, you name the states that make up [s2b] more than half of it.

## How big is big? (cutoff)

```screen
# The cutoff is __@c0 5% of the expected tax__
[left 38]
image scale 1:1 w=460
[right]
eq @c1 $210,000 | @c2 × 5% | @c3 = ((@c3+0.3 $10,500))
list plain
- @c4 At the cutoff, or above it: __@c4b* its own line__
- @c5 Below it: __@c5b with the other small ones__
--- @ty
# Now try __@ty0 each item__
table What it does to the tax | Amount | $10,500 or more?
- @i1 Ireland, with a lower tax rate | @i1b $16,000 less | @i1c __@i1c+0.2 Yes__
- @i2 Canada, with a higher tax rate | @i2b $2,000 more | @i2c __@i2c+0.2=yellow No__
- @i3 Credit for research | @i3b $30,000 less | @i3c __@i3c+0.2 Yes__
- @i4 Tax-free interest on city bonds | @i4b $8,400 less | @i4c __@i4c+0.2=yellow No__
```

How big does an item have to be? The cutoff is [c0] 5% of the expected tax. [c1] Take the $210,000, [c2] and 5% of it [c3] is $10,500. [c4] Anything at that amount, or above it, gets [c4b] its own line. [c5] Anything below it goes in [c5b] with the other small ones. [ty] Now try [ty0] each item. [i1] Ireland has a lower tax rate, [i1b] and that saves $16,000. [i1c] So it gets a line. [i2] Canada's rate is a little higher, [i2b] and that costs $2,000. [i2c] No line. [i3] Panda gets a tax credit for its research, [i3b] and that's $30,000. [i3c] It gets a line. [i4] And it earned some tax-free interest on city bonds, [i4b] which saves $8,400. [i4c] That's under the cutoff, so the table doesn't have to name it.

## The corrected table (fixed)

```screen
# What do the state taxes __@h0 really cost__?
[left 38]
image statehouse 1:1 w=480
[right]
big @h1 It pays the states __@h1b $60,000__
eq @h2 $60,000 | @h2+0.5 × 21% | @h3 = __@h3+0.3 $12,600__
text @h4 That is how much __@h4b federal tax it saves__
eq @h5 $60,000 | @h5+0.4 - $12,600 | @h6 = ((@h6+0.3 $47,400))
--- @fx
# This table goes __@f0 from 21% to 22%__
table tight Panda Industries, Year 2 | Dollars | Percent
- @f1 Tax at the U.S. rate | $210,000 | 21.00%
- @f2 State taxes, net of the federal saving | ((@f2b=black 47,400)) | 4.74%
- @f3 Ireland | (16,000) | (1.60%)
- @f4 Other countries | 2,000 | 0.20%
- @f5 Research credit | (30,000) | (3.00%)
- @f6 Valuation allowance | 15,000 | 1.50%
- @f7 Income that is never taxed | (8,400) | (0.84%)
- @f8 (double) Income tax expense | @f8b ((@f8b+0.2 $220,000)) | @f8c ((@f8c+0.2 22.00%))
--- @ca
# The items go into __@ca0 eight groups__
table tight About where the tax is | About what caused it
- @g1 1. State and local taxes | @g5 5. Tax credits
- @g2 2. Foreign taxes | @g6 6. Valuation allowances
- @g3 3. New tax laws and rates | @g7 7. Items never taxed or deducted
- @g4 4. Taxes across borders | @g8 8. Unrecognized tax benefits
text @g9 None of them is for __@g9b=yellow* temporary differences__
```

One line needs a little work first. What do the state taxes [h0] really cost? [h1] Panda pays the states [h1b] $60,000. [h2] But it can deduct that on its federal return, [h3] and that saves $12,600 [h4] [h4b] of federal tax. [h5] So the real cost, net of the federal saving, [h6] is $47,400. [fx] Now here's the corrected table, [f0] from 21% to 22%. [f1] It starts with $210,000. [f2] State taxes add [f2b] $47,400. [f3] Ireland has its own line, [f4] and Canada goes under other countries. [f5] The research credit takes off $30,000. [f6] The valuation allowance adds $15,000, for credits that Panda may never use. [f7] And the city bonds are in a line for income that's never taxed. [f8] Add it all up, and you get [f8b] $220,000, [f8c] or 22%. [ca] A public company puts its items into [ca0] eight groups, always the same ones. [g1] State and local taxes. [g2] Foreign taxes, by country. [g3] New tax laws and rates. [g4] Special taxes on business across borders. [g5] Then tax credits. [g6] Valuation allowances. [g7] Items that are never taxed, or never deducted. [g8] And unrecognized tax benefits, for deductions that the IRS may not accept. [g9] None of the eight is for [g9b] temporary differences.

## The taxes it paid (paid)

```screen
# The draft says it paid __@q0=yellow $210,000__
[left 38]
image money-back 1:1 w=480
[right]
big @q1 Show the taxes paid, __@q1b* net of refunds__
eq @q2 $210,000 | @q3 - $10,000 | @q4 = ((@q4+0.3 $200,000))
--- @sp
# Split it __@sp0 three ways__
stack max=200000 Income taxes paid: $200,000
- @sp1 gray 110000 __@sp1b $110,000__ ;; Federal
- @sp2 dark 60000 __@sp2b $60,000__ ;; State
- @sp3 green 30000 __@sp3b $30,000__ ;; Foreign
--- @na
# Then name each place with __@na0 5% or more__
table 5% of $200,000 is $10,000 | Paid | On its own?
- @r1 California | $51,000 | @r1b __@r1b+0.2* Yes__
- @r2 Oregon | 9,000 | @r2b __@r2b+0.2=yellow No__
- @r3 Ireland | 22,000 | @r3b __@r3b+0.2* Yes__
- @r4 Canada | 8,000 | @r4b __@r4b+0.2=yellow No__
--- @tc
# So there are __@tc0 two cutoffs__
buckets h=200
- @k1 ![scale] In the rate table
  - @k2 5% of __@k2b the expected tax__
  - @k3 $10,500
- @k4 ![cash] For taxes paid
  - @k5 5% of __@k5b the taxes paid__
  - @k6 $10,000
--- @ot
# The other two splits __@ot0 have to tie__
table Panda Industries, Year 2 | Before tax | Tax expense
- @o1 Federal | | $132,000
- @o2 State | | 60,000
- @o3 United States | $800,000 |
- @o4 Foreign | 200,000 | 28,000
- @o5 (double) Total | @o5b ((@o5b+0.2=black $1,000,000)) | @o5c ((@o5c+0.2 $220,000))
--- @go
# Two things __@go0 are gone from the note__
[left 38]
image filing-cabinet 1:1 w=460
[right]
list plain
- @go1 How unrecognized tax benefits // might change __@go1b in 12 months__
- @go2 The total of __@go2b differences at subsidiaries__ // with no deferred tax
- @go3 Neither one is __@go3b=yellow required now__
```

Next, the taxes it paid. This part is for public and private companies alike. The draft says [q0] $210,000. [q1] But you have to show taxes [q1b] net of refunds. [q2] Panda paid that much, [q3] and then the IRS sent $10,000 back. [q4] So the right figure is $200,000. [sp] Split it [sp0] three ways. [sp1] [sp1b] $110,000 was federal, [sp2] [sp2b] $60,000 went to states, [sp3] and [sp3b] $30,000 went abroad. [na] Then name each place that got [na0] 5% or more of the total. 5% of $200,000 is $10,000. [r1] California got $51,000, [r1b] so name it. [r2] Oregon got $9,000, [r2b] so you don't have to. [r3] Ireland got $22,000. [r3b] Name it. [r4] Canada got $8,000. [r4b] You can leave it out. [tc] So watch out. There are [tc0] two cutoffs. [k1] In the rate table, [k2] it's 5% of [k2b] the expected tax, [k3] $10,500. [k4] For taxes paid, [k5] it's 5% of [k5b] the taxes paid, [k6] $10,000. [ot] Now check [ot0] the other two splits. [o1] The expense is $132,000 federal, [o2] $60,000 state, [o4] and $28,000 foreign. [o3] Income is $800,000 in the United States, and $200,000 abroad. [o5] They have to agree with the income statement, [o5b] $1,000,000 of income, [o5c] and $220,000 of tax. [go] And two things [go0] are gone from the note. Companies used to have to say [go1] how their unrecognized tax benefits might change [go1b] in the next 12 months. [go2] They also gave a total for the [go2b] differences at their subsidiaries, if they recorded no deferred tax on them. [go3] If a draft still has either one, [go3b] it isn't required any more.

## The balance sheet (balance)

```screen
# The draft has __@y0 these deferred taxes__
table Panda Industries, Year 2 | Government | Amount
- @y1 Liability: depreciation | Federal | $150,000
- @y2 Asset: repairs under warranty | Federal | 25,000
- @y3 Asset: tax credits carried forward | Federal | 35,000
- @y4 Asset: state tax losses | __@y4b State__ | 18,000
--- @ml
# Three rules __@ml0 put them in place__
list numbers
- @m1 Everything is __@m1b* noncurrent__ ;; @m1c The draft had the repairs in current assets
- @m2 Take off __@m2b* the valuation allowance__ first ;; @m2c $15,000, for the tax credits
- @m3 Net only within __@m3b* one government__ ;; @m3c The draft mixed state and federal
```

Last, the balance sheet. [y0] The draft has these deferred taxes. [y1] There's a federal liability of $150,000, from depreciation. [y2] There are two federal assets. One is $25,000, for repairs under warranty. [y3] The other is $35,000 of tax credits that Panda can carry forward. [y4] And there's an asset of $18,000 for state taxes, [y4b] so it belongs to another government. [ml] Three rules [ml0] put them in place. [m1] One, everything is [m1b] noncurrent. [m1c] The draft had the repairs in current assets, because Panda will make them next year. That doesn't matter. [m2] Two, take off [m2b] the valuation allowance first. [m2c] That's $15,000, for the credits that it may not use. [m3] And three, net only within [m3b] one government. [m3c] The draft took the state asset off the federal liability, and that's not allowed.

## A tax benefit that isn't sure (uncertain)

```screen
# One deduction __@v0 may not hold up__
[left 38]
image audit 1:1 w=480
[right]
big @v1 It is an __@v1b* unrecognized tax benefit__
list plain
- @v0a If the IRS says no, Panda Industries // __@v0b owes more tax__
- @v1c That would be ((@v1d $10,000))
--- @wg
# Where does __@wg0 the $10,000__ go?
fork
- @v2 Is there a loss or credit to use instead of cash? | @v2b No > Show a liability
- @v3 (end) Take it off // __@v3b that asset__
--- @ne
# Now work out __@ne0 the federal amount__
bridge h=390 $
- @w1 (start) Liability | 150000
- @w2 Two assets | -60000
- @w3 Valuation // allowance | +15000
- @w4 Unrecognized // benefit | +10000
- @w5 (total) Net // liability | ((@w5b 115000))
--- @bs
# This is how it looks __@bs0 when it's right__
statement Panda Industries ;; Balance sheet, December 31, Year 2 | Amount
- @z1 (label) Noncurrent assets |
- @z1 > Deferred tax asset, __@z1b state__ | $18,000
- @z2 (label) Current liabilities |
- @z2 > __@z2b Income taxes payable__ | 22,000
- @z3 (label) Noncurrent liabilities |
- @z3 > Deferred tax liability, __@z3b federal__ | ((@z3c $115,000))
--- @wn
# What if it had __@wn0 no credits to use__?
[left 38]
image bills 1:1 w=460
[right]
list plain
- @wn1 The $10,000 would be __@wn1b* a liability__ of its own
- @wn2 It is noncurrent, unless it will be // __@wn2b paid within a year__
- @wn3 It can't come off __@wn3b=yellow the repairs' asset__
```

One more item. In Year 1, Panda took a deduction that [v0] may not hold up. [v0a] If the IRS says no, Panda [v0b] owes more tax, [v1c] [v1d] $10,000 of it. [v1] So that's [v1b] an unrecognized tax benefit. It can't count on it yet. [wg] Where does [wg0] the $10,000 go? [v2] Ask if Panda has a loss or a credit carried forward, with the same government, that it could use instead of paying cash. [v2b] If not, it shows a liability. [v3] But Panda does have tax credits, so the $10,000 [v3b] comes off that asset. [ne] Now work out [ne0] the federal amount. [w1] Start with the liability, $150,000. [w2] Take off the two assets, $60,000. [w3] The valuation allowance makes the assets smaller, so $15,000 comes back. [w4] The unrecognized benefit does the same, $10,000. [w5] And the net liability is [w5b] $115,000. [bs] This is how it looks [bs0] when it's right. [z1] The [z1b] state asset stands by itself. [z2] [z2b] Income taxes payable is this year's tax, so it's current. [z3] And the [z3b] federal liability is one amount, [z3c] $115,000. [wn] What if Panda had [wn0] no credits or losses to use? [wn1] Then the $10,000 would be [wn1b] a liability of its own. [wn2] It's noncurrent, unless Panda expects to [wn2b] pay it within a year. [wn3] And it could never come off [wn3b] an asset like the repairs.

## The whole thing on one screen (recap)

```screen
# Checking a tax note
recap
- @re1 :table-2: The rate table | @re1b __@re1c* Dollars and percentages__
- @re2 :hourglass: Temporary differences | @re2b __@re2c=yellow* Never__ in that table
- @re3 :ruler: The cutoff | @re3b 5% of __@re3c* the expected tax__
- @re4 :wallet: Taxes paid | @re4b __@re4c* Net of refunds__, and 5% of the total
- @re5 :scale: Deferred taxes | @re5b Noncurrent, netted in __@re5c* one government__
- @re6 :shield-question-mark: Unrecognized benefit | @re6b Comes off __@re6c* a loss or credit__, if there is one
```

Here's all of it on one screen. [re1] A public company's rate table has [re1b] [re1c] dollars and percentages. [re2] Temporary differences [re2b] [re2c] never go in it. [re3] An item gets its own line [re3b] at 5% of [re3c] the expected tax. [re4] Taxes paid are shown [re4b] [re4c] net of refunds, and you name each place with 5% of the total. [re5] Deferred taxes are noncurrent, [re5b] and you net them only within [re5c] one government. [re6] And an unrecognized tax benefit [re6b] comes off [re6c] a loss or credit carryforward, if there is one.

## Where to go next (outro)

[links] So when you check a tax note, start from the rate on the income statement, and make every line lead you there. [next] In the next video, we'll look at what happens when a company changes its accounting, and which years that changes. [date] Take a break first. You've earned it.
