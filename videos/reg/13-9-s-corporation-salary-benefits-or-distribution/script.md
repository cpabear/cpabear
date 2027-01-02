---
number: 13.9
title: Salary, benefits, // or distribution
subtitle: What an owner takes home, and what it's called
bear: scale
voice: Brendon
spoken: shine
links: S Corporation: the chapter, its practice questions, and a simulation
---

## Two ways to take money out (hook)

```screen
# An owner can take money out __@ti1 in two ways__
cards h=290
- @sal ![pay-stubs] __@sal+0.2 A salary__ ;; Pay for the owner's work // __@pay1* Payroll taxes: yes__
- @dis ![cash] __@dis+0.2 A distribution__ ;; The owner's share of the profit // __@pay2=yellow* Payroll taxes: no__
--- @iowa
# A CPA in Iowa had __@ti2 his own S corporation__
columns h=400 $
- @i1 gray His salary, // each year | ((@i1b=black 24000))
- @i3 green From his firm, // for 2002 | ((@i3b 203651))
- @i4 green From his firm, // for 2003 | ((@i4b 175470))
small Watson v. United States, federal appeals court in St. Louis, 2012
--- @i5
# The money went __@ti6 through his corporation__
svg h=440
<g data-at="i5"><picture name="office" x="190" y="250" width="280" height="240" /><text x="190" y="318" text-anchor="middle">His accounting firm</text></g>
<road y="150" from="350" to="630" data-at="i5" />
<g data-at="i5"><picture name="shares" x="790" y="250" width="280" height="240" /><text x="790" y="318" text-anchor="middle" hl="i7">His S corporation</text><text class="ax" x="790" y="368" text-anchor="middle">Paid its costs first</text></g>
<road y="150" from="950" to="1230" data-at="i6" />
<g data-at="i6"><picture name="cash" x="1390" y="250" width="280" height="240" /><text x="1390" y="318" text-anchor="middle" hl="i8=yellow">Distributions</text><text class="ax" x="1390" y="368" text-anchor="middle">No payroll taxes</text></g>
small Watson v. United States, federal appeals court in St. Louis, 2012
--- @c0
# The IRS said that the salary was __@ti3 too low__
[left 38]
image courthouse 1:1 w=480
[right]
big @c1 In 2012, a federal appeals court __@c1b* agreed__
text @q "a $24,000 salary was __@q2=line exceedingly low__ // when compared to __@q3=line the roughly $200,000__"
small Watson v. United States, // federal appeals court in St. Louis, 2012
```

If you own an S corporation, and you work for it, too, you can take money out [ti1] in two ways. [sal] One is a salary, which is pay for your work. [dis] The other is a distribution, which is your share of the profit. The name matters, because a salary has [pay1] payroll taxes on it, and a distribution [pay2] doesn't. So some owners make the salary very small. [iowa] Take a CPA in Iowa, who worked through [ti2] his own S corporation. [i1] For 2002, his salary was [i1b] $24,000, and for 2003, it was the same. [i3] But his accounting firm paid that corporation a share of its profit, and that was [i3b] $203,651 for 2002, [i4] and [i4b] $175,470 for 2003. [i5] So look at the way that money went. It came from the firm, and [ti6] through [i7] his corporation, which paid its own costs first. [i6] What was left went to him as [i8] distributions, and those had no payroll taxes. [c0] The IRS said that the salary was [ti3] too low. [c1] And in 2012, a federal appeals court [c1b] agreed. [q] It said that the salary was [q2] "exceedingly low when compared to [q3] the roughly $200,000". [title] In this video, we'll send [same] the same money both ways, and see [first] why the salary has to come first. We'll go back to Iowa, to see [worth] what that work was worth, and [moved] what changes when the IRS moves the money. Then we'll look at [health] the owner's health insurance, [two] who counts as an owner of more than 2%, [other] and where it all goes on the return.

## The same $10,000, both ways (same)

```screen
# Rosie has __@ti1 two roles__ in one company
[left 40]
image rosie 1:1 w=520 | @ro Rosie
[right]
big @pa Panda Inc., an S corporation
list plain
- @sch It is __@sch+0.3 a tennis school__
- @own She owns all of the stock: // __@own2* a shareholder__
- @wk She coaches there every day: // __@wk2* an employee__
--- @e0
# How much of $10,000 is left for Rosie?
svg h=640
<g data-at="e1"><text x="0" y="32" font-weight="500" hl="n1">As a salary</text></g>
<g data-at="e1" data-fx="sweep"><bar x="0" y="74" width="1320" class="gray" /></g>
<g data-at="e4"><text x="0" y="212" hl="k1">Rosie keeps $9,235</text><text class="ax" x="0" y="264">Before income tax</text></g>
<pointer from="360 200" to="462 162" class="gray" data-at="e4+0.2" bend="0.24" />
<g data-at="e2" data-fx="fade"><bar x="1337" y="74" width="107" class="dark" /></g>
<g data-at="e2+0.3"><text x="1270" y="212" text-anchor="end" hl="p1">Rosie pays $765</text><text class="ax" x="1270" y="264" text-anchor="end">Social Security and Medicare</text></g>
<pointer from="1290 200" to="1391 162" class="dark" data-at="e2+0.5" bend="0.24" />
<g data-at="e3" data-fx="fade"><bar x="1473" y="74" width="107" class="green" /></g>
<g data-at="e3+0.3"><text x="1400" y="32" text-anchor="end" hl="p2">Panda Inc. adds $765</text></g>
<pointer from="1424 20" to="1527 62" class="green" data-at="e3+0.5" bend="-0.3" />
<g data-at="d1"><text x="0" y="400" font-weight="500" hl="n2">As a distribution</text></g>
<g data-at="d1" data-fx="sweep"><bar x="0" y="442" width="1444" class="gray" /></g>
<g data-at="d2"><text x="0" y="580" hl="k2">Rosie keeps $10,000</text><text class="ax" x="0" y="632">Before income tax</text></g>
<pointer from="380 568" to="482 530" class="gray" data-at="d2+0.2" bend="0.24" />
<g data-at="d3" data-fx="fade"><bar x="1473" y="442" width="107" class="hatch" /></g>
<g data-at="d3+0.3"><text x="1400" y="400" text-anchor="end" hl="p3">Panda Inc. adds $0</text></g>
<pointer from="1424 388" to="1527 430" class="gray" data-at="d3+0.5" bend="-0.3" />
--- @b0
# The payroll taxes are __@ti7 $1,530, or nothing__
buckets h=230
- @b0 ![pay-stubs] As a salary
  - @b0 $765 from Rosie, and $765 from Panda Inc.
  - @b1 Together: __@b1b* $1,530__
- @b0 ![cash] As a distribution
  - @b0 $0 from Rosie, and $0 from Panda Inc.
  - @b2 Together: __@b2b=yellow* $0__
--- @x0
# __@ti2 Income tax__ reaches the money both ways
table Rosie's income | Salary | Distribution
- @x1 Wages, on her Form W-2 | ((@x1b $10,000)) | 0
- @x3 Profit, on her Schedule K-1 | 0 | ((@x3b $10,000))
- (total) @x4 Income that is taxed to her | @x4 ((@x4b=black $10,000)) | @x4 ((@x4b=black $10,000))
text @x2 Panda Inc. __@x2b* deducts a salary__, and __@x5=yellow* never a distribution__
small Before Panda Inc. deducts its own share of the payroll taxes
--- @qb
# The profit can get __@ti3 a deduction__, too
[left 38]
image tax-return 1:1 w=460
[right]
big @qb1 Qualified business income (QBI)
list plain
- @qb2 Rosie may deduct __@qb2b* up to 20%__ of it, // on her own return
- @qb3 Her salary __@qb3b=yellow* does not count__ as QBI
- @tw So there are __@tw2 two reasons__ // to want a small salary
```

[ro] This is Rosie. [ti1] She has two roles. [pa] Her S corporation, Panda, [sch] is a tennis school. [own] She owns all of the stock, so she's [own2] a shareholder. [wk] But she also coaches there every day, so she's [wk2] an employee. [e0] Let's follow $10,000 of Panda's money. [e1] Say it's [n1] a salary. [e2] First, Rosie's share of Social Security and Medicare comes out, and that's [p1] $765. [e4] So she keeps [k1] $9,235, before income tax. [e3] And Panda adds [p2] $765 of its own. [d1] Now call it [n2] a distribution. [d2] She keeps [k2] all $10,000, before income tax, [d3] and Panda adds [p3] nothing. [b0] So add up the payroll taxes, and they're [ti7] very different. [b1] On the salary, Rosie's half and Panda's half make [b1b] $1,530. [b2] On the distribution, there's [b2b] nothing from either one. [x0] But [ti2] income tax reaches the money both ways. [x1] If it's a salary, it's [x1b] $10,000 of wages, on her W-2. [x2] Panda [x2b] deducts it, so its profit goes down. [x3] A distribution is [x5] never deducted. So the money stays in Panda's profit, and [x3b] that's taxed to Rosie, through her K-1. [x4] It's [x4b] $10,000 of income each time. [qb] And the profit can get [ti3] a deduction, too. [qb1] It's for qualified business income, or QBI. [qb2] Rosie may be able to deduct [qb2b] up to 20% of it on her own return. [qb3] But her salary [qb3b] doesn't count as QBI. [tw] So owners have [tw2] two reasons to want a small salary, and the IRS watches for it.

## The salary comes first (first)

```screen
# Pay for the work __@ti1 comes first__
[left 40]
image tennis-lesson 1:1 w=520
[right]
big @f1 An owner who works there // has to get __@f1b* reasonable compensation__
list plain
- @f2 On a W-2, __@f2b like any employee__
- @f3 And __@f3b* before any distributions__
--- @w0
# What is __@ti2 her work__ worth?
stack @w0 max=100000 Panda Inc. pays Rosie __@w1 $100,000__ in 2026
- @w2 green 70000 __@w2b $70,000__ ;; What it would cost // to hire a coach like her
- @w3 gray 30000 __@w3b $30,000__ ;; This part can be // a distribution
--- @t0
# Payroll taxes on $100,000, __@ti3 three ways__
columns h=400 $
- @t1 gray All of it // is salary | ((@t1b=black 15300))
- @t2 green $70,000 // is salary | ((@t2b 10710))
- @t3 gray None of it // is salary | ((@t3b=black 0))
text @t4 The middle one __@t4b* follows the rule__, and it still saves __@t5 $4,590__
small Only Social Security and Medicare, at __@t6 15.3%__
--- @sp
# This is one reason to __@ti6 choose an S corporation__
cards h=250
- @sp1 ![shop] __@sp1+0.2 No corporation__ ;; Self-employment tax // on __@sp2=yellow the whole profit__
- @sp3 ![shares] __@sp3+0.2 An S corporation__ ;; Payroll taxes // on __@sp4* only the salary__
--- @n0
# What if the owner __@ti4 does not work there__?
[left 40]
image owner-away 1:1 w=520
[right]
big @n1 Only owns the stock
list plain
- @n2 There is __@n2b no work to pay for__
- @n3 So __@n3b* no salary has to come first__
--- @cs
# The IRS looks for __@ti5 opposite mistakes__
buckets h=230
- @cc ![office] In a C corporation
  - @cc1 A salary that is __@cc1b=yellow* too high__
  - @cc2 The extra part becomes __@cc2b a dividend__, // and it cannot be deducted
- @ss ![shares] In an S corporation
  - @ss1 A salary that is __@ss1b=yellow* too low__
  - @ss2 Distributions become __@ss2b wages__, // with payroll taxes
```

The rule is that pay for the work [ti1] comes first. [f1] An owner who works for the S corporation has to be paid [f1b] reasonable compensation. [f2] It goes on a W-2, [f2b] like any employee's pay, [f3] and it comes [f3b] before any distributions. How much is reasonable? [w0] Ask what [ti2] her work is worth. Say that Panda pays Rosie [w1] $100,000 in 2026. [w2] To hire somebody else for the same work, it would have to pay [w2b] $70,000. So that much is her salary, [w3] and the other [w3b] $30,000 can be a distribution. [t0] Now look at the payroll taxes [ti3] three ways. [t1] If it's all salary, they're [t6] 15.3% of $100,000, or [t1b] $15,300. [t2] With a $70,000 salary, they're [t2b] $10,710. [t3] And with no salary, they're [t3b] zero, until the IRS looks. [t4] The middle one [t4b] follows the rule, and it still saves [t5] $4,590. [sp] That's one reason why people [ti6] choose an S corporation. [sp1] With no corporation, Rosie would owe self-employment tax on [sp2] her whole profit. [sp3] Here, she has payroll taxes on [sp4] only the salary. [n0] Now change one fact. What if the owner [ti4] doesn't work there? [n1] They only own the stock. [n2] Then there's [n2b] no work to pay for, [n3] so [n3b] no salary has to come first. [cs] Also, check which kind of corporation it is, because the IRS looks for [ti5] opposite mistakes. [cc] In a C corporation, [cc1] an owner's salary may be [cc1b] too high. [cc2] The extra part becomes [cc2b] a dividend, which the corporation can't deduct. [ss] In an S corporation, [ss1] it may be [ss1b] too low. [ss2] Then distributions become [ss2b] wages.

## What was the CPA's work worth? (worth)

```screen
# The CPA did have a salary: it was __@ti1 too small__
stack @o1 max=91044 What his work was worth in a year: __@o1b $91,044__
- @o2 gray 24000 __@o2b $24,000__ ;; What he was paid // as salary
- @o3 green 67044 __@o3b $67,044__ ;; What the courts // treated as wages, too
text @o4 The same amount __@o4b for 2002 and for 2003__
small Watson v. United States, federal appeals court in St. Louis, 2012
--- @j0
# So __@ti2=yellow some salary__ is not enough
[left 40]
image small-pay 1:1 w=500
[right]
big @j1 The judgment: ((@j1b $23,431.23))
list plain
- @j2 The missing __@j2b employment taxes__
- @j3 And __@j3b=yellow* penalties and interest__
- @j4 For __@j4b both years together__
small Watson v. United States, // federal appeals court in St. Louis, 2012
```

Now back to Iowa. That CPA did have a salary, but it was [ti1] too small. [o1] The courts found that his work was worth [o1b] $91,044 a year. [o2] He'd been paid [o2b] $24,000 as a salary. [o3] So another [o3b] $67,044 was treated as wages, [o4] and it was the same [o4b] for each of the two years. [j0] So [ti2] some salary isn't enough. [j1] The judgment was for [j1b] $23,431.23. [j2] That's the missing [j2b] employment taxes, [j3] with [j3b] penalties and interest, [j4] for [j4b] both years together.

## When the IRS moves the money (moved)

```screen
# Say that Rosie took __@ti1=yellow no salary at all__
[left 38]
image cash 1:1 w=460
[right]
list plain
- @mm1 Panda Inc. has __@mm1b $100,000__ of profit
- @mm2 She takes all of it __@mm2b as distributions__
- @mm3 But her work was worth __@mm3b $70,000__
- @mm4 So the IRS __@mm4b* recharacterizes__ // that much as wages
--- @m0
# What changes __@ti4 on the return__?
table Panda Inc. in 2026 | Before | After
- @m1 Rosie's wages | 0 | ((@m1b $70,000))
- @m2 Profit on her K-1 | $100,000 | ((@m2b $30,000))
- @m3 Distributions | $100,000 | ((@m3b $30,000))
- @m4 Payroll taxes | 0 | ((@m4b $10,710))
small Before Panda Inc. deducts its own share of the payroll taxes
--- @s0
# Her income __@ti2 is still $100,000__
stack @s1 max=100000 Before
- @s1 gray 100000 __@s1b $100,000__ ;; Profit
stack @s2 max=100000 After
- @s2 green 70000 __@s2b $70,000__ ;; Wages
- @s3 gray 30000 __@s3b $30,000__ ;; Profit
text @s4 Only the name is new, but __@s4b* the name brings the payroll taxes__
--- @z0
# Two numbers are __@ti3 easy to forget__
cards h=250
- @z1 ![report] __@z1b=yellow The profit__ ;; Wages are deducted, // so it goes down, too
- @z2 ![check] __@z2b=yellow The distributions__ ;; The same dollars // cannot be both
```

Now say that Rosie took [ti1] no salary at all. [mm1] Panda had [mm1b] $100,000 of profit, [mm2] and she took all of it [mm2b] as distributions. [mm3] But her work was worth [mm3b] $70,000. [mm4] So the IRS [mm4b] recharacterizes that much, which means that it now counts as wages. [m0] What changes [ti4] on the return? [m1] Now she has [m1b] $70,000 of wages. [m2] Panda deducts those, so the profit on her K-1 falls to [m2b] $30,000. [m3] Her distributions fall to [m3b] $30,000, too. [m4] And there's [m4b] $10,710 of payroll taxes to pay. [s0] But look at her income. [s1] Before, it was [s1b] $100,000 of profit. [s2] Now it's [s2b] $70,000 of wages, [s3] and [s3b] $30,000 of profit, and that's [ti2] still $100,000. [s4] Only the name is new, but [s4b] the name brings the payroll taxes. [z0] On the exam, two of these numbers are [ti3] easy to forget. [z1] One is [z1b] the profit. It goes down, because wages are deducted. [z2] The other is [z2b] the distributions, because the same dollars can't be wages and a distribution, too.

## The owner's health insurance (health)

```screen
# Panda Inc. pays for __@ti1 Rosie's health insurance__
[left 38]
image insurance 1:1 w=480
[right]
big @h1 It costs __@h1b $9,000__ a year
list plain
- @h2 For most employees, __@h2b that is tax free__
- @h3 But Rosie owns __@h3b* more than 2%__
- @h4 So for benefits, the law treats her // __@h4b* like a partner__, not an employee
--- @g0
# So it goes __@ti2 in her wages__
doc Form W-2 for 2026 ;; Panda Inc. for Rosie
- @g1 Salary | 70,000
- @g2 Health insurance that Panda Inc. pays | ((@g2b 9,000))
- (total) @g3 Box 1, wages | ((@g3b $79,000))
list plain
- @g4 Panda Inc. __@g4b still deducts it__, as pay
- @g5 On the $9,000: __@g5b* no Social Security or Medicare tax__
--- @v0
# Can she __@ti3 take it back off__?
table On Rosie's own return | No other plan | A plan at her husband's job
- @v1 Wages | $79,000 | @v5 $79,000
- @v2 Self-employed health insurance | ((@v2b (9,000))) | @v5 ((@v5b=black 0))
- (total) @v3 What is left | ((@v3b $70,000)) | @v6 ((@v6b=black $79,000))
text @v4 Only if she cannot join __@v4b=yellow* another employer's plan__
```

Next, [ti1] Rosie's health insurance. [h1] Panda pays [h1b] $9,000 a year for it. [h2] For most employees, [h2b] that's tax free. [h3] But Rosie owns [h3b] more than 2% of the stock. [h4] So for her benefits, the law treats her [h4b] like a partner, and not like an employee. [g0] That's why the $9,000 goes [ti2] in her wages. [g1] Her salary is $70,000. [g2] Add [g2b] the insurance, [g3] and box 1 of her W-2 says [g3b] $79,000. [g4] Panda [g4b] still deducts it. [g5] And its plan covers the other employees, too, so there's [g5b] no Social Security or Medicare tax on the $9,000. [v0] Can Rosie [ti3] take it back off? Often, yes. [v1] On her own return, she starts with $79,000. [v2] Then she deducts [v2b] $9,000 as self-employed health insurance, [v3] and that takes her back to [v3b] $70,000. [v4] But that's only if she can't join [v4b] another employer's plan. [v5] So change one fact. Say that she could join a plan that her husband's employer helps to pay for. Then she deducts [v5b] nothing, [v6] and she's taxed on the whole [v6b] $79,000.

## Who owns more than 2%? (two)

```screen
# You can own __@ti1 your family's stock__, too
buckets h=230
- @a1 ![family] __@a1+0.2 It counts as yours__
  - @a2 Your husband's or wife's
  - @a3 Your __@a3b children's and grandchildren's__
  - @a4 Your __@a4b parents'__
- @b1 ![grandparent] __@b1+0.2=yellow It does not__
  - @b2 Your __@b2b=yellow* brothers' and sisters'__
  - @b3 Your __@b3b=yellow* grandparents'__
--- @hi
# Now __@ti2 two of her family__ work there
[left 46]
image family-staff 4:3 w=620 | @hu Hugh | @in Inez
[right]
list plain
- @hu Hugh is Rosie's son: // he fixes the rackets
- @in Inez is Rosie's sister: // she runs the front desk
- @hv They own __@hvb no stock__ themselves
--- @r0
# Whose insurance goes __@ti3 in their wages__?
table Who works there | Stock | Over 2%?
- @r1 Rosie | 95% | @r1b __@r1b+0.1* Yes__
- @r2 Hugh, her son | None | @r2b __@r2b+0.1* Yes__
- @r3 Inez, her sister | None | @r3b __@r3b+0.1=yellow* No__
- @r4 Mark, who is not family | 2% | @r4b __@r4b+0.1=yellow* No__
- @r5 The office manager | 3%, then 1% | @r5b __@r5b+0.1* Yes__
--- @l0
# One day over 2% __@ti4 is enough__
timeline pad=0 0..12
- @l0 year gray 0..12 2026
- @l1 span green 0..5.5 Owns 3%
- @l2 span gray 5.5..12 Owns 1%
- @l2 5.5 June ;; Sells most of it
text @l3 The test looks at __@l3b* any day of the year__, // so all of the insurance for 2026 goes in wages
```

So who else is over 2%? Look at the family first, because you can own [ti1] your family's stock, too. [a1] It counts as yours [a2] if it belongs to your husband or wife, [a3] to [a3b] your children or grandchildren, [a4] or to [a4b] your parents. [b1] But you don't own the stock [b2] of [b2b] your brothers and sisters, [b3] or [b3b] your grandparents. [hi] Now [ti2] two people from Rosie's family work at the school. [hu] Hugh is her son, and he fixes the rackets. [in] Inez is her sister, and she's at the front desk. [hv] They own [hvb] no stock themselves. [r0] Panda pays for everybody's insurance, so whose goes [ti3] in their wages? [r1] Rosie has sold a little stock, and she still has 95%, so [r1b] hers does. [r2] Hugh has none. But he counts as owning his mother's, so [r2b] his does, too. [r3] Inez has none, and a sister's stock doesn't count, so [r3b] hers stays tax free. [r4] Mark isn't family, and he has exactly 2%. That isn't more than 2%, so [r4b] his is tax free, too. [r5] The office manager had 3%, and now it's 1%. [r5b] That's still a yes. [l0] Why? [l1] For the first part of the year, it was 3%, [l2] until most of it was sold in June. [l3] But the test looks at [l3b] any day of the year. So [ti4] one day is enough, and it covers all of 2026.

## Other benefits, and the return (other)

```screen
# Two more benefits __@ti1 lose their tax break__
table The benefit | Most employees | Owners over 2%
- @y1 Health insurance | Tax free | @y1b __@y1b+0.1 In their wages__
- @y2 Group-term life insurance | The first $50,000: // tax free | @y3 __@y3+0.1=yellow* Not tax free__
- @y4 Meals and lodging at work, // for the employer's convenience | Tax free | @y5 __@y5+0.1=yellow* Not tax free__
--- @u0
# Where does it go __@ti2 on the return__?
doc Form 1120-S for 2026 ;; Panda Inc.
- (hl@u1b) @u1 Page 1, line 7: pay of officers, such as Rosie | 70,000
- (hl@u2b) @u2 Line 7, too: her health insurance, as part of her pay | 9,000
- (hl@u3b) @u3 Schedule K, line 16d: distributions | 30,000
text @u4 Only the pay is __@u4b* a deduction__
--- @k0
# A reviewer reads __@ti3 two lines together__
[left 40]
image tennis-school 1:1 w=500
[right]
list plain
- @k1 Line 7, the officers' pay: __@k1b=yellow empty__
- @k2 Line 16d, the distributions: __@k2b $100,000__
- @k3 Then ask: __@k3b* who does the work here__, // and what are they paid?
```

Two more benefits [ti1] lose their tax break. [y1] For an owner over 2%, health insurance goes [y1b] in the wages. [y2] With group-term life insurance, the first $50,000 of coverage is tax free for most employees, [y3] but not for these owners. [y4] Meals and lodging at work, for the employer's convenience, [y5] aren't tax free for them, either. [u0] So [ti2] where does all this go on Form 1120-S? [u1] Rosie's salary goes on page 1, [u1b] line 7, with the pay of officers. [u2] Her insurance goes there, too, [u2b] as part of her pay. [u3] Her distributions go on Schedule K, [u3b] line 16d. [u4] Only the pay is [u4b] a deduction. [k0] When you review a return, read [ti3] two of those lines together. [k1] If line 7 is [k1b] empty, [k2] and line 16d has [k2b] $100,000, [k3] then ask [k3b] who does the work here, and what they're paid.

## What is it called? (recap)

```screen
# __@ti1 The name__ decides the tax
recap
- @r11 :briefcase: The owner works there | A __@r11b* reasonable salary__ comes first
- @r12 :hand-coins: Payroll taxes | On the salary, __@r12b=yellow* not on a distribution__
- @r13 :refresh-cw: The IRS moves money | Wages up, // __@r13b* profit and distributions down__
- @r14 :heart-pulse: Health insurance, over 2% | __@r14b* In wages__, and often deducted
- @r15 :users: Over 2% | On __@r15b* any day__, with some family stock
- @r16 :file-text: On Form 1120-S | Pay: __@r16b line 7__. // Distributions: __@r16c line 16d__
```

So [ti1] the name decides the tax. [r11] If the owner works there, [r11b] a reasonable salary comes first. [r12] Payroll taxes are on the salary, [r12b] and not on a distribution. [r13] When the IRS moves money to wages, [r13b] the profit and the distributions go down. [r14] For an owner of more than 2%, health insurance goes [r14b] in the wages, and the owner can often deduct it. [r15] The 2% is on [r15b] any day of the year, and it counts some of the family's stock. [r16] And on the return, pay goes on [r16b] line 7, and distributions go on [r16c] line 16d.

## Where to go next (outro)

[links] So before you ask how much an owner can take out, ask what their work is worth. [next] In the next video, somebody has drafted an S corporation's return, and the software has a list of messages about it. We'll clear them, one at a time. [date] That's one more video behind you.
