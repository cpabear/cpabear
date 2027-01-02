---
number: 12.1
title: Permanent and // temporary differences
subtitle: Why the books and the tax return disagree
bear: reg
voice: Tegan
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## When the books and the return disagree (hook)

```screen
# The books and the return __@ti0 often disagree__
buckets h=230
- @bk ![ledger] __@bk+0.2 The books__
  - @bk2 Follow __@bk2+0.2* GAAP__
- @rt ![tax-return] __@rt+0.2 The tax return__
  - @rt2 Follows __@rt2+0.2* the tax law__
--- @pt
# Is the difference __@ti1 permanent, or temporary__?
fork
- @q1 Will it __@q1b even out__ // in a later year? | @pm No > __@pm+0.4=yellow Permanent__
- @tm (end) __@tm+0.4* Temporary__: a deferred tax
--- @tr
# Travelers has income that is __@ti2 never taxed__
logo travelers
[left 38]
image city-bond 1:1 w=460
[right]
big @tr1 It sells insurance
list plain
- @tr2 It invests __@tr2b its customers' premiums__
- @tr3 Some of that money is in city and state // bonds: __@tr3b* interest that can be tax-free__
--- @rr
# So its tax rate is __@ti3 not 21%__
logo travelers
table On $7.8 billion of income, in 2025 | Tax | Rate
- @r1 At the federal rate | ((@r1b=black $1.64 billion)) | 21.0%
- @r2 Less: investment income that is not taxed | __@r2b (0.13) billion__ | (1.7%)
- @r3 (total) Income tax expense | ((@r3b $1.51 billion)) | @r4 ((@r4b 19.3%))
small Rounded, from Travelers' Form 10-K for 2025. Two other small items cancel each other out.
```

A company's books and its tax return [ti0] often show different amounts for the same year. [bk] The books follow [bk2] GAAP, [rt] and the return follows [rt2] the tax law. [pt] When they treat something differently, that difference is either [ti1] permanent or temporary, and every income tax question starts there. [q1] So ask if it will [q1b] even out in a later year. [pm] If it never does, it's permanent. [tm] If it does, it's temporary, and it leaves a deferred tax on the balance sheet. [tr] Look at Travelers. [tr1] It sells insurance, [tr2] and it invests [tr2b] the premiums that its customers pay. [tr3] Some of that money is in bonds of cities and states, [tr3b] and those can pay interest that's [ti2] never taxed. [rr] In 2025, Travelers had $7.8 billion of income before tax. [r1] At 21%, the tax would be [r1b] $1.64 billion. [r2] But some of its investment income isn't taxed, and that took off [r2b] $0.13 billion. [r3] So its tax expense was [r3b] $1.51 billion. [r4] That's a rate of [r4b] 19.3%, [ti3] not 21%. [title] In this video, we'll take [twins] two expenses that look the same, and [follow] see why only one of them evens out. We'll go through [perm] the permanent ones, [walk] get from book income to taxable income, and see [rate] which kind moves the tax rate. Then we'll learn [turn sort] what makes a deferred tax an asset, or a liability.

## Two expenses that look the same (twins)

```screen
# Grizzly Inc. sells __@ti1 riding mowers__
[left 38]
image mowers 1:1 w=500
[right]
big @g2 Two expenses, in Year 1
list plain
- @g3 They are __@g3b $10,000 each__
--- @fi
# One is a fine, and one is __@ti2 a promise__
cards h=300
- @fi1 ![mower-fine] __@fi1+0.2 A fine__ ;; For an overloaded truck
- @wa ![mower-repair] __@wa+0.3 A warranty__ ;; Repairs expected __@wa2 in Year 2__
--- @y1
# In Year 1, __@ti3 they look exactly alike__
table Year 1 | The fine | The warranty
- @b1 Expense on the books | ((@b1b $10,000)) | ((@b1c $10,000))
- @n1 Deducted on the tax return | __@n1b=yellow $0__ | __@n1c=yellow $0__
```

Now let's use a smaller company. Grizzly Inc. sells [ti1] riding mowers. [g2] In Year 1, its books have two expenses that we'll follow, [g3] and they're [g3b] $10,000 each. [fi] [fi1] One is a fine. A driver put far too many mowers on one truck, and the state made Grizzly pay. [wa] The other is a warranty. Grizzly [ti2] promised to fix any mower that breaks, and it expects to spend $10,000 on that [wa2] in Year 2. [y1] So look at Year 1. [b1] The books have an expense [b1b] for the fine, [b1c] and an expense for the warranty. [n1] And the tax return allows [n1b] neither one [n1c] this year. So far, [ti3] they look exactly alike.

## Follow each one for two years (follow)

```screen
# The warranty has __@ti1 the same total__
table The warranty | Year 1 | Year 2 | Total
- @w1 On the books | ((@w1b $10,000)) | $0 | @wt ((@wt+0.4 $10,000))
- @w2 On the tax return | $0 | ((@w2b $10,000)) | @wt ((@wt+1.1 $10,000))
text @wk The same amount, in different years: __@wk2* temporary__
--- @fb
# The fine __@ti2=yellow never catches up__
table The fine | Year 1 | Year 2 | Total
- @f1 On the books | ((@f1b $10,000)) | $0 | @ft ((@ft+0.4 $10,000))
- @f2 On the tax return | $0 | __@f2b=yellow $0__ | @ft2 ((@ft2+0.3=black $0))
text @fk Two totals that never match: __@fk2* permanent__
--- @bs
# A temporary one __@ti3 leaves something behind__
[left 38]
image mower-repair 1:1 w=460
[right]
table End of Year 1 | Books | Return
- @b1 Warranty liability | ((@b1b $10,000)) | @b2 ((@b2b=black $0))
- @b4 The fine, already paid | $0 | $0
text @b3 Its __@b3b* book basis__ and its __@b3c* tax basis__ differ
```

What matters is what happens next, so follow each one for two years. [w1] The books count the warranty [w1b] in Year 1, when Grizzly sells the mowers. [w2] The return waits until Grizzly pays for the repairs, [w2b] in Year 2. [wt] But look at the totals. They're [ti1] the same. [wk] Only the years are different, so it's [wk2] temporary. [fb] Now the fine. [f1] The books count it [f1b] in Year 1. [f2] The return doesn't count it then, [f2b] or in Year 2, or [ti2] in any other year. [ft] So one total is $10,000, [ft2] and the other is zero. [fk] They never match, and that makes it [fk2] permanent. [bs] There's a second way to see it, on the balance sheet. [b1] At the end of Year 1, the books have a warranty liability of [b1b] $10,000. [b2] The tax return has [b2b] nothing yet. [b3] Those are called its [b3b] book basis and its [b3c] tax basis. When the two are different, there's a temporary difference. [b4] The fine is already paid, so it [ti3] left nothing behind.

## The permanent ones to know (perm)

```screen
# Two kinds of __@ti1 income that is never taxed__
buckets h=250
- @mu ![city-bond] Municipal bond interest
  - @mu1 From bonds of __@mu2 cities and states__
- @lf ![policy-office] Life insurance proceeds
  - @lf1 Paid to the company // __@lf2 when an officer dies__
--- @ex
# Two kinds of __@ti2 expense that is never deducted__
buckets h=250
- @fp ![mower-fine] Fines and penalties
  - @fp1 Paid to __@fp1+0.4 a government__
- @pr ![check] Life insurance premiums
  - @pr1 For __@pr1+0.4 the same kind of policy__
--- @who
# Check __@ti3 who the policy pays__
[left 38]
image contract 1:1 w=460
[right]
big @wh1 It pays __@wh2* the company itself__
list plain
- @wh3 The premiums: __@wh3b=yellow not deducted__
- @wh4 The payout: __@wh4b normally not taxed__
```

There aren't many permanent ones, and four of them are worth knowing by heart. Two are [ti1] income that's never taxed. [mu] The first is interest on municipal bonds, [mu1] which are bonds of [mu2] cities and states. [lf] The second is life insurance, [lf1] when the policy pays the company [lf2] because an officer died. [ex] The other two are [ti2] expenses that are never deducted. [fp] Fines and penalties, [fp1] when they're paid to a government. [pr] And the premiums [pr1] for that same life insurance. [who] So with life insurance, check [ti3] who the policy pays. [wh1] These rules are for a policy that pays [wh2] the company itself. [wh3] It doesn't deduct [wh3b] the premiums, [wh4] and it normally isn't taxed on [wh4b] the payout.

## From book income to taxable income (walk)

```screen
# Start with __@ti1 pretax financial income__
[left 38]
image ledger 1:1 w=460
[right]
big @st1 __@st1b $200,000__ on the books
list plain
- @st2 __@st2b Book income__, for short
- @st3 For each difference, see what the // books did, and __@st3b* undo it__
--- @pe
# First, undo __@ti4 the permanent ones__
table What the books did | On the return | So you
- @s1 Counted __@s1a $20,000__ of bond interest | Never taxed | @s1b __@s1b+0.1* Subtract__
- @s2 Took off the __@s2a $10,000__ fine | Never deducted | @s2b __@s2b+0.1* Add back__
--- @te
# Then, undo __@ti5 the temporary ones__
table What the books did | On the return | So you
- @s3 Took off __@s3a $60,000__ less depreciation | Deducted now | @s3b __@s3b+0.1* Subtract__
- @s4 Took off the __@s4a $10,000__ warranty | Deducted later | @s4b __@s4b+0.1* Add back__
--- @br
# Taxable income is __@ti2 $140,000__
bridge h=450 $
- @a0 (start) Book income | ((@a0+0.4=black 200000))
- @a1 Bond interest | -20000
- @a2 Fine | +10000
- @a3 Extra // depreciation | -60000
- @a4 Warranty | +10000
- @a5 (total) Taxable income | ((@a5+0.5 140000))
--- @nt
# This year, both $10,000 amounts are __@ti3 added back__
cards h=260
- @nt1 ![mower-fine] The fine ;; __@nt2=yellow* Gone for good__
- @nt3 ![mower-repair] The warranty ;; __@nt4* A deduction in Year 2__
```

Now let's get from Grizzly's books to its taxable income. Start with the income on the books, before tax, which is [st1] [st1b] $200,000. The exam calls that [ti1] pretax financial income. [st2] We'll say [st2b] book income, for short. [st3] Then take each difference, see what the books did, and [st3b] undo it. [pe] First, [ti4] the permanent ones. [s1] The books counted [s1a] $20,000 of interest on city bonds. That's never taxed, so [s1b] subtract it. [s2] They took off [s2a] the fine. The return doesn't allow that, so [s2b] add it back. [te] Then [ti5] the temporary ones. [s3] They took off [s3a] $60,000 less depreciation than the return does, so [s3b] subtract that. [s4] And they took off [s4a] the warranty, which isn't deductible yet, so [s4b] add it back, too. [br] Here's the whole walk. [a0] Start at $200,000. [a1] Take out the interest, [a2] put back the fine, [a3] take out the extra depreciation, [a4] and put back the warranty. [a5] You end at [ti2] $140,000. [nt] Notice the two amounts of $10,000. In this year's walk, they're both [ti3] added back. [nt1] But the fine is [nt2] gone for good, [nt3] and the warranty will be [nt4] a deduction next year.

## Which kind moves the tax rate? (rate)

```screen
# Adjust for __@ti1 the permanent ones only__
table Grizzly Inc., Year 1 | Amount
- @t0 Book income | $200,000
- @t1 Bond interest, never taxed | (20,000)
- @t2 Fine, never deducted | 10,000
- @t3 (total) Taxed sooner or later | ((@t3b $190,000))
- @t4 (double) Tax expense, at 21% | ((@t4b $39,900))
--- @ef
# The effective rate is __@ti2 not 21%__
[left 38]
image calculator-tape 1:1 w=460
[right]
eq @ef1 $39,900 ÷ $200,000 | @ef2 = ((@ef2+0.4 19.95%))
list plain
- @ef3 This is __@ef4* the effective tax rate__
- @ef5 __@ef6 Permanent differences__ move it
--- @sp
# Temporary ones only __@ti3 move tax to another year__
stack max=39900 Tax expense: ((@sum $39,900))
- @p1 gray 29400 __@p1b $29,400__ ;; On this year's return: // 21% of $140,000
- @p2 green 10500 __@p2b $10,500__ ;; In later years
text @p3 The total stays the same, __@p3b as long as the rate does__
```

So what does each kind do to the tax? [t0] Take the $200,000 again, and this time, adjust it for [ti1] the permanent ones only. [t1] The interest is never taxed, [t2] and the fine is never deducted. [t3] That leaves [t3b] $190,000, which will all be taxed, sooner or later. [t4] At 21%, that's [t4b] $39,900 of tax expense. [ef] [ef1] Divide it by book income, [ef2] and you get 19.95%, [ti2] not 21%. [ef3] That's called [ef4] the effective tax rate, and it works like it did at Travelers. [ef5] And it's the [ef6] permanent differences that move it. [sp] So where did the depreciation and the warranty go? They only decide [ti3] when the tax is paid. [p1] 21% of $140,000 is [p1b] $29,400, on this year's return. [p2] The other [p2b] $10,500 comes in later years. Together, that's [sum] the same $39,900. [p3] Temporary differences don't change the total, [p3b] as long as the tax rate stays the same.

## Will it raise or lower later taxes? (turn)

```screen
# Will taxable income go __@ti1 up or down__ later?
buckets h=200
- @up ![bills] __@up1 Up: more tax later__
  - @up2 A deferred tax __@up3* liability__
- @dn ![safe] __@dn1 Down: less tax later__
  - @dn2 A deferred tax __@dn3* asset__
--- @tl
# Look at __@ti2 what is left for later__
timeline pad=0 0..3
- @tl year gray 0..1.3 Year 1
- @tl year gray 1.3..3 Later years
- @d1 span row=2 gray 0..1.3 More depreciation
- @d2 span row=2 green 1.3..3 Less depreciation: __@d3 more tax__
- @w1 span row=1 gray 0..1.3 No warranty deduction
- @w2 span row=1 green 1.3..3 Deducts $10,000: __@w3 less tax__
--- @er
# Use the rate for the year when it __@ti6 evens out__
timeline pad=0 0..2
- @er+0.3 year gray 0..1 Year 1: 21%
- @er+0.3 year green 1..2 Year 2: __@e2b 25%__
- @e3 0.5 ^ w=640 __@e3+0.4=yellow Not this rate__
- @e4 1.5 ^ w=640 $10,000 × 25% = __@e4b* $2,500__ ;; The warranty's deferred tax asset
text @e5 The new rate has to be __@e5b* a law already__, not a proposal
--- @sh
# Only __@ti3 two of the four__ are on the balance sheet
table | Difference | Tax at 21% | On the balance sheet
- @x1 Extra depreciation | $60,000 | ((@x1b $12,600)) | A liability
- @x2 Warranty | 10,000 | ((@x2b $2,100)) | An asset
- @x3 Bond interest | 20,000 | | __@x3b=yellow Nothing__
- @x4 Fine | 10,000 | | __@x4b=yellow Nothing__
```

A temporary difference leaves a deferred tax. To see which side it goes on, ask if later taxable income will go [ti1] up or down when it evens out. [up] If it goes [up1] up, the company will pay more tax then, [up2] so it has a deferred tax [up3] liability. [dn] If it goes [dn1] down, the company will pay less, [dn2] so it has a deferred tax [dn3] asset. [tl] So for each one, look at [ti2] what's left for later. [d1] In Year 1, Grizzly's return took more depreciation than its books did. [d2] So there's less left to deduct in later years, and that means [d3] more tax. It's a liability. [w1] The warranty goes the other way. There's no deduction in Year 1, [w2] and $10,000 to deduct in Year 2, so [w3] less tax. It's an asset. [er] How much of an asset? Use the tax rate for the year when it [ti6] evens out. Say the rate is 21% in Year 1, and a new law makes it [e2b] 25% in Year 2. The repairs are deducted in Year 2, [e3] so the 21% doesn't matter. [e4] The asset is $10,000 times 25%, which is [e4b] $2,500. [e5] This works only because the new rate is [e5b] a law already, and not a proposal. [sh] For Grizzly, the rate is 21% in every year. [x1] So the depreciation is a liability of [x1b] $12,600, [x2] and the warranty is an asset of [x2b] $2,100. [x3] The interest leaves [x3b] nothing, [x4] and so does [x4b] the fine. So [ti3] only two of the four are there.

## The ones that the exam likes (sort)

```screen
# An installment sale is __@ti0 paid over several years__
[left 38]
image farmland 1:1 w=500
[right]
big @gc Land that it does not need
list plain
- @gc2 The profit: __@gc2+0.6 $9,000__
- @gc3 The payments: __@gc4 over three years__
--- @ins
# It is __@ti1 taxed as the cash comes in__
table A $9,000 profit | Year 1 | Year 2 | Year 3
- @i1 On the books | ((@i1b $9,000)) | $0 | $0
- @i2 On the tax return | $3,000 | @i2a $3,000 | @i2b $3,000
text @i3 __@i3b $6,000__ is still to be taxed: __@i3c* a liability__
--- @re
# __@re1 Rent paid early__ is __@ti2 taxed early__
[left 38]
image warehouse 1:1 w=460
[right]
table $12,000 for Year 2 | Year 1 | Year 2
- @q1 On the return | ((@q1b $12,000)) | $0
- @q2 On the books | $0 | ((@q2b $12,000))
text @q3 The tax comes first: __@q3b* an asset__
--- @es
# The books estimate, and __@ti3 the return waits__
buckets h=230
- @e1 ![worried] Customers who may not pay
  - @e1b Deducted when an account // __@e1c is written off__
- @e2 ![old-mowers] Mowers that are out of date
  - @e2b Deducted when they are // __@e2c sold or scrapped__
text @e3 Expense now, deduction later: __@e3b* both are assets__
```

Here are three more that the exam likes. The first is [ti0] an installment sale. [gc] In Year 1, Grizzly sells a piece of land that it doesn't need, [gc2] at a profit of $9,000. [gc3] The buyer pays [gc4] over three years. [ins] [i1] The books count the whole profit [i1b] in Year 1. [i2] The return counts it [ti1] as the cash comes in, so it's $3,000 in Year 1, [i2a] $3,000 in Year 2, [i2b] and $3,000 in Year 3. [i3] At the end of Year 1, [i3b] $6,000 is still to be taxed. That's [i3c] a liability. [re] The second is the one that people miss. In December, somebody [re1] pays Grizzly early, $12,000 to rent space in its warehouse for all of Year 2. [q1] The return taxes that [ti2] [q1b] right away. [q2] The books wait until [q2b] Year 2, when it's earned. On the books, rent that's paid early is a liability. [q3] But its deferred tax is [q3b] an asset, because the tax is already paid, and it won't be paid again in Year 2. [es] The third is anything that the books [ti3] estimate. [e1] Some customers may not pay, [e1b] and the return waits until a specific account [e1c] is written off. [e2] Some mowers are out of date, [e2b] and the return waits until they're [e2c] sold or scrapped. [e3] It's an expense now, and a deduction later, so [e3b] both are assets.

## On one screen (recap)

```screen
# Will the difference __@ti1 ever even out__?
recap
- @r1 :lock-open: Never | @r1b __@r1b+0.2* Permanent__: no deferred tax
- @r2 :percent: A permanent one moves | @r2b __@r2b+0.2* The effective tax rate__
- @r3 :calendar-clock: In a later year | @r3b __@r3b+0.2* Temporary__: a deferred tax
- @r4 :trending-up: More taxable income later | @r4b __@r4b+0.2* A liability__
- @r5 :trending-down: Less taxable income later | @r5b __@r5b+0.2* An asset__
```

Here it is on one screen. Ask if the difference will [ti1] ever even out. [r1] If it never will, [r1b] it's permanent, and there's no deferred tax. [r2] It just moves [r2b] the effective tax rate. [r3] If it will, in a later year, [r3b] it's temporary, and there's a deferred tax. [r4] If that later year has more taxable income because of it, [r4b] it's a liability. [r5] If it has less, [r5b] it's an asset.

## Where to go next (outro)

[links] So before you calculate anything, look ahead, and ask what happens in the later years. [next] In the next video, we'll put numbers on the temporary ones, and watch a deferred tax liability grow, and then shrink. [date] See you there.
