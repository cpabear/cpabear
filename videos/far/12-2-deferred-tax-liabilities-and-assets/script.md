---
number: 12.2
title: Deferred tax // liabilities and assets
subtitle: Tax that moves from one year to another
bear: watering-can
voice: Brendon
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## Tax that waits for a later year (hook)

```screen
# A deferred tax waits for __@ti1 a later year__
buckets h=230
- @li ![bills] __@li+0.2 A deferred tax liability__
  - @li2 Tax __@li3* to pay later__
- @as ![safe] __@as+0.2 A deferred tax asset__
  - @as2 Tax __@as3* to save later__
--- @up
# Union Pacific __@ti2 has a lot of track__
logo union-pacific
[left 38]
image freight-train 1:1 w=500
[right]
big @up1 It is a railroad
list plain
- @up2 The books spread the cost // __@up2b over many years__
- @up3 The tax return generally // __@up3b* deducts it sooner__
--- @am
# Most of the liability is __@ti3 from its property__
logo union-pacific
stack max=14.15 Deferred tax liabilities at the end of 2025: __@am1 $14.1 billion__
- @am2 green 13.26 __@am2b* $13.3 billion__ ;; Property
- @am3 gray 0.89 Other
text @am4 It is __@am4b=yellow not a bill__: it is tax for later years
small Rounded, from Union Pacific's Form 10-K for 2025.
```

A deferred tax is tax that waits for [ti1] a later year. [li] A deferred tax liability [li2] is tax that a company will [li3] pay later. [as] A deferred tax asset [as2] is tax that it'll [as3] save later. [up] Take Union Pacific, [up1] the railroad. It [ti2] has a lot of track, and a lot of locomotives. [up2] Its books spread that cost [up2b] over many years. [up3] The tax law generally lets a company [up3b] deduct equipment sooner, so it pays less tax now, and more later. [am] At the end of 2025, Union Pacific had [am1] $14.1 billion of deferred tax liabilities, [am2] and [am2b] $13.3 billion of that came [ti3] from its property. [am3] [am4] Nobody has sent it [am4b] a bill for that. It's tax for later years. [title] In this video, we'll follow [machine] one machine through its whole life. We'll find [gap] the gap between the books and the return, [entry] record it, and see [years] what it does to tax expense. Then we'll pick [rates] the right tax rate, [asset change] and do it all again for an asset, [stock] with one last case that the exam likes.

## One machine, two schedules (machine)

```screen
# Kodiak Corp. __@ti1 makes drums__
[left 38]
image drum-machine 1:1 w=500
[right]
big @k1 A new machine: ((@k1b $100,000))
list plain
- @k2 It cuts __@k2b the shells__
- @k3 It will last __@k3b five years__
--- @sp
# The books are slow, and __@ti2 the return is fast__
cards h=280
- @s1 ![snail] __@s1+0.2 The books__ ;; __@s1b $20,000__ every year
- @s2 ![hare] __@s2+0.2 The tax return__ ;; __@s2b $40,000__ in the first year
--- @ta
# Both of them deduct __@ti3 the same $100,000__
table In thousands | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | Total
- @t1 Books | $20 | $20 | $20 | $20 | $20 | @t3 ((@t3+0.4 $100))
- @t2 Return | @t2a $40 | @t2b $30 | @t2c $20 | @t2d $10 | @t2e $0 | @t3 ((@t3+1.1 $100))
text @t4 Only __@t4b* the timing__ is different
```

Kodiak [ti1] makes drums. [k1] It just paid [k1b] $100,000 for a machine [k2] that cuts [k2b] the shells, [k3] and the machine will last [k3b] five years. [sp] [s1] Its books go at the speed of a snail, [s1b] $20,000 of depreciation, every year. [s2] Its tax return is [ti2] fast, like a hare. It deducts [s2b] $40,000 in the first year. [ta] Here are all five years. [t1] The books never change. [t2] The return starts at [t2a] $40,000, and then it goes down, to [t2b] 30 in Year 2, [t2c] 20 in Year 3, [t2d] 10 in Year 4, [t2e] and nothing at all in Year 5. [t3] But add them up, and both of them deduct [ti3] the same $100,000. [t4] Only [t4b] the timing is different, so this is a temporary difference.

## The gap, at the end of each year (gap)

```screen
# Compare __@ti1 what is left__ of the machine
chart h=440 x=0..5 y=0..100000:25000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4, 5 Year 5" right=230
- @c1 line dark 0,100000 1,80000 2,60000 3,40000 4,20000 5,0 at=2.4,93000 to=2 ;; On the books
- @c2 line green 0,100000 1,60000 2,30000 3,10000 4,0 5,0 at=0.35,12000 to=1.8 ;; On the return
- @c3! span 1,62000 1,78000 dx=0
text @c4 After Year 1: __@c4a $80,000__ less __@c4d $60,000__ is a gap of __@c4b* $20,000__
--- @gt
# The gap __@ti2 grows, and then it closes__
table tight End of | Year 1 | Year 2 | Year 3 | Year 4 | Year 5
- @g1 Books | $80,000 | $60,000 | $40,000 | $20,000 | $0
- @g2 Return | 60,000 | 30,000 | 10,000 | 0 | 0
- @g3 (total) The gap | @g3a ((@g3a+0.3 $20,000)) | @g3b $30,000 | @g3c $30,000 | @g3d $20,000 | @g3e ((@g3e+0.3 $0))
text @g4 The exam calls this gap __@g4b* the temporary difference__
--- @li
# The gap, times the rate, is __@ti3 the liability__
eq @l1 $20,000 | @l2 × 21% | @l3 = ((@l3+0.3 $4,200))
columns h=300 $
- @l4 Year 1 | 4200
- @l5 Year 2 | 6300
- @l5+0.4 Year 3 | 6300
- @l6 Year 4 | 4200
- @l7 Year 5 | 0
```

To measure it, compare [ti1] what's left of the machine at the end of each year. [c1] The books start at $100,000, and come down in a straight line. [c2] The return comes down faster, because it deducts more in the early years. Each line shows what's still left to deduct. [c4] At the end of Year 1, the books have [c4a] $80,000 left, and the return has [c4d] $60,000. [c3] So the gap is [c4b] $20,000. [gt] Now do that for every year. [g1] The books go down by $20,000 a year. [g2] The return goes down faster, and it has nothing left after Year 4. [g3] The gap is [g3a] $20,000 after Year 1, [g3b] and $30,000 after Year 2. [g3c] It stays there for a year. [g3d] Then it [ti2] closes, to $20,000, [g3e] and to zero. [g4] The exam calls this gap [g4b] the temporary difference. [li] It's income that will be taxed later. So the gap, times the tax rate, is [ti3] the liability. [l1] After Year 1, it's $20,000, [l2] times 21%, [l3] or $4,200. [l4] The liability starts there, [l5] goes up to $6,300, [l6] comes back down, [l7] and ends at zero.

## Record the change, not the balance (entry)

```screen
# Year 1: the liability goes up __@ti1 from zero to $4,200__
journal End of Year 1
- @j1 Dr __@j1+0.3 Income tax expense__ | 4,200
- @j2 Cr __@j2+0.3* Deferred tax liability__ | 4,200
text @j3 This is on top of __@j3b the tax on this year's return__
--- @tw
# Year 2: record only __@ti4 what is missing__
tacct Deferred tax liability
- @w1 right From Year 1 | $4,200
- @w2 right Year 2's entry | ((@w2b 2,100))
- @w3 right (total) It should be | $6,300
text @w4 Not __@w4b=yellow* the whole $6,300__
--- @br
# Each year's entry is __@ti2 the change__
table tight | Year 1 | Year 2 | Year 3 | Year 4 | Year 5
- @b1 The liability | $4,200 | $6,300 | $6,300 | $4,200 | $0
- @b2 The change | @b2a $4,200 | @b2b ((@b2b+0.4 $2,100)) | @b2c $0 | @b2d ((@b2d+0.4=black ($2,100))) | @b2e ($4,200)
text @b3 Over the five years, the changes __@b3b* add up to zero__
--- @y4
# Year 4: the liability __@ti3 comes back down__
journal End of Year 4
- @r1 Dr __@r1+0.3 Deferred tax liability__ | 2,100
- @r2 Cr __@r2+0.3* Income tax expense__ | 2,100
```

Now record it. In Year 1, the liability goes [ti1] from zero to $4,200. [j1] Debit income tax expense, because this year's income caused that tax. [j2] Credit the deferred tax liability, because the company will pay it later. [j3] This entry comes on top of [j3b] the tax on this year's return. [tw] Now go to Year 2. The gap is $30,000, so [w3] the liability should be $6,300. [w1] But $4,200 of that is on the books from Year 1. So record only [ti4] what's missing, [w2] and that's [w2b] $2,100. [w4] The exam will offer you [w4b] the whole $6,300, and that's wrong. [br] So each year's entry is [ti2] the change. [b1] Here are the balances again, [b2] and here's what you record. [b2a] $4,200, [b2b] then $2,100. [b2c] In Year 3, the balance doesn't move, so there's no entry. [b2d] In Year 4, it falls by $2,100, [b2e] and in Year 5, by the last $4,200. [b3] In the end, the changes [b3b] add up to zero. [y4] So in Year 4, the entry [ti3] turns around. [r1] Debit the liability, because some of it is gone, [r2] and credit income tax expense, so the expense goes down.

## What it does to tax expense (years)

```screen
# Say that Kodiak Corp. earns __@ti1 $100,000 every year__
[left 38]
image drum-shop 1:1 w=460
[right]
big @y1 That is before tax, on the books
list plain
- @y2 The tax rate is __@y2b 21%__
- @y3 So its tax expense should be // __@y3b* $21,000 a year__
--- @st
# In Year 1, tax expense has __@ti3 two parts__
statement Kodiak Corp. ;; Income statement, Year 1 | Amount
- @s1 Income before tax | $100,000
- (label) Income tax expense
- @s2 > Current: 21% of $80,000 | @s2b 16,800
- @s3 > __@s3b Deferred__ | @s3+0.3 4,200
- @s4 (total) Total income tax expense | ((@s4b 21,000))
- @s5 (double) Net income | $79,000
--- @ye
# The return moves, and __@ti2 the expense does not__
table tight | Year 1 | Year 2 | Year 3 | Year 4 | Year 5
- @e1 Tax on the return | @e1a $16,800 | $18,900 | $21,000 | $23,100 | @e1b $25,200
- @e2 Deferred tax | @e2a 4,200 | 2,100 | 0 | (2,100) | @e2b (4,200)
- @e3 (total) Income tax expense | @e3a ((@e3a+0.3 $21,000)) | @e3b $21,000 | @e3b+0.2 $21,000 | @e3b+0.4 $21,000 | @e3b+0.6 $21,000
```

So why do we do this? Say that Kodiak earns [ti1] $100,000 every year, [y1] before tax, on its books. [y2] The tax rate is [y2b] 21%, [y3] so its tax expense should be [y3b] $21,000 a year. [st] Here's Year 1. [s1] The books show $100,000. But the return took $20,000 more depreciation, [s2] so it has only $80,000 to tax. At 21%, that's [s2b] $16,800, and it's called current tax. [s3] The change in the liability is the [s3b] deferred part. So tax expense has [ti3] two parts, [s4] and together, they're [s4b] $21,000, [s5] and net income of $79,000. [ye] Now look at all five years. [e1] The tax on the return starts at [e1a] $16,800, and as the deductions run out, it climbs to [e1b] $25,200. [e2] The deferred tax goes the other way. [e2a] It adds $4,200 in Year 1, [e2b] and it takes off $4,200 in Year 5. [e3] So the total is [e3a] $21,000 in Year 1, [e3b] and in every other year. The tax bill moves, and [ti2] the expense doesn't.

## The rate for the year it reverses (rates)

```screen
# What if the tax rate __@ti1 is about to change__?
[left 38]
image government 1:1 w=500
[right]
big @n1 In Year 3, a new law passes
list plain
- @n2 Year 5's rate will be __@n2b 25%__
- @n3 It is __@n3b* already enacted__, // and not only an idea
--- @tl
# Ask when each part __@ti3 reverses__
timeline pad=0 0..3
- @t1 year gray 0..1 Year 3: 21%
- @t2 year gray 1..2 Year 4: 21%
- @t3 year green 2..3 Year 5: __@t3+0.5 25%__
- @t4 span gray 0..1 A gap of $30,000
- @t5 span green 1..2 __@t5+0.4 $10,000__ reverses
- @t6 span green 2..3 __@t6+0.4 $20,000__ reverses
--- @ra
# Give each part __@ti2 its own year's rate__
table | Reverses | Enacted rate | Liability
- @r1 In Year 4 | $10,000 | 21% | ((@r1b $2,100))
- @r2 In Year 5 | 20,000 | 25% | ((@r2b $5,000))
- @r3 (double) At the end of Year 3 | $30,000 | | ((@r3b $7,100))
--- @no
# Do not use __@ti4=yellow today's rate__ for all of it
[left 38]
image tax-return 1:1 w=460
[right]
big @r4 $30,000 × 21% = __@r4b=yellow* $6,300__
list plain
- @r5 Today's rate is for // __@r5b today's tax return__
```

So far, the rate was 21% all along. Now change one fact. What if the rate [ti1] is about to change? [n1] Say that in Year 3, a new law passes, [n2] and it makes the rate [n2b] 25%, but only from Year 5 on. [n3] The law is [n3b] already enacted, so Kodiak has to use it now. [tl] So stand at the end of Year 3, [t1] [t4] when the gap is $30,000, and ask when each part [ti3] reverses. [t2] [t5] In Year 4, $10,000 of it does, and the rate is still 21%. [t3] [t6] In Year 5, it's the other $20,000, and the rate is 25%. [ra] So give each part [ti2] its own year's rate. [r1] For Year 4, $10,000 times 21% is [r1b] $2,100. [r2] For Year 5, $20,000 times 25% is [r2b] $5,000. [r3] So the liability at the end of Year 3 is [r3b] $7,100. [no] The trap is to use [ti4] today's rate for all of it. [r4] $30,000 times 21% is [r4b] $6,300, and that's wrong. [r5] Today's rate is only for [r5b] today's tax return.

## Now a deferred tax asset (asset)

```screen
# Some customers __@ti1 will not pay__
[left 38]
image broke-drummer 1:1 w=500
[right]
big @a1 The books: ((@a1b $40,000)) of expense
list plain
- @a2 That is an estimate, in Year 1
- @a3 The return __@a3b* waits for a write-off__
--- @ae
# A deduction for later is __@ti2 an asset__
eq @x1 $40,000 | @x2 × 21% | @x3 = ((@x3+0.3 $8,400))
journal End of Year 1
- @x4 Dr __@x4+0.3* Deferred tax asset__ | 8,400
- @x5 Cr __@x5+0.3 Income tax expense__ | 8,400
--- @gm
# General Motors has __@ti3 assets like this__
logo general-motors
table At the end of 2025, two of the lines | Deferred tax asset
- @m1 Warranties and customer allowances | ((@m1b $4.8 billion))
- @m2 Deferred revenue | ((@m2b $2.2 billion))
text @m3 Deferred revenue: __@m3b* cash that came early__
small Rounded, from General Motors' Form 10-K for 2025.
```

Now an asset. Kodiak sells drums on credit, and it knows that [ti1] some customers won't pay. [a1] In Year 1, its books estimate [a1b] $40,000 of losses, [a2] and count them right away. [a3] The return [a3b] waits until an account is really written off. [ae] So that's a deduction for later, and it's [ti2] an asset. [x1] Take the $40,000, [x2] times 21%, [x3] and you have $8,400. [x4] Debit the deferred tax asset, because Kodiak will save that tax later. [x5] And credit income tax expense, so the expense goes down this year. [gm] Real companies [ti3] have these, too. At the end of 2025, General Motors had [m1] a deferred tax asset of [m1b] $4.8 billion for warranties and customer allowances, [m2] and [m2b] $2.2 billion for deferred revenue. [m3] That's cash that customers [m3b] paid early. It can be taxed before it's earned, and then there's less tax later.

## Use the balance, not the expense (change)

```screen
# In Year 2, the allowance __@ti1 goes up and down__
tacct Allowance for credit losses
- @w1 right Start of Year 2 | $40,000
- @w2 right Credit loss expense | @w2b 30,000
- @w3 left Written off | @w3b 20,000
- @w4 right (total) End of Year 2 | ((@w4b $50,000))
--- @df
# The asset follows __@ti2 the balance__
table Deferred tax asset | Allowance | At 21%
- @d1 End of Year 2 | $50,000 | ((@d1b $10,500))
- @d2 Start of Year 2 | 40,000 | (8,400)
- @d3 (double) The change | $10,000 | ((@d3b $2,100))
text @d4 Not 21% of __@d4b=yellow* the $30,000 of expense__: // __@d5 $20,000__ has been deducted already
--- @je
# So the entry is __@ti3 $2,100__
journal End of Year 2
- @k1 Dr __@k1+0.3* Deferred tax asset__ | 2,100
- @k2 Cr __@k2+0.3 Income tax expense__ | 2,100
```

In Year 2, that allowance [ti1] moves in both directions. [w1] It starts at $40,000. [w2] Kodiak adds [w2b] $30,000 for new sales, [w3] and writes off [w3b] $20,000 of old accounts. [w4] So it ends at [w4b] $50,000. [df] Now use [ti2] the balance, at the end of the year. [d1] $50,000 times 21% is [d1b] $10,500. [d2] It was $8,400 before, [d3] so it goes up by [d3b] $2,100. [d4] The question will also give you [d4b] the $30,000 of expense, and that's a trap. During the year, [d5] $20,000 was written off and deducted, so that part is used up. [je] So the entry is [ti3] $2,100. [k1] Debit the asset, because there's more to deduct later, [k2] and credit income tax expense.

## Drums that cost more for tax (stock)

```screen
# Some drums are __@ti1 out of date__
[left 38]
image old-drums 1:1 w=500
[right]
big @o1 The drums cost ((@o1b=black $100,000))
list plain
- @o2 The books took off __@o2b $10,000__ // for the old ones
- @o3 The tax law __@o3b* waits__ until they are // sold or scrapped
--- @iv
# The tax basis __@ti3 is higher__
table Drums in the warehouse | Book basis | Tax basis
- @i1 Cost | $100,000 | $100,000
- @i2 Out-of-date drums | (10,000) | @i2b 0
- @i3 Other costs that only the tax law adds | 0 | @i3b 5,000
- @i4 (total) Year-end | ((@i4a=black $90,000)) | ((@i4b $105,000))
--- @ru
# For anything you own, ask __@ti2 which basis is higher__
buckets h=200
- @u1 ![ledger] __@u1+0.2 The book basis is higher__
  - @u1b Fewer deductions left: // __@u1c* a liability__
- @u2 ![tax-return] __@u2+0.2 The tax basis is higher__
  - @u2b More deductions left: // __@u2c* an asset__
text @u3 The drums: $15,000 × 21% = __@u3b a $3,150 asset__
--- @ow
# For something you owe, __@ti4 it is the other way around__
[left 38]
image drum-shop 1:1 w=460
[right]
table Free repairs that it owes | Amount
- @ow1 Book basis | ((@ow1b $10,000))
- @ow2 Tax basis | ((@ow2b=black $0))
text @ow3 The book basis is higher, but the // deduction comes later: __@ow3b* an asset__
```

The last case surprises people. [o1] Kodiak's warehouse has drums that cost [o1b] $100,000, and some of them are [ti1] out of date. [o2] So the books took off [o2b] $10,000. [o3] The tax law [o3b] waits until the drums are sold or scrapped. [iv] Put the books and the tax return side by side. [i1] The cost is the same. [i2] Only the books take off the $10,000, [i2b] and the return doesn't. [i3] And the tax law makes larger businesses add some costs, like storage, that the books already expensed. Here, that's [i3b] $5,000. [i4] So the book basis is [i4a] $90,000, and the tax basis is [i4b] $105,000. This time, the tax basis [ti3] is higher. [ru] So for anything a company owns, ask [ti2] which basis is higher. [u1] The machine's book basis was higher. The return had [u1b] fewer deductions left, and that was [u1c] a liability. [u2] The drums' tax basis is higher. There are [u2b] more deductions left, and that's [u2c] an asset. [u3] It's $15,000 times 21%, or [u3b] $3,150. [ow] For something that a company owes, [ti4] it's the other way around. Say that Kodiak has promised $10,000 of free repairs. [ow1] The books have a liability of [ow1b] $10,000, [ow2] and the tax return has [ow2b] nothing yet. [ow3] So the book basis is higher, but the deduction is still to come, and that's [ow3b] an asset.

## On one screen (recap)

```screen
# From the gap to __@ti1 the entry__
recap
- @r1 :scale: Compare | @r1b __@r1b+0.2* The book basis and the tax basis__
- @r2 :trending-up: More tax later | @r2b __@r2b+0.2* A liability__
- @r3 :trending-down: Less tax later | @r3b __@r3b+0.2* An asset__
- @r4 :calendar-clock: The rate | @r4b Enacted, for __@r4b+0.4* the year it reverses__
- @r5 :pencil: The entry | @r5b __@r5b+0.2* The change__ in the balance
```

Here it is, from the gap to [ti1] the entry. [r1] At the end of the year, [r1b] compare the book basis with the tax basis. [r2] If there's more tax later, [r2b] it's a liability. [r3] If there's less, [r3b] it's an asset. [r4] For the rate, use [r4b] the enacted one, for the year when the difference reverses. [r5] And in the entry, record [r5b] only the change in the balance.

## Where to go next (outro)

[links] So always work out the ending balance first, and then ask what's already on the books. [next] In the next video, we'll put the liability, the asset, and this year's tax together, in one worksheet and one entry. [date] Let this one sink in first.
