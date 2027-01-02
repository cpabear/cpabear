---
number: 10.11
title: One family's tax, // from income to refund
subtitle: Every step of a return, in order, with one family's numbers
bear: high-five
voice: Wren
spoken: shine
links: Tax Computation and Credits: the chapter, its practice questions, and a simulation
---

## From income to a refund (hook)

```screen
# How does income turn into __@ti1 a refund__?
[left 38]
image tax-return 1:1 w=480
[right]
big @h0 Four steps, // __@h0b always in this order__
list numbers
- @h1 __@h1b Tax__ the income
- @h2 Take off __@h2b credits__
- @h3 Add __@h3b other taxes__
- @h4 Subtract __@h4b what was already paid__
--- @wy
# The order __@ti2* changes the answer__
buckets h=230
- @w1 ![layer-cake] Income goes in __@w1b layers__
  - @w1c Each layer has __@w1d a rate of its own__
- @w2 ![check] Some credits __@w2b stop at zero__
  - @w2c And some __@w2d* pay out cash__
```

A tax return starts with a family's income, and it ends with [ti1] a refund, or with a bill. [h0] In between, there are four steps, [h0b] always in this order. [h1] First, you work out [h1b] the tax on the income. [h2] Second, you take off [h2b] the family's credits. [h3] Third, you add [h3b] any other taxes that they owe. [h4] And fourth, you subtract [h4b] what they've already paid. [wy] The order matters, because [ti2] it changes the answer. [w1] Income goes in [w1b] layers, [w1c] and each layer has [w1d] a rate of its own. [w2] Some credits [w2b] stop when the tax gets to zero, [w2c] and some [w2d] pay out cash after that. [title] In this video, we'll take one family all the way through. We'll start with [family] their income, and work out [brackets] the tax on their pay, and then [gains] on their stock. We'll take off [credits] two credits, add [niit] one more tax, and get to [payments] the refund. Then we'll ask [low] what would happen if they earned much less.

## Clara and Devon (family)

```screen
# Clara and Devon __@ti1 file together__
[left 38]
image family 1:1 w=500
[right]
list plain
- @f1 Maya is 8, and Leo is 11 // (__@f1b both under 13__)
- @f2 Clara earns ((@f2b=black $140,000))
- @f3 Devon earns ((@f3b=black $90,000))
--- @in
# What did they __@ti2 make in 2026__?
table Clara and Devon | 2026
- @i1 Their wages | ((@i1b=black $230,000))
- @i2 Interest from the bank | ((@i2b=black 10,000))
- @i3 Qualified dividends | ((@i3b=black 10,000))
- @i4 A gain on stock, held for 4 years | ((@i4b=black 30,000))
- (total) @i5 __@i6 Adjusted gross income (AGI)__ | ((@i5b $280,000))
--- @dd
# Take off __@ti3 the larger deduction__
columns h=340 $
- @d1 gray Standard // deduction | ((@d1b=black 32200))
- @d2 green Itemized: state taxes, // mortgage, and gifts | ((@d2b 40000))
text @d3 Their taxable income is $280,000 - $40,000 = ((@d3b $240,000))
--- @sp
# Now split it __@ti4* into two parts__
stack max=240000 Taxable income: $240,000
- @b1 gray 200000 __@b1b $200,000__ ;; Ordinary income
- @b2 green 40000 __@b2b $40,000__ ;; The dividends and the gain
text @b3 The green part gets __@b3b* lower rates__
```

Meet Clara and Devon. They're married, and they [ti1] file together. [f1] Maya is 8, and Leo is 11, [f1b] so both of them are under 13. [f2] Clara earns [f2b] $140,000, [f3] and Devon earns [f3b] $90,000. [in] So what did they [ti2] make in 2026? [i1] Their wages are [i1b] $230,000. [i2] The bank paid them [i2b] $10,000 of interest. [i3] They had [i3b] $10,000 of qualified dividends, which means dividends that get a lower rate. [i4] And they sold some stock, after four years, for a gain of [i4b] $30,000. [i5] That makes [i5b] $280,000. They have no adjustments to take off, so that's [i6] their adjusted gross income, or AGI. [dd] Next, they take [ti3] the larger deduction. [d1] The standard deduction is [d1b] $32,200. [d2] But their state taxes, mortgage interest, and gifts come to [d2b] $40,000, so they itemize. [d3] Their taxable income is [d3b] $240,000. [sp] Before you look at any rates, [ti4] split that into two parts. [b1] The first [b1b] $200,000 is ordinary income, like wages and interest. [b2] The other [b2b] $40,000 is the dividends and the gain, [b3] and that part gets [b3b] lower rates.

## The tax on ordinary income (brackets)

```screen
# The $200,000 goes in first, __@ti1 in three layers__
stack max=200000 Ordinary income: $200,000
- @s1 gray 24800 __@s1b 10%__ ;; $24,800
- @s2 dark 76000 __@s2b 12%__ ;; The next $76,000
- @s3 green 99200 __@s3b 22%__ ;; The last $99,200
text @s4 For a couple in 2026, the 22% layer __@s4b runs to $211,400__
text @s5 The layers get wider with prices, so __@s5b* they change every year__
--- @tb
# Tax each layer __@ti2 at its own rate__
table Layer | Rate | Tax
- @t1 $24,800 | 10% | ((@t1b=black $2,480))
- @t2 76,000 | 12% | ((@t2b=black 9,120))
- @t3 99,200 | 22% | ((@t3b=black 21,824))
- (total) @t4 $200,000 | | ((@t4b $33,424))
text @t5 It isn't 22% of everything. __@t5b=yellow That would be $44,000__
```

Ordinary income goes in first, [ti1] in layers, from the bottom up. [s1] For a couple in 2026, the first $24,800 is taxed at [s1b] 10%. [s2] The next $76,000 is taxed at [s2b] 12%. [s3] That leaves $99,200, and it's taxed at [s3b] 22%. [s4] The 22% layer [s4b] runs to $211,400, so none of this gets to the next rate. [s5] The layers get wider as prices go up, so the numbers [s5b] change every year. You don't have to know them by heart. [tb] Tax each layer [ti2] at its own rate. [t1] The first is [t1b] $2,480, [t2] the second is [t2b] $9,120, [t3] and the third is [t3b] $21,824. [t4] Together, that's [t4b] $33,424. [t5] And don't take 22% of the whole $200,000. [t5b] That would be $44,000, and it's far too much.

## The gain goes on top (gains)

```screen
# The dividends and the gain __@ti1 go on top__
svg h=540
<column x="410" y="185" width="270" height="305" class="gray" />
<text x="380" y="320" text-anchor="end" ring="g5=black">$200,000</text><text class="ax" x="380" y="366" text-anchor="end">Ordinary income</text>
<g data-at="g1" data-fx="fade"><column x="410" y="35" width="270" height="145" class="green" /></g>
<g data-at="g1"><text x="380" y="102" text-anchor="end" ring="g1b">$40,000</text><text class="ax" x="380" y="148" text-anchor="end">Dividends, gain</text></g>
<g data-at="g2"><path d="M408 352H1000" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 8" /><text x="1020" y="362" hl="g2b">0% ends at $98,900 in 2026</text></g>
<g data-at="g3"><text x="720" y="118" hl="g3b*">All of it is taxed at 15%</text></g>
<g data-at="g4"><text class="ax" x="720" y="30">20% starts above $613,700</text></g>
--- @rt
# So the tax on their income is __@ti2 $39,424__
table | Amount | Tax
- @r1 Ordinary income | $200,000 | ((@r1b=black $33,424))
- @r2 Dividends and gain, at 15% | 40,000 | ((@r2b=black 6,000))
- (total) @r3 Regular tax | $240,000 | ((@r3b $39,424))
--- @st
# What if they had sold the stock __@ti3=yellow within a year__?
columns h=290 $
- (legend) gray Tax on the $30,000 gain
- @c1 green Four years: // 15% | ((@c1b 4500))
- @c2 gray A year or less: // 22%, then 24% | ((@c2b=black 6972))
text @c3 A short-term gain is __@c3b=yellow ordinary income__, so __@c3c it goes in the layers__
text @c4 Waiting for more than a year saves them ((@c4b $2,472))
```

Now put the other $40,000 [ti1] on top. [g1] That's where [g1b] the dividends and the gain always go. These have three rates: 0%, 15%, and 20%. [g2] For a couple in 2026, 0% ends at [g2b] $98,900 of taxable income. Their [g5] ordinary income has already gone past that, so none of it gets 0%. [g4] And 20% starts above $613,700, which is far away. [g3] So [g3b] all of it is taxed at 15%. [rt] Now add the two parts. [r1] The ordinary income was [r1b] $33,424. [r2] And 15% of $40,000 is [r2b] $6,000. [r3] So their regular tax is [ti2] [r3b] $39,424. [st] What if they had sold the stock [ti3] within a year of buying it? [c1] At 15%, the tax on that gain is [c1b] $4,500. [c2] For stock held for a year or less, it would be [c2b] $6,972, [c3] because a short-term gain is [c3b] ordinary income. [c3c] So it goes in the layers, with part of it taxed at 22%, and the rest at 24%. [c4] Waiting for more than a year saves them [c4b] $2,472.

## Take off the credits (credits)

```screen
# For 2026, the child tax credit is __@ti1 $2,200 a child__
[left 38]
image parent-child 1:1 w=480
[right]
list plain
- @k1 Each child is __@k1b under 17__
- @k2 Each child has // __@k2b a Social Security number__
- @k3 For a couple, it starts to shrink // above __@k3b $400,000__
- @k4 So it is 2 × $2,200 = ((@k4b $4,400))
--- @dc
# The second credit is for __@ti2 care while they work__
[left 38]
image after-school 1:1 w=480
[right]
list plain
- @e1 They paid __@e1b $8,000__ // for care after school
- @e2 For two children, // only __@e2b $6,000__ counts
- @e3 At their income, the credit // is __@e3b 20%__ of that: ((@e3c $1,200))
--- @af
# Both of them come __@ti3 off the tax__
bridge h=430 min=30000 max=41000 $
- @a1 (start) Regular tax | ((@a1b=black 39424))
- @a2 Child tax credit | ((@a2b=black -4400))
- @a3 Care credit | ((@a3b=black -1200))
- @a4 (total) What is left | ((@a4b 33824))
```

Next come the credits. They have two. The first is the child tax credit, and for 2026, it's [ti1] $2,200 for each child. [k1] Each child has to be [k1b] under 17 at the end of the year, [k2] with [k2b] a Social Security number. [k3] For a couple, the credit starts to shrink above [k3b] $400,000, and they're well below that. [k4] So they get [k4b] $4,400. [dc] The second one is for [ti2] care that lets both parents work. [e1] They paid [e1b] $8,000 for care after school. [e2] For two children or more, only [e2b] $6,000 counts. [e3] And at their income, the credit is the lowest rate, [e3b] 20%, so that's [e3c] $1,200. [af] A credit comes [ti3] off the tax itself, dollar for dollar. [a1] Start with [a1b] $39,424. [a2] Take off [a2b] $4,400, [a3] and then [a3b] $1,200. [a4] That leaves [a4b] $33,824.

## One more tax (niit)

```screen
# They have investments, so check __@ti1 the 3.8% tax__
columns h=350 $
- @n1 gray Interest, dividends, // and the gain | ((@n1b=black 50000))
- @n2 green AGI over // $250,000 | ((@n2b 30000))
text @n3 The tax is on __@n3b* the smaller one__: $30,000 × 3.8% = ((@n3c $1,140))
--- @am
# Two other taxes to check, and __@ti2* they owe neither__
buckets h=210
- @m1 ![w2] Additional Medicare Tax
  - @m1b For a couple, on wages // __@m1c over $250,000__
  - @m1d Theirs are $230,000
- @m2 ![scale] Alternative minimum tax
  - @m2b Only if it comes out // __@m2c higher than the regular tax__
  - @m2d Theirs is lower
--- @tt
# Their total tax is __@ti3 $34,964__
table | 2026
- @o1 Regular tax, after the credits | ((@o1b=black $33,824))
- @o2 The 3.8% tax | ((@o2b=black 1,140))
- (total) @o3 Total tax | ((@o3b $34,964))
text @o4 The two credits __@o4b=yellow can't pay the 3.8% tax__
```

The third step is other taxes. Clara and Devon have investments, so check the net investment income tax, [ti1] the 3.8% tax. It has two amounts to compare. [n1] The first is what their investments made, [n1b] $50,000. [n2] The second is how far their AGI is over $250,000, and that's [n2b] $30,000. [n3] The tax is on [n3b] the smaller one. 3.8% of $30,000 is [n3c] $1,140. [am] There are two more taxes to check. [m1] The Additional Medicare Tax [m1b] is for couples with wages [m1c] over $250,000, [m1d] and theirs are $230,000. [m2] The alternative minimum tax is a second way to work out the tax. [m2b] They'd owe it only if it came out [m2c] higher than the regular tax, [m2d] and here it's lower. [ti2] So they owe neither of those. [tt] Now add up the tax. [o1] The regular tax, after credits, is [o1b] $33,824. [o2] The 3.8% tax is [o2b] $1,140. [o3] So their total tax is [ti3] [o3b] $34,964. [o4] Notice that the 3.8% tax went on after the credits. Credits like these two [o4b] can't be used to pay it.

## What they already paid (payments)

```screen
# They paid __@ti1 during the year__
table Paid for 2026 |
- @p1 Taken out of Clara's pay | ((@p1b=black $22,000))
- @p2 Taken out of Devon's pay | ((@p2b=black 10,000))
- @p3 Four estimated payments of $1,000 | ((@p3b=black 4,000))
- (total) @p4 Paid already | ((@p4b $36,000))
--- @rf
# So they get __@ti2 $1,036 back__
columns h=350 $
- @q1 gray Total tax | ((@q1b=black 34964))
- @q2 green Already paid | ((@q2b=black 36000))
text @q3 $36,000 - $34,964 = ((@q3b $1,036))
--- @le
# What if they had __@ti4=yellow paid only $30,000__?
[left 38]
image wallet 1:1 w=460
[right]
list plain
- @j1 They would owe the rest: ((@j1b=black $4,964))
- @j2 And there may be __@j2b=yellow a penalty__
- @j3 90% of this year's tax paid // __@j3b* on time__ is enough to avoid it
- @j4 That is ((@j4b $31,468)), __@j4c=yellow more than // they paid__
--- @al
# Here is __@ti3 the whole return__
doc Clara and Devon, 2026 ;; Taxable income: $240,000
- @y1 1. Regular tax | ((@y1b=black $39,424))
- @y2 2. Credits | ((@y2b=black (5,600)))
- @y3 3. The 3.8% tax | ((@y3b=black 1,140))
- @y4 Total tax | $34,964
- @y5 4. Already paid | ((@y5b=black (36,000)))
- (total) @y6 Refund | ((@y6b $1,036))
```

The last step is what they paid [ti1] during the year. [p1] Clara's employer took out [p1b] $22,000, [p2] and Devon's took out [p2b] $10,000. [p3] Nobody takes tax out of a dividend or a gain, so they also sent in four estimated payments of $1,000, [p3b] $4,000 in all. [p4] That's [p4b] $36,000. [rf] [q1] Their tax is [q1b] $34,964, [q2] and they paid [q2b] $36,000. [q3] So they get [ti2] [q3b] $1,036 back. [le] And what if they had paid [ti4] only $30,000? [j1] Then they'd owe the other [j1b] $4,964. [j2] They may owe [j2b] a penalty, too, for paying too little during the year. [j3] One way to stay safe is to pay 90% of this year's tax [j3b] on time. [j4] For them, that's [j4b] $31,468, and [j4c] they didn't pay that much. [al] Here's [ti3] the whole return, in four steps. [y1] One, the tax on their income, [y1b] $39,424. [y2] Two, take off [y2b] $5,600 of credits. [y3] Three, add [y3b] $1,140 of other tax. [y4] That's their total. [y5] And four, subtract the [y5b] $36,000 that they paid. [y6] The refund is [y6b] $1,036.

## What if they earned much less? (low)

```screen
# Now suppose that they make __@ti1 $72,000__
table Clara and Devon, with only wages |
- @x1 Wages, and AGI | $72,000
- @x2 The standard deduction | ((@x2b=black (32,200)))
- (total) @x3 Taxable income | ((@x3b $39,800))
text @x4 10% of $24,800, and 12% of $15,000: __@x4b a tax of__ ((@x4c $4,280))
--- @cr
# Now the credits are __@ti2 bigger than the tax__
stack max=6500 The credits
- @z1 gray 2100 ((@z1c=black $2,100)) ;; Care: __@z1b 35%__ of $6,000
- @z2 green 4400 ((@z2b=black $4,400)) ;; The two children
stack max=6500 The tax
- @z4 dark 4280 __@z3c $4,280__ ;; 10% and 12%
text @z3 Together, the credits are ((@z3b $6,500))
--- @wf
# The care credit goes first, because it __@ti3=yellow stops at zero__
svg h=560
<g data-at="w0" data-fx="fade"><column x="40" y="70" width="200" height="214" class="gray" /></g>
<g data-at="w0"><text x="140" y="54" text-anchor="middle" ring="w0b=black">$4,280</text><text class="ax" x="140" y="540" text-anchor="middle">Tax</text></g>
<g data-at="w1" data-fx="fade"><column x="330" y="70" width="200" height="105" class="gray" /></g>
<g data-at="w1"><text x="430" y="54" text-anchor="middle" ring="w1b=black">-$2,100</text><text class="ax" x="430" y="540" text-anchor="middle">Care credit</text></g>
<g data-at="w2" data-fx="fade"><column x="620" y="175" width="200" height="109" class="gray" /></g>
<g data-at="w2"><text x="720" y="159" text-anchor="middle" ring="w2b=black">-$2,180</text><text class="ax" x="720" y="540" text-anchor="middle">Child credit</text></g>
<path d="M20 288H1400" stroke="var(--text)" stroke-width="4" /><g data-at="zz"><text x="1420" y="301" hl="zz">$0</text></g>
<g data-at="w4" data-fx="fade"><column x="910" y="292" width="200" height="111" class="green" /></g>
<g data-at="w4"><text x="1010" y="455" text-anchor="middle" ring="w4b">$2,220</text><text class="ax" x="1010" y="540" text-anchor="middle">The rest of it</text></g>
<g data-at="w5" data-fx="fade"><column x="1200" y="292" width="200" height="100" class="green" /></g>
<g data-at="w5"><text x="1300" y="444" text-anchor="middle" ring="w5b">$2,000</text><text class="ax" x="1300" y="540" text-anchor="middle">From their pay</text></g>
--- @wh
# Their refund is __@ti4 $4,220__
[left 38]
image cash 1:1 w=460
[right]
list plain
- @v1 The care credit __@v1b is nonrefundable__: // it can't go below zero
- @v2 Part of the child tax credit // __@v2b is refundable__: it pays out
- @v3 In 2026, that part is // up to __@v3b $1,700 a child__
- @v4 __@v4c $72,000__ is too much for // __@v4b* the earned income credit__
```

Now change one thing. Suppose that they have no investments, and [ti1] their wages are only $72,000. [x1] That's their AGI, too. [x2] The standard deduction is better now, [x2b] $32,200, [x3] so their taxable income is [x3b] $39,800. [x4] At 10% and 12%, that's [x4b] a tax of [x4c] $4,280. [cr] And the credits? [z1] At this income, the rate for care goes up to [z1b] 35%, so that credit is [z1c] $2,100 now. [z2] The child tax credit is still [z2b] $4,400. [z3] Together, they're [z3b] $6,500. [z4] And the tax is [ti2] only [z3c] $4,280. [wf] So here the order matters. [w0] Start with the [w0b] $4,280. [w1] The credit for care goes first, [w1b] $2,100, [ti3] because it stops at zero. [w2] Then [w2b] $2,180 of the child tax credit takes the tax [zz] down to zero. [w4] And the rest of that credit, [w4b] $2,220, comes back to them in cash. [w5] So does the [w5b] $2,000 that was taken out of their pay. [wh] Their refund is [ti4] $4,220. [v1] The credit for care [v1b] is nonrefundable. It can take the tax down to zero, and no further. [v2] But part of the child tax credit [v2b] is refundable, so it can pay out. [v3] In 2026, that part is at most [v3b] $1,700 for each child. [v4] There's another one that pays out, [v4b] the earned income credit. But at [v4c] $72,000, a couple with two children earns too much for it.

## The whole return on one screen (recap)

```screen
# Work it __@ti1* in this order__
recap
- @r1 :split: First | Split __@r1b* ordinary income__ from gains and dividends
- @r2 :layers: Tax | Ordinary income in layers, __@r2b* gains on top__
- @r3 :badge-minus: Credits | Nonrefundable ones __@r3b* stop at zero__
- @r4 :percent: Other taxes | 3.8%, on __@r4b* the smaller amount__
- @r5 :wallet: Payments | Tax from their pay, and __@r5b* estimated payments__
- @r6 :banknote: The end | What is left over is __@r6b* the refund__
```

So here's a whole return, [ti1] in order. [r1] First, split the taxable income. [r1b] Ordinary income is one part, and long-term gains and qualified dividends are the other. [r2] Then tax the ordinary income in layers, and put [r2b] the gains on top. [r3] Take off the nonrefundable credits, which [r3b] stop at zero. [r4] Add the other taxes, like 3.8% of [r4b] the smaller of two amounts. [r5] Then subtract what came out of their pay, [r5b] the estimated payments, and the refundable credits. [r6] If that's more than the tax, the rest is [r6b] the refund.

## Where to go next (outro)

[links] Every return follows those same steps, whether it's for one person or a family of ten. [next] In the next video, we turn to corporations, and to why the profit in a company's books isn't the income on its tax return. [date] Catch your breath first.
