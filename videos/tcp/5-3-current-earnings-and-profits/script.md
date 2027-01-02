---
number: 5.3
title: Earnings and profits, // starting from taxable income
subtitle: What could the company really pay out?
bear: journal
voice: Reece
spoken: shine
---

## Twice what it made (hook)

```screen
# __@ti1* Earnings and profits__: what it could pay out
[left 36]
image jar-plain 1:1 w=430
[right]
list plain
- @x1 A number that the tax law uses // for __@x1b every corporation__
- @x2 It measures how much the company // __@x2b could pay its owners__
- @x3 It is __@x3b=yellow not taxable income__
--- @doc
# Grizzly Inc. __@ti2 made $20,000__, says its tax return
[left 36]
image tax-return 1:1 w=430
[right]
table Grizzly Inc. in 2026 | Amount
- @t Taxable income | ((@t1 $20,000))
- @x Tax at 21% | ((@x0=black (4,200)))
- (total) @l What is left | ((@l1 $15,800))
text @mo How much could it __@mo1 pay Morgan__, its owner?
--- @two
# But it could pay out __@ti3* a lot more__
stack max=40 From the tax return
- @a gray 15.8 __@a1=yellow $15,800__
stack @b max=40 Earnings and profits
- @b green 40 __@b1* $40,000__
```

[ti1] Earnings and profits is a number that the tax law uses [x1] for [x1b] every corporation. [x2] It measures how much the company [x2b] could pay to its owners. [x3] And it's [x3b] not the same as taxable income. [doc] Here's the bottom of Grizzly's tax return for 2026. [t] It says that the company [ti2] made [t1] $20,000, [x] and that it owes [x0] $4,200 of tax. [mo] Morgan owns all of the stock, and she wants to know how much of this year's profit Grizzly [mo1] could pay her. [l] From these two lines, you'd say [l1] $15,800. [two] [a] That's [a1] your answer from the tax return. [b] The tax law says [b1] $40,000. [ti3] How can a company pay out twice what it made? [title] It can because the tax return wasn't built to answer that question. In this video, we'll see [idea] why there are two numbers. Then we'll start with Grizzly's taxable income, [up] add what goes up, [down] and subtract what goes down. We'll look at [more] five more items that come up on the exam, [turn] and at the ones that turn around later. And last, we'll [roll] carry the balance from year to year.

## Two numbers, two questions (idea)

```screen
# Each number answers __@ti1 its own question__
table The number | What it tells you
- @n1 Taxable income | @n1a What the company __@n1b is taxed on__
- @n2 Earnings and profits (E&P) | @n2a What it __@n2b* could pay its owners__
--- @div
# When is a payment __@ti2 a dividend__?
[left 38]
image twice-sliced-pie 4:3 w=480
[right]
list plain
- @n3 The company pays tax // __@n3a on its profit__
- @n4 The owner pays tax // __@n4a on a dividend__
- @n5 It is a dividend only when // there is __@n5a* E&P behind it__
--- @w
# The tax return __@ti3 doesn't follow the money__
table What the return does | For E&P, you
- @a Leaves out money that came in | @a1 __@a2 Add it__
- @b Deducts what nobody paid | @b1 __@b2 Add it back__
- @c Deducts a cost too fast | @c1 __@c2 Add back the extra__
- @d Won't deduct what was paid | @d1 __@d2=yellow Subtract it__
```

First, why does anybody need another number? Well, each one answers [ti1] its own question. [n1] Taxable income [n1a] tells you what the company [n1b] is taxed on. [n2] Earnings and profits, or E&P, [n2a] is a rough measure of what it [n2b] could pay its owners. [div] And why does that matter? It tells you [ti2] when a payment is a dividend. [n3] A corporation pays tax [n3a] on its profit. [n4] Then the owner pays tax again, [n4a] on a dividend. [n5] But a payment is a dividend only when there's [n5a] E&P behind it. [w] And you can't use taxable income for that, because it [ti3] doesn't follow the money. There are four differences. [a] It leaves out some money that really came in. [a1] So you [a2] add it. [b] It takes some deductions that nobody ever paid. [b1] Add those [b2] back. [c] It takes some costs much faster than they're used up. [c1] Add back [c2] the extra. [d] And it won't deduct some things that the company really did pay. [d1] Those, [d2] you subtract.

## Three items that go up (up)

```screen
# A deduction that __@ti1 nobody paid__
[left 38]
image shares 1:1 w=440
[right]
table Dividends from another company | Amount
- @d1 What came in | ((@d1b $8,000))
- @d2 The return deducts half | ((@d2b=black (4,000)))
- (total) @d3 Add back for E&P | ((@d3b $4,000))
--- @eq
# A cost that was __@ti2 deducted too fast__
[left 36]
image factory-machine 1:1 w=420
[right]
stack max=20 What the return deducts: __@e1 $20,000__
- @e0 gray 20 The whole cost, in 2026
stack @e2 max=20 What E&P deducts, over the __@ad2 ADS__ life: __@e2b $2,000__
- @e2 green 2
- @e3 (hatch) 18 __@e3b $18,000__ ;; Add it back
small @ad ADS: __@ad1 straight-line__, under the alternative depreciation system
--- @fi
# With __@ti5 Section 179__, E&P takes five years
table The same $20,000 in its first year | Bonus | Section 179
- @f1 The return deducts | $20,000 | $20,000
- @f2 E&P deducts | ((@f2a=black 2,000)) | @f2b ((@f2c=black 4,000))
- (total) @f3 Add back | @f3a ((@f3b $18,000)) | @f3c ((@f3d $16,000))
text @f4 Grizzly Inc. took bonus depreciation: add __@f4b* $18,000__
--- @int
# Money that the return __@ti3 leaves out__
[left 36]
image city-bond 1:1 w=430
[right]
list plain
- @i1 Interest on a city's bond: __@i1b $5,000__
- @i2 It __@i2b isn't taxed__
- @i3 But it is __@i3b* in the bank__, so add it
--- @brg
# __@ti4 Three things__ push it up
bridge h=400 $
- @s (start) Taxable // income | ((@s1=black 20000))
- @d The dividend // deduction | ((@dd +4000))
- @p Extra // depreciation | ((@pp +18000))
- @i Tax-exempt // interest | ((@ii +5000))
- @t (total) So far | ((@tt 47000))
```

So let's do Grizzly's. [d1] It owns some stock in another company, and it got [d1b] $8,000 of dividends. [d2] The return let it deduct [d2b] half of that. It's called the dividends-received deduction. But did Grizzly pay $4,000 to anybody? [ti1] Nobody paid anything. [d3] It still has the money, so add back [d3b] the $4,000. [eq] Next, depreciation. Grizzly bought some equipment for $20,000. [e0] With bonus depreciation, the return deducted [e1] the whole cost this year. [ti2] E&P won't go that fast. [ad] It uses [ad1] straight-line depreciation, over a life that's often a longer one, called [ad2] {ADS|A D S}. [e2] This year, that's only [e2b] $2,000. [e3] So the other [e3b] $18,000 comes back. [fi] What if Grizzly had used [ti5] Section 179? [f1] The return would still deduct all $20,000. [f2] With bonus depreciation, E&P took [f2a] $2,000. [f2b] But for Section 179, it has a rule of its own. It spreads the cost evenly over five years, so that's [f2c] $4,000. [f3] So instead of adding back [f3a] [f3b] $18,000, [f3c] you'd add back [f3d] $16,000. [f4] But Grizzly used bonus depreciation, so we'll stay with [f4b] the $18,000. [int] And the third one is money that [ti3] the return leaves out. [i1] Grizzly got [i1b] $5,000 of interest on a city's bond. [i2] It [i2b] isn't taxed, [i3] but it's [i3b] in the bank, so add it. [brg] Now put [ti4] all three together. [s] Start with [s1] $20,000. [d] Add [dd] $4,000, [p] then [pp] $18,000, [i] and [ii] $5,000. [t] That's [tt] $47,000 so far.

## Three items that go down (down)

```screen
# Money that is gone, __@ti1 with no deduction__
cards h=250
- @x ![calculator-tape] Income tax ;; __@x1 $4,200__ // It __@x2 can't go to Morgan__
- @f ![fine-notice] A fine ;; __@f1 $1,000__ // Paid, and never deducted
- @m ![customer-lunch] Meals with customers ;; __@m1 $3,600__ // Half was deducted
--- @me
# Only __@ti2 the other half__ of the meals
stack max=3600 The meals: $3,600
- @m2 gray 1800 __@m2b $1,800__ ;; Deducted, so it is // already in the $20,000
- @m3 green 1800 __@m3b $1,800__ ;; Not deducted, // so subtract it
text @m4 Subtract all $3,600, and you __@m4b=yellow count half of it twice__
--- @brg2
# And that brings it down __@ti3 to $40,000__
bridge h=390 min=30000 max=50000 $
- @s (start) So far | ((@s1=black 47000))
- @b1 Income tax | ((@b1b=black -4200))
- @b2 The fine | ((@b2b=black -1000))
- @b3 Half of // the meals | ((@b3b=black -1800))
- @t (total) green Current // E&P | ((@tt* 40000))
small The bars start at $30,000
--- @own
# One payment __@ti4=yellow isn't subtracted here__
[left 38]
image check 1:1 w=440
[right]
list plain
- @o1 The checks that go __@o1b to the owners__
- @o2 Current E&P is __@o2b* the money to pay them from__
- @o3 So count it for __@o3b the whole year__, // before any dividends
```

Now look for money that went out, [ti1] with no deduction for it. [x] The big one is the tax itself, [x1] $4,200. A corporation can't deduct its federal income tax. But it [x2] can't hand that money to Morgan, either, so take it off. [f] Grizzly also paid [f1] a $1,000 fine. That isn't deductible, and the money's gone. [m] And it spent [m1] $3,600 on meals with customers. [me] Be careful with this one. [m2] The return already deducted half, [m2b] $1,800, so that half is inside the $20,000. [m3] You only take off [ti2] the other half, [m3b] which is $1,800, too. [m4] If you subtract all $3,600, [m4b] you've counted half of it twice. [brg2] So here's the way down. [s] We were at [s1] $47,000. [b1] Take off [b1b] the income tax, [b2] then [b2b] the fine, [b3] and then [b3b] the $1,800 for meals. [t] [ti3] That leaves [tt] $40,000. It's called current E&P, and it means this year's. [own] But there's [ti4] one payment that you don't subtract here. [o1] That's any check that went [o1b] to the owners. [o2] Current E&P is [o2b] the money to pay them from, so you can't take their checks off first. [o3] You count it for [o3b] the whole year, before any dividends, and then you see what the checks used up.

## Five more that come up (more)

```screen
# Ask what happened to __@ti1* the money, this year__
cards h=250
- @q1 ![cash] It came in ;; The return left it out // __@q1b Add it__
- @q2 ![pocket-to-pocket] It went out ;; The return didn't deduct it // __@q2b=yellow Subtract it__
--- @up2
# These two __@ti4 make E&P bigger__
cards h=250
- @a ![calendar] An old loss ;; __@a0 $9,000__, __@a9 lost years ago__ // __@a1 Add it back__
- @b ![insurance] Life insurance ;; __@b0 $50,000__, and not taxed // __@b1 Add it__
--- @ins
# A building that is __@ti5b paid for over several years__
[left 40]
image building-and-four-payments 1:1 w=460
[right]
table The gain on the sale | This year
- @e1 What E&P counts | ((@e1b $30,000))
- @e2 What the return taxes | ((@e2b=black (10,000)))
- (total) @e3 Add for E&P | ((@e3b $20,000))
--- @dn
# These two __@ti2=yellow make it smaller__
cards h=250
- @c ![share-drop] A capital loss ;; __@c0 $6,000__, and not deducted // __@c1=yellow Subtract it__
- @g ![donation-jar] A gift to charity ;; __@g0 $2,000__, and not deducted // __@g1=yellow Subtract it__
--- @lim
# Why __@ti3 isn't all of it__ deducted?
table Part of the year's gifts, from 2026 on | This year
- @l1 The first 1% of taxable income | @l1a __@l1b=yellow Not deducted__
- @l2 From 1% up to 10% | @l2a __@l2b Deducted__
- @l3 Anything above 10% | @l3a __@l3b=yellow Not deducted__
text @l4 Take __@l4b both ends__ off E&P
```

There are more of these on the exam, and nobody should have to memorize a list. So ask what happened to [ti1] the money, this year. [q1] If it came in, and the return left it out, [q1b] add it. [q2] If it went out, and the return didn't deduct it, [q2b] subtract it. Let's try that on five more, from other companies. Take each one by itself. [up2] The first two [ti4] make E&P bigger. [a] Here, the return deducts [a0] a $9,000 loss from an earlier year. It's called a net operating loss. That money was [a9] lost years ago, and nobody paid it this year. [a1] So add it back. [b] This company collected [b0] $50,000 of life insurance. The money came in, and the return leaves it out. [b1] Add it. [ins] The third one sold a building, and the buyer [ti5b] pays over several years. [e1] The whole gain is [e1b] $30,000, and E&P counts all of it in the year of the sale. [e2] But the return taxes it as the payments come in, and this year, that's [e2b] $10,000. [e3] So add [e3b] the other $20,000. [dn] The last two [ti2] make it smaller. [c] A company has [c0] a capital loss of $6,000, and the return can't use it yet. But the loss is real. [c1] Subtract it. [g] And this one gave money to a charity, and there's [g0] $2,000 that it can't deduct. The money's gone. [g1] Subtract it, too. [lim] And why [ti3] isn't all of it deducted? There are two limits. [l1] From 2026 on, the first part, up to 1% of taxable income, [l1a] [l1b] isn't deducted. [l2] From there to 10%, [l2a] [l2b] it is. [l3] And anything above 10% [l3a] [l3b] isn't deducted this year, either. [l4] The company paid all of it, so take [l4b] both ends off E&P.

## The ones that turn around (turn)

```screen
# In the next year, __@ti1 some of them turn around__
table The next year | The return | For E&P
- @a The $20,000 of equipment | @a1 Deducts __@a1b nothing__ | @a2 __@a3=yellow Subtract $4,000__
- @g The $2,000 gift | @g1 Deducts __@g1b $2,000__ | @g2 __@g3 Add back $2,000__
text @z Each dollar counts for E&P __@z1* only once__
```

And keep an eye on the years after that, because [ti1] some of these turn around. [a] Remember the equipment? In the next year, the return [a1] deducts [a1b] nothing, since all of it was used. But E&P is still going, and it's a full year now. [a2] That's another [a3] $4,000 to subtract. [g] And say that the company gets to deduct its $2,000 gift [g1] [g1b] in the next year. E&P already took that off, [g2] so now you [g3] add it back. [z] Each dollar should count for E&P [z1] only once.

## From one year to the next (roll)

```screen
# The years before have __@ti1 a balance of their own__
[left 38]
image books-close 1:1 w=450
[right]
table E&P | What it covers
- @k1 __@k1b Current__ E&P | @k1c This year, __@k1d $40,000__
- @k2 __@k2b Accumulated__ E&P | @k2c All the years before, // less what was paid out
--- @br
# What is left __@ti2 after a $50,000 payment__?
bridge h=400 $
- @a (start) January 1, // 2024 | ((@a1=black 10000))
- @b E&P // for 2024 | ((@b1 +30000))
- @c Dividend // in 2024 | ((@c1=black -40000))
- @d E&P // for 2025 | ((@d1 +20000))
- @e (total) green January 1, // 2026 | ((@e1* 20000))
--- @zer
# A payment can bring it __@ti3* to zero, and no further__
stack max=50 What Grizzly Inc. paid in 2024: $50,000
- @n green 40 __@n1 $40,000__ ;; A dividend: it uses up E&P
- @n2 gray 10 __@n3 $10,000__ ;; Not a dividend
text @o Only __@o1=yellow a loss__ can take E&P below zero
text @h Forget that, and 2026 starts with __@h1=yellow only $10,000__
```

Now, what about the years before this one? They have [ti1] a balance of their own. [k1] This year has its own number, [k1b] current E&P, [k1c] and that's [k1d] the $40,000. [k2] The balance is called [k2b] accumulated E&P, [k2c] and it's whatever is left from all the years before. So let's see how that one moves. [br] [a] At the start of 2024, Grizzly has [a1] $10,000. [b] It earns another [b1] $30,000 of E&P that year. [ti2] Then it pays Morgan $50,000. So what's left? You might say that it's $10,000 in the hole. [c] It isn't. The payment takes out [c1] $40,000, and that leaves zero. [d] The next year, Grizzly earns [d1] $20,000, and pays out nothing. [e] So at the start of 2026, [e1] all $20,000 is still there. [zer] Why did it stop [ti3] at zero? [n] A payment uses up E&P only as far as there is any, and that was [n1] $40,000. [n2] The last [n3] $10,000 wasn't a dividend, so it didn't come out of here. [o] A loss can take E&P below zero, [o1] but a payment can't. [h] If you forget that, you'll start 2026 with [h1] only $10,000, and your next dividend will be wrong, too.

## The whole thing on one screen (recap)

```screen
# From taxable income __@ti1 to E&P__
recap
- @r1 :file-text: Start | @r1b With __@r1c* taxable income__
- @r2 :plus: Add | @r2b Money that __@r2c* the return leaves out__
- @r3 :undo-2: Add back | @r3b Deductions __@r3c* not paid__, or too fast
- @r4 :minus: Subtract | @r4b __@r4c* What was paid__, and not deducted
- @r5 :landmark: The income tax | @r5b __@r5c* Always__ comes off
- @r6 :calendar-days: The years before | @r6b Payments __@r6c* stop at zero__
```

Here's how you get [ti1] to E&P. [r1] Start [r1b] with [r1c] taxable income. [r2] Add the money that [r2b] [r2c] the return leaves out. [r3] Add back the deductions [r3b] that [r3c] nobody paid this year, and the extra depreciation. [r4] Then subtract [r4b] [r4c] what was paid and not deducted. [r5] And don't forget the income tax. [r5b] It [r5c] always comes off. [r6] When you go from year to year, [r6b] payments can bring the balance down, but they [r6c] stop at zero.

## Where to go next (outro)

[links] So taxable income is what a company is taxed on, and E&P is what it could pay out. [next] In the next video, Grizzly sends Morgan a check for $100,000. It has only $60,000 of E&P, counting the years before, so we'll find out what happens to the rest.
