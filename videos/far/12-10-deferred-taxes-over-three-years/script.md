---
number: 12.10
title: Deferred taxes // over three years
subtitle: When every later year has its own tax rate
bear: chart
voice: Boyd
spoken: shine
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## A later year, and its own rate (hook)

```screen
# A deferred tax belongs to __@h0 a later year__
buckets h=230
- @cu ![tax-return] Current tax
  - @cu1 Goes on __@cu1b this year's return__
  - @cu2 Uses __@cu2b this year's rate__
- @de ![calendar] Deferred tax
  - @de1 Goes on __@de1b a later return__
  - @de2 Uses __@de2b* that year's rate__
--- @ma
# What if the rate __@ma0 keeps changing__?
fork
- @f1 Is there one tax rate for every later year? | @f1b Yes > Multiply the whole // difference once
- @f2 (end) Make a schedule, // __@f2b one year at a time__
--- @en
# Use only a rate that is __@en1* enacted__
[left 38]
image government 1:1 w=480
[right]
list plain
- @en2 Enacted means __@en2b signed into law__
- @en3 It can be for __@en3b a year that is still to come__
- @en4 A plan in the news __@en4b=yellow does not count__
```

A deferred tax is a tax that a company will pay, or save, in [h0] a later year. So which tax rate do you use for it? [cu] The current tax [cu1] goes on [cu1b] this year's return, [cu2] so it uses [cu2b] this year's rate. [de] The deferred tax [de1] goes on [de1b] a later return, [de2] so it uses [de2b] that year's rate. [ma] But what if the rate [ma0] keeps changing? [f1] Ask if there's one tax rate for every later year. [f1b] If there is, you multiply the whole difference once. [f2] If not, you make a schedule. You list what comes back in each year, and [f2b] give each year its own rate. [en] And you can only use a rate that's [en1] enacted. [en2] That means it's already [en2b] signed into law, [en3] even if it's for [en3b] a year that's still to come. [en4] A plan that you heard about in the news [en4b] doesn't count. [title] In this video, we'll follow one company for three years. We'll meet [setup] the company, and make a schedule for [machine] its machine and one for [warranty] its repairs. Then we'll do the tax for [year1] Year 1, [year2] Year 2, and [year3] Year 3, when a new law changes the plan. Last, we'll look at [balance] the balance sheet, and check that it all adds up.

## Kodiak Holdings and its four rates (setup)

```screen
# Kodiak Holdings makes __@k0 kitchen blenders__
[left 38]
image blender-shelf 1:1 w=480
[right]
big @k1 It earns ((@k1b $400,000)) a year // before tax
list plain
- @k2 Its income is __@k2b the same every year__
- @k3 Only __@k3b* the tax rate__ changes
--- @ra
# The law already has __@ra0 a rate for each year__
columns h=380 max=34 %
- @r1 Year 1 | ((@r1c=black 20))
- @r2 Year 2 | ((@r2c=black 25))
- @r3 Year 3 | ((@r3c=black 30))
- @r4 Year 4 | 30
text @r5 All four are __@r5b* already signed into law__
--- @tw
# The books and the tax return __@tw0 differ on two things__
cards h=250
- @t1 ![factory-machine] __@t1+0.2 A machine__ ;; The tax return deducts // its cost __@t1b faster__
- @t2 ![warranty-fix] __@t2+0.2 Free repairs__ ;; The books count // their cost __@t2b first__
```

Our company is Kodiak Holdings, and it makes [k0] kitchen blenders. [k1] To keep things simple, it earns [k1b] $400,000 before tax, [k2] and that's [k2b] the same every year. [k3] So only [k3b] the tax rate changes. [ra] When Year 1 begins, the law already has [ra0] a rate for each year. [r1] In Year 1, it's [r1c] 20%. [r2] In Year 2, it goes up to [r2c] 25%. [r3] In Year 3, it's [r3c] 30%, [r4] and it stays there. [r5] All of that is [r5b] already signed into law, so Kodiak can use it. [tw] Now, its books and its tax return [tw0] differ on two things. [t1] The first is a machine. The tax return deducts its cost [t1b] faster than the books do. [t2] The second is a warranty. If a blender breaks, Kodiak repairs it for free. The books count the cost of those repairs [t2b] first, and the tax return waits until Kodiak pays for them.

## The machine: tax to pay later (machine)

```screen
# The tax return __@a0 gets ahead, then falls behind__
table Machine, $200,000 | Books | Tax return | Difference
- @a1 Year 1 | @a1b ((@a1b+0.2=black $50,000)) | @a1c ((@a1c+0.2=black $110,000)) | @a1d ((@a1d+0.2 $60,000))
- @a2 Year 2 | 50,000 | @a2c 30,000 | @a2d __@a2d+0.2 (20,000)__
- @a3 Year 3 | 50,000 | @a3 30,000 | @a3 __@a3+0.2 (20,000)__
- @a4 Year 4 | 50,000 | @a4 30,000 | @a4 __@a4+0.2 (20,000)__
--- @ch
# What is __@ch0 still left to deduct__
chart h=430 x=0..4 y=0..200000:50000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4"
- @l1 line dark 0,200000 1,150000 2,100000 3,50000 4,0 at=2.3,140000 to=2 ;; Books
- @l2 line green 0,200000 1,90000 2,60000 3,30000 4,0 at=0.3,30000 to=1.6 ;; Tax return
- @ga! span 1,93000 1,147000 dx=0
text @ga The gap is __@ga+0.5 $60,000__ of income that will be __@gb1* taxed in later years__
--- @sc
# Give each year's part __@sc0 its own rate__
table Comes back in | Amount | Rate | Tax
- @s1 Year 2 | $20,000 | @s1b 25% | @s1c ((@s1c+0.2=black $5,000))
- @s2 Year 3 | 20,000 | @s2b 30% | @s2c ((@s2c+0.2=black 6,000))
- @s3 Year 4 | 20,000 | @s3b 30% | @s3c ((@s3c+0.2=black 6,000))
- @s4 (double) __@s4b* Deferred tax liability__ | | | @s4c ((@s4c+0.2 $17,000))
```

Start with the machine. It cost $200,000, and it lasts four years. [a1] In Year 1, the books take [a1b] $50,000 of depreciation, [a1c] and the tax return takes $110,000. [a1d] So the return [a0] gets ahead, by $60,000. [a2] In Year 2, the books take another $50,000, [a2c] but the return only has $30,000, [a2d] so $20,000 of the difference comes back. [a3] Year 3 is the same, [a4] and so is Year 4. [ch] This shows what each one has [ch0] still left to deduct. [l1] The books go down in a straight line. [l2] The tax return drops fast at first. [ga] At the end of Year 1, the gap is $60,000, and after that it closes. That gap is income that will be [gb1] taxed in later years. [sc] So let's give each year's part [sc0] its own rate. [s1] In Year 2, $20,000 comes back, [s1b] the rate is 25%, [s1c] and the tax is $5,000. [s2] In Year 3, it's another $20,000, [s2b] but at 30%, [s2c] that's $6,000. [s3] [s3b] And Year 4 is the same, [s3c] $6,000. [s4] Add those up, and [s4b] the deferred tax liability is [s4c] $17,000.

## The repairs: tax to save later (warranty)

```screen
# The books count __@w0 $20,000 of repairs__ in Year 1
[left 38]
image warranty-fix 1:1 w=480
[right]
big @w1 The tax return waits until // Kodiak Holdings __@w1b pays for them__
list plain
- @w2 It pays __@w2b $10,000 in Year 2__
- @w3 And __@w3b $10,000 in Year 3__
--- @ws
# These will be __@ws0 deductions in later years__
table Deducted in | Amount | Rate | Tax saved
- @v1 Year 2 | $10,000 | @v1b 25% | @v1c ((@v1c+0.2=black $2,500))
- @v2 Year 3 | 10,000 | @v2b 30% | @v2c ((@v2c+0.2=black 3,000))
- @v3 (double) __@v3b* Deferred tax asset__ | | | @v3c ((@v3c+0.2 $5,500))
text @v4 It expects __@v4b plenty of income__, so it needs no valuation allowance
--- @sh
# Could you __@sh0 skip the schedules__?
[left 38]
image calculator-tape 1:1 w=460
[right]
big @sh1 Look at __@sh1b all the later years together__
eq @sh2 $60,000 more income
eq @sh3 - $20,000 more deductions | @sh4 = ((@sh4+0.3=black $40,000))
--- @on
# Now try __@on0 just one rate__
table The $40,000, at one rate | Rate | Net tax
- @o1 Year 1's rate | 20% | @o1b __@o1b+0.2=yellow $8,000__
- @o2 Year 2's rate | 25% | @o2b __@o2b+0.2=yellow 10,000__
- @o3 Year 3's rate | 30% | @o3b __@o3b+0.2=yellow 12,000__
- @o4 (total) __@o4b* Each year at its own rate__ | | @o4c ((@o4c+0.2 $11,500))
```

Now the repairs. In Year 1, the books count [w0] $20,000 for blenders that will break. [w1] The tax return waits until Kodiak [w1b] pays for them. [w2] It pays [w2b] $10,000 in Year 2, [w3] and [w3b] $10,000 in Year 3. [ws] So these will be [ws0] deductions in later years, and they'll save tax. [v1] The $10,000 in Year 2, [v1b] at 25%, [v1c] saves $2,500. [v2] The $10,000 in Year 3, [v2b] at 30%, [v2c] saves $3,000. [v3] Together, [v3b] the deferred tax asset is [v3c] $5,500. [v4] Kodiak expects [v4b] plenty of income, so it will use all of it, and it doesn't need a valuation allowance. [sh] Could you [sh0] skip the schedules? [sh1] Look at [sh1b] all the later years together. [sh2] They'll have $60,000 more income, [sh3] and $20,000 more deductions. [sh4] So the difference is $40,000 in all. [on] Now try [on0] just one rate. [o1] At 20%, [o1b] the tax on that is $8,000. [o2] At 25%, [o2b] it's $10,000. [o3] At 30%, [o3b] it's $12,000. [o4] But [o4b] year by year, it's $17,000 less $5,500, [o4c] or $11,500. None of the three is right.

## Year 1's tax (year1)

```screen
# First, __@b0 this year's return__
bridge h=400 min=300000 $
- @b1 (start) Income // before tax | 400000
- @b2 The machine | -60000
- @b3 The repairs | +20000
- @b4 (total) Taxable // income | ((@b4b 360000))
small The columns start at $300,000
--- @cx
# Year 1's tax expense __@cx0 has two parts__
stack max=83500 Income tax expense: __@c6* $83,500__
- @c1 gray 72000 __@c1b $72,000__ ;; Current: $360,000 × 20%
- @c2 green 11500 __@c2b $11,500__ ;; Deferred
eq @c3 $17,000 liability | @c4 - $5,500 asset | @c5 = ((@c5+0.3 $11,500))
--- @jj
# The entry sets up __@jj0 both balances__
journal December 31, Year 1
- @j1 Dr __@j1b Income tax expense__ | 83,500
- @j2 Dr __@j2b* Deferred tax asset__ | 5,500
- @j3 Cr __@j3b Income taxes payable__ | 72,000
- @j4 Cr __@j4b* Deferred tax liability__ | 17,000
--- @wy
# Is the expense __@wy0 20% of income__?
[left 38]
image deferred-tax-rate-staircase 4:3 w=520
[right]
eq @wy1 $400,000 | @wy2 × 20% | @wy3 = __@wy3+0.3=yellow $80,000__
list plain
- @wy4 But the expense is __@wy4b $83,500__
- @wy5 It is ((@wy5b $3,500)) more
--- @mo
# It moved income into __@mo0 years with higher rates__
table Income moved to | Amount | Higher rate | More tax
- @y1 Year 2 | $10,000 | @y1b 5 points more | @y1c ((@y1c+0.2=black $500))
- @y2 Year 3 | 10,000 | @y2b 10 points more | @y2c ((@y2c+0.2=black 1,000))
- @y3 Year 4 | 20,000 | @y3b 10 points more | @y3c ((@y3c+0.2=black 2,000))
- @y4 (total) __@y4b* More tax than $80,000__ | | | @y4c ((@y4c+0.2 $3,500))
```

Now we can do Year 1's tax. First, [b0] this year's return. [b1] Income before tax is $400,000. [b2] The machine takes off $60,000 more on the return. [b3] The repairs weren't paid yet, so add back $20,000. [b4] Taxable income is [b4b] $360,000. [cx] The tax expense [cx0] has two parts. [c1] The current tax uses this year's rate, 20%, and that's [c1b] $72,000. [c2] The deferred tax comes from our two schedules. [c3] Take the $17,000 liability, [c4] less the $5,500 asset, [c5] and that's $11,500. Kodiak started with no deferred taxes, so [c2b] all of it is new. [c6] Together, the expense is $83,500. [jj] The entry sets up [jj0] both balances. [j1] Debit [j1b] income tax expense for $83,500, [j2] and debit [j2b] the deferred tax asset for $5,500. [j3] Credit [j3b] income taxes payable for $72,000, [j4] and credit [j4b] the deferred tax liability for $17,000. [wy] Is that [wy0] 20% of income? [wy1] [wy2] No. 20% of $400,000 is [wy3] only $80,000. [wy4] The expense is [wy4b] $83,500, [wy5] so it's [wy5b] $3,500 more. [mo] Here's why. Kodiak moved income out of Year 1, and [mo0] into years with higher rates. [y1] $10,000 went to Year 2, [y1b] where the rate is 5 points higher, [y1c] and that's $500 more. [y2] $10,000 went to Year 3, [y2b] at 10 points more, [y2c] so $1,000. [y3] And $20,000 went to Year 4, [y3b] [y3c] which is $2,000. [y4] Together, that's [y4b] the extra [y4c] $3,500.

## Year 2's tax (year2)

```screen
# In Year 2, __@d0 some of it comes back__
table Kodiak Holdings, Year 2 | Tax return
- @d1 Income before tax | $400,000
- @d2 The machine | @d2b ((@d2b+0.2=black 20,000))
- @d3 The repairs, now paid | @d3b ((@d3b+0.2=black (10,000)))
- @d4 (total) Taxable income | @d4b ((@d4b+0.2=black $410,000))
- @d5 (double) __@d5b* Current tax__, at Year 2's 25% | @d5c ((@d5c+0.2 $102,500))
--- @ee
# Then look only at __@ee0 the years that are left__
table End of Year 2 | Year 3, 30% | Year 4, 30% | Balance
- @e1 The machine | $20,000 | $20,000 |
- @e2 __@e2b Deferred tax liability__ | 6,000 | 6,000 | @e2c ((@e2c+0.2=black $12,000))
- @e3 The repairs | 10,000 | 0 |
- @e4 __@e4b Deferred tax asset__ | 3,000 | 0 | @e4c ((@e4c+0.2=black $3,000))
--- @gg
# The deferred tax is __@gg0* what changed__
table Kodiak Holdings, Year 2 | Start | End | Change
- @g1 Deferred tax liability | $17,000 | $12,000 | @g1b ((@g1b+0.2=black (5,000)))
- @g2 Deferred tax asset | 5,500 | 3,000 | @g2b ((@g2b+0.2=black (2,500)))
text @g3 Less tax to pay later: __@g3b $5,000 off the expense__
text @g4 Less tax to save later: __@g4b=yellow $2,500 added to it__
--- @hh
# Put Year 2's tax __@hh0 together__
[left 38]
image tax-return 1:1 w=460
[right]
eq @hh1 $102,500 | @hh2 - $5,000 | @hh3 + $2,500 | @hh4 = ((@hh4+0.3 $100,000))
list plain
- @hh5 Check: 25% of $400,000 is __@hh5b $100,000__
- @hh6 No rate changed this year, __@hh6b so it fits exactly__
--- @ii
# The entry makes __@ii0 both balances smaller__
journal December 31, Year 2
- @i1 Dr __@i1b* Income tax expense__ | 100,000
- @i2 Dr __@i2b Deferred tax liability__ | 5,000
- @i3 Cr __@i3b Deferred tax asset__ | 2,500
- @i4 Cr __@i4b Income taxes payable__ | 102,500
```

On to Year 2, when [d0] some of it comes back. [d1] Income is $400,000 again. [d2] The return's depreciation is smaller than the books' now, [d2b] so add $20,000. [d3] Kodiak pays for some repairs, [d3b] so take off $10,000. [d4] Taxable income is [d4b] $410,000. [d5] The rate is 25% now, so [d5b] the current tax is [d5c] $102,500. [ee] For the deferred part, look only at [ee0] the years that are left. [e1] The machine still has $20,000 in each one. [e2] At 30%, [e2b] the liability is $6,000 and $6,000, [e2c] or $12,000. [e3] The repairs have only Year 3's $10,000, [e4] so [e4b] the asset is [e4c] $3,000. [gg] Now, the deferred tax is [gg0] what changed. [g1] The liability went down [g1b] by $5,000. [g3] That's less tax to pay later, so [g3b] it comes off the expense. [g2] But the asset went down, too, [g2b] by $2,500. [g4] That's less tax to save later, so [g4b] it's added to the expense. [hh] Now put it [hh0] together. [hh1] Take the current tax, $102,500. [hh2] Subtract $5,000, [hh3] and add $2,500. [hh4] The expense is $100,000. [hh5] You can check that. 25% of $400,000 is [hh5b] $100,000, too. [hh6] No rate changed this year, [hh6b] so it fits exactly. [ii] The entry makes [ii0] both balances smaller. [i1] Debit [i1b] income tax expense, [i2] and debit [i2b] the liability, because it shrank. [i3] Credit [i3b] the asset, because it shrank, too, [i4] and credit [i4b] income taxes payable.

## Year 3: a new law (year3)

```screen
# In Year 3, a new law __@n0 cuts a later rate__
[left 38]
image government 1:1 w=480
[right]
big @n1 Year 4 drops from 30% to __@n1b* 20%__
list plain
- @n2 Year 3 itself __@n2b stays at 30%__
- @n3 It is signed in Year 3, // so it counts __@n3b in Year 3__
--- @nn
# The current tax __@nn0 doesn't feel it__
[left 38]
image tax-return 1:1 w=460
[right]
eq @p1 $400,000 | @p2 + $20,000 | @p3 - $10,000 | @p4 = __@p4+0.3 $410,000__
eq @p5 $410,000 | @p5+0.4 × 30% | @p6 = ((@p6+0.3 $123,000))
--- @qq
# The liability falls __@qq0 for two reasons__
bridge h=400 $
- @q1 (start) Start of // Year 3 | ((@q1b=black 12000))
- @q2 Year 3's part // comes back | -6000
- @q3 green The new rate, // 10 points less | -2000
- @q4 (total) End of // Year 3 | ((@q4b 4000))
text @q3a Year 4's $20,000 __@q3a+0.3 at 30% was $6,000__, and __@q3b* at 20% is $4,000__
--- @uu
# Put Year 3's tax __@uu0 together__
[left 38]
image piggybank 1:1 w=440
[right]
eq @uu1 $123,000 | @uu2 - $8,000 | @uu3 + $3,000 | @uu4 = ((@uu4+0.3 $118,000))
list plain
- @uu5 Check: 30% of $400,000 is __@uu5b $120,000__
- @uu6 The new rate __@uu6b* takes off $2,000__ more
--- @ww
# The entry __@ww0 closes out the repairs__
journal December 31, Year 3
- @u1 Dr __@u1b* Income tax expense__ | 118,000
- @u2 Dr __@u2b Deferred tax liability__ | 8,000
- @u3 Cr __@u3b Deferred tax asset__ | 3,000
- @u4 Cr __@u4b Income taxes payable__ | 123,000
--- @xx
# A lower rate __@xx0 isn't always good news__
buckets h=210
- @x1 ![bills] A deferred tax liability
  - @x2 You will __@x2b pay less__
  - @x3 The expense __@x3b* goes down__
- @x4 ![piggybank] A deferred tax asset
  - @x5 You will __@x5b save less__
  - @x6 The expense __@x6b=yellow goes up__
```

Then, in Year 3, a new law [n0] cuts a later rate. [n1] Year 4 drops from 30% to [n1b] 20%. [n2] Year 3 itself [n2b] stays at 30%. [n3] But the law is signed in Year 3, so its effect counts [n3b] in Year 3. [nn] The current tax [nn0] doesn't feel it. [p1] Start with $400,000, [p2] add $20,000 for the machine, [p3] and take off the last $10,000 of repairs. [p4] That's $410,000. [p5] At 30%, [p6] the current tax is $123,000. [qq] The liability does feel it. It falls [qq0] for two reasons. [q1] It started the year at [q1b] $12,000. [q2] Year 3's part came back, and that's $6,000. The last $20,000 comes back in Year 4. [q3a] At 30%, the tax on it was $6,000, [q3b] and at 20%, it's $4,000. [q3] So another $2,000 goes away. [q4] That leaves [q4b] $4,000. [uu] Now put it [uu0] together, the same way as last year. [uu1] Take the current tax, $123,000. [uu2] Subtract the $8,000 that the liability fell, [uu3] and add the asset's last $3,000. [uu4] The expense is $118,000. [uu5] To check it, take 30% of $400,000, [uu5b] which is $120,000. [uu6] Then the new rate [uu6b] takes off $2,000 more. [ww] In the entry, [ww0] the repairs are all paid, so the asset goes to zero. [u1] Debit [u1b] income tax expense, [u2] and debit [u2b] the liability. [u3] Credit [u3b] the asset, [u4] and credit [u4b] income taxes payable. [xx] But be careful. A lower rate [xx0] isn't always good news. [x1] With a liability, [x2] you'll [x2b] pay less later, [x3] so the expense [x3b] goes down. [x4] With an asset, [x5] you'll [x5b] save less later, [x6] so the expense [x6b] goes up.

## On the balance sheet (balance)

```screen
# The balance sheet shows __@z0 one net amount__
columns h=350 max=12500 $
- (legend) green Kodiak Holdings' net deferred tax liability, at year-end
- @z1 Year 1 | ((@z1b=black 11500))
- @z2 Year 2 | ((@z2b=black 9000))
- @z3 Year 3 | ((@z3b=black 4000))
text @z4 It is __@z4b* always noncurrent__, even the part that comes back next year
--- @ad
# In the end, __@ad0 it all adds up__
table tight Kodiak Holdings | Tax to pay | Tax expense
- @aa1 Year 1 | $72,000 | $83,500
- @aa2 Year 2 | 102,500 | 100,000
- @aa3 Year 3 | 123,000 | 118,000
- @aa4 Year 4 | 84,000 | 80,000
- @aa5 (double) All four years | @aa5b ((@aa5b+0.2=black $381,500)) | @aa5c ((@aa5c+0.2 $381,500))
text @aa6 Deferred tax only moves tax __@aa6b* between years__
```

On the balance sheet, the liability and the asset go together, as [z0] one net amount. That's allowed here because both belong to the same government. [z1] At the end of Year 1, it's [z1b] $11,500. [z2] At the end of Year 2, it's [z2b] $9,000. [z3] And at the end of Year 3, [z3b] $4,000. [z4] It's [z4b] always noncurrent, even the part that comes back next year. [ad] And here's why all of this is worth the trouble. Look at the tax that Kodiak has to pay, next to its expense. [aa1] They're different in Year 1, [aa2] in Year 2, [aa3] and in Year 3. [aa4] In Year 4, the last $4,000 comes back. [aa5] Now [ad0] add up all four years. [aa5b] The tax to pay is $381,500, [aa5c] and so is the expense. [aa6] Deferred tax doesn't create any tax. It only moves it [aa6b] between years.

## The whole thing on one screen (recap)

```screen
# Deferred taxes, when the rates change
recap
- @rc1 :calendar-days: Which rate | @rc1b The rate for __@rc1c* the year it comes back__
- @rc2 :landmark: Which law | @rc2b Only one that is __@rc2c* signed__
- @rc3 :table-2: Different rates | @rc3b __@rc3c* A schedule__, one year at a time
- @rc4 :scale: The deferred tax | @rc4b __@rc4c* The change__ in the balances
- @rc5 :arrow-down-up: A new rate | @rc5b Counts __@rc5c* in the year it is signed__
```

Here's all of it on one screen. [rc1] For a deferred tax, [rc1b] use the rate for [rc1c] the year when the difference comes back. [rc2] Use a law [rc2b] only once it's [rc2c] signed. [rc3] If later years have different rates, [rc3b] make [rc3c] a schedule, one year at a time. [rc4] The deferred tax for the year [rc4b] is [rc4c] the change in the balances. [rc5] And when a new rate comes along, [rc5b] its effect counts [rc5c] in the year it's signed, and goes into that year's expense.

## Where to go next (outro)

[links] So always work out the balances at the end of the year first, and let the change tell you the deferred tax. [next] In the next video, we'll take somebody else's tax note, check it line by line, and fix what's wrong.
