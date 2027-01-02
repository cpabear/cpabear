---
number: 8.10
title: Taking money out of // retirement accounts
subtitle: Moving it, borrowing it, and what part of it is taxed
bear: calculator
voice: Boyd
spoken: shine
links: Gross Income and Form 1040: the chapters, practice questions, and simulations
---

## He put it back, and was still taxed (hook)

```screen
# Most retirement money is taxed __@ti1 when it comes out__
cards h=220
- @a ![piggybank] It goes in // __@a1 before tax__
- @b ![calendar] It grows // __@b1 for years__
- @c ![cash] It comes out, // and __@c1* is taxed__
--- @la
# A tax lawyer took some out __@ti2 in 2008__
timeline pad=0 3..9
- @p1 4.47 ^ w=380 __@p1b April: $65,064__ ;; Out of his first IRA
- @p3 6.33 w=380 __@p3b June 10__ ;; He puts it back
- @p2 6.2 ^ w=380 __@p2b June 6: $65,064__ ;; Out of his second IRA
- @p4 8.1 w=380 __@p4b August 4__ ;; He puts it back
- @la year gray 3..9 2008
text @p5 Both times, it was back __@p5b* within 60 days__
--- @ct
# The second time, __@ti3=yellow he was taxed__
[left 38]
image gavel 1:1 w=460
[right]
big @c1a You can do it // __@c2* once in 12 months__
text @c3 That counts __@c3b all of your IRAs__ together
small Bobrow v. Commissioner, U.S. Tax Court, 2014
```

Most of the money in a retirement account is taxed [ti1] when it comes out. [a] It goes in [a1] before tax, [b] it grows [b1] for years, [c] and when you take it out, [c1] it's income. But a lot depends on how you do it. [la] In [ti2] 2008, a tax lawyer took money out of his {IRAs|I R A's}, his individual retirement accounts. [p1] In April, he took [p1b] $65,064 out of one. [p2] In June, he took the same amount [p2b] out of another. [p3] He put the first amount back [p3b] in June, [p4] and the second [p4b] in August. [p5] Both times, that was [p5b] within 60 days, so he thought that neither one was income. [ct] But the Tax Court said that [ti3] the second one was. [c1a] You can take money from an IRA and put it back [c2] only once in 12 months, [c3] and that counts [c3b] all of your {IRAs|I R A's} together. [title] In this video, we'll see [form] what the tax form tells you, [move] how to move an account, and [loan] what happens to a loan from a plan. Then we'll take money out of [mix] an IRA that was partly taxed before, and [roth] a Roth. We'll end with [early] who pays 10% more, [give] and how to give straight to charity.

## What the form tells you (form)

```screen
# Ask __@ti1 two questions__, every time
buckets h=200
- @q1 ![tax-return] How much is income?
  - @q2 All of it, unless it was __@q2b* taxed before__, // or it __@q2c* moves to another account__
- @q3 ![hourglass] Is there 10% more?
  - @q4 Yes, __@q4b* before age 59½__, // unless there is a good reason
--- @fm
# The form that comes is __@ti2 Form 1099-R__
doc Form 1099-R ;; What came out this year
- @f1 Box 1: Gross distribution | __@f1b Everything that came out__
- @f2 Box 2a: Taxable amount | __@f2b=yellow* Sometimes left blank__
- @f3 Box 4: Federal tax withheld | __@f3b Tax paid already__
- @f4 Box 7: Distribution code | __@f4b* Why it came out__
--- @cd
# The code __@ti3 is a clue__
table Box 7 | What it tells you
- @k1 1 | Early, and __@k1b=yellow the payer knows of no exception__
- @k2 2 | Early, and __@k2b an exception fits__
- @k7 7 | Normal, __@k7b at 59½ or older__
- @kg G | Moved __@kgb straight to another account__
- @kl L or M | __@klb A loan__ that was not paid back
```

Whenever money comes out, ask [ti1] two questions. [q1] First, how much of it is income? [q2] It's all income, unless it was [q2b] taxed before, or it [q2c] moves to another retirement account. [q3] Second, is there an extra tax of 10%? [q4] There is [q4b] before age 59 and a half, unless there's a good reason. [fm] The bank or the plan sends [ti2] {Form 1099-R|Form ten ninety-nine R}. [f1] Box 1 is [f1b] everything that came out. [f2] Box {2a|2 A} is the taxable amount, but it's [f2b] sometimes left blank. Then you have to work it out. [f3] Box 4 is the tax that was [f3b] held back. [f4] And box 7 has a code for [f4b] why the money came out. [cd] That code [ti3] is a clue. [k1] A 1 means early, and [k1b] the payer doesn't know of a good reason. [k2] A 2 means that [k2b] there is one. [k7] A 7 is normal, [k7b] at 59 and a half or older. [kg] G means that the money went [kgb] straight to another account. [kl] And L and M are for [klb] a loan that wasn't paid back.

## Moving it to another account (move)

```screen
# Mona, 49, __@ti1 leaves her job__
[left 40]
image leaving 1:1 w=500
[right]
table Her 401(k) at Polar Inc. |
- @n1 In the account | ((@n1b=black $80,000))
- @n2 Taxed before | __@n2b None of it__
- @n3 She wants it in | __@n3b A traditional IRA__
--- @tw
# A rollover can go __@ti2 two ways__
buckets h=200
- @d1 ![jar-pour] A direct rollover
  - @d2 The plan __@d2b* pays the IRA__
  - @d3 Held back for tax: __@d3b $0__
  - @d4 Income: __@d4b* $0__
- @i1 ![check] A check to Mona
  - @i2 The plan __@i2b=yellow* holds back 20%__
  - @i3 Held back for tax: __@i3b $16,000__
  - @i4 She gets __@i4b $64,000__
--- @st
# What if she moves __@ti3=yellow only the check__?
stack max=80000 Out of the 401(k): $80,000
- @s1 gray 64000 __@s1b=black $64,000__ ;; In the IRA: not taxed
- @s2 green 16000 __@s2b $16,000__ ;; Never got there: income
eq @s3 $16,000 × 10% | @s3+1 = ((@s3b $1,600)) more tax, at 49
text @s4 The $16,000 held back is __@s4b tax that she has already paid in__
--- @mk
# How can she move __@ti4 all of it__?
timeline 0..80 pad=110
- @m0 0 w=340 __@m0b Day 0__ ;; She gets $64,000
- @m2 span green 0..60 She adds __@m2b $16,000 of her own savings__
- @m1 60 w=340 __@m1b* Day 60__ ;; The last day
text @m3 She gets the $16,000 back __@m3b when she files her return__
--- @yr
# Once in 12 months is __@ti5 only for IRAs__
table From | How often
- @y1 One IRA to another, paid to you first | __@y1b=yellow* Once in 12 months__
- @y2 A plan at work to an IRA | __@y2b* No limit__
- @y3 Straight across | __@y3b* No limit__
```

Mona is 49, and she's just [ti1] left her job. [n1] She has [n1b] $80,000 in a {401(k)|four oh one K}, the retirement plan at work. [n2] [n2b] None of it was taxed before. [n3] She wants to move it to [n3b] a traditional IRA. [tw] Moving it is called a rollover, and it can go [ti2] two ways. [d1] The first is a direct rollover. [d2] The plan [d2b] pays the IRA, and Mona never touches the money. [d3] Nothing's [d3b] held back, [d4] and there's [d4b] no income. That's code G. [i1] The second is a check to Mona. [i2] Then the plan has to [i2b] hold back 20% for tax. [i3] That's [i3b] $16,000, [i4] so her check is for [i4b] $64,000. [st] Say that she puts [ti3] the whole check in an IRA. [s1] Then [s1b] $64,000 isn't taxed. [s2] But the other [s2b] $16,000 never got there, so it's income. [s3] And she's only 49, so there's 10% more, or [s3b] $1,600. [s4] The $16,000 isn't lost. It's [s4b] tax that she's already paid in. [mk] So how can she move [ti4] all of it? [m0] She gets her check [m0b] on day 0. [m2] She has to add [m2b] $16,000 from her own savings, [m1] and do it [m1b] by day 60. [m3] She'll get the $16,000 back [m3b] when she files her return. [yr] And what about once in 12 months? [ti5] That's only for {IRAs|I R A's}, [y1] when the money goes from one to another, [y1b] and it's paid to you first. [y2] Mona's comes from a plan at work, so there's [y2b] no limit. [y3] And money that goes straight across [y3b] never has one.

## A loan that isn't paid back (loan)

```screen
# Mona also __@ti1 borrowed from her plan__
[left 38]
image loan 1:1 w=460
[right]
big @l1 A loan from your own 401(k) // __@l1b* is not income__
list plain
- @l2 Half of the account, or __@l2b $10,000__ if that is more
- @l3 Never __@l3b over $50,000__
- @l4 Paid back __@l4b within 5 years__
--- @lv
# She still owes __@ti2 $9,000__
buckets h=200
- @o1 ![office] If she kept the job, and stopped paying
  - @o2 __@o2b A deemed distribution__, code L
  - @o3 It is income, and __@o3b=yellow* she cannot roll it over__
- @o4 ![leaving] But she left the job
  - @o5 __@o5b A loan offset__, code M
  - @o6 It is income, but __@o6b* she can roll it over__
--- @dl
# A loan offset gets __@ti3 more than 60 days__
timeline pad=0 0..24
- @dl year gray 0..12 2026
- @dl year gray 12..24 2027
- @e1 5.5 ^ w=360 __@e1b June__ ;; She leaves
- @e2 15.5 w=380 __@e2b April 15__ ;; Her return is due
- @e3 21.5 ^ w=380 __@e3b* October 15__ ;; With an extension
- @e4 span green 5.5..21.5 Put $9,000 in an IRA
text @e5 It has to come __@e5b from her own savings__
--- @nc
# Nobody sends a check, but __@ti4=yellow it is income__
table If Mona does nothing |
- @t1 Income | ((@t1b=black $9,000))
- @t2 10% more, at 49 | ((@t2b=black $900))
text @t3 She already had the money: __@t3b* the plan lent it to her__
```

So Mona has the plan pay her IRA. But she'd also [ti1] borrowed from that plan. [l1] A loan from your own {401(k)|four oh one K} [l1b] isn't income, if it follows the rules. [l2] You can borrow half of what's yours in the account, or [l2b] $10,000 if that's more, [l3] but never [l3b] over $50,000. [l4] And you pay it back, a little at a time, [l4b] within 5 years. [lv] Mona still owes [ti2] $9,000. What happens to that? [o1] Say that she'd kept the job, and just stopped paying. [o2] That's [o2b] a deemed distribution, code L. The law acts as if she took the money out. [o3] It's income, and [o3b] she can't roll it over. [o4] But Mona left. [o5] So the plan takes the $9,000 off her account, and that's [o5b] a loan offset, code M. [o6] It's income too, but this one [o6b] she can roll over. [dl] And she gets [ti3] more than 60 days. [e1] She left in [e1b] June, [e2] and her return is due [e2b] on April 15, [e3] or with an extension, [e3b] on October 15. [e4] Until then, she can put $9,000 in an IRA, [e5] but it has to come [e5b] from her own savings. [nc] What if she does nothing? Nobody sends her a check, so it's easy to miss, but [ti4] it's income. [t1] That's [t1b] $9,000, [t2] and the 10% is [t2b] $900. [t3] She's already had the money. It's what [t3b] the plan lent her.

## When some of it was taxed before (mix)

```screen
# Orson has __@ti1 taxed money__ in an IRA
[left 40]
image roth-trad-buckets 1:1 w=500
[right]
table Orson, 63 |
- @b1 He put in, after tax | ((@b1b=black $30,000))
- @b2 This year, he takes out | ((@b2b=black $25,000))
text @b3 The $30,000 is his __@b3b* basis__: // he should not be taxed on it again
--- @mi
# Does his taxed money come out first? __@ti2=yellow No__
[left 38]
image barista 1:1 w=480
[right]
big @i1 It comes out __@i1b* mixed__
list plain
- @i2 It is like milk in coffee
- @i3 You can't pour out __@i3b only the milk__
--- @al
# Count __@ti3 every IRA__ that he has
table Orson's IRAs |
- @w1 One at Kodiak Bank, on December 31 | $35,000
- @w2 Another one, on December 31 | 90,000
- @w3 What he took out this year | 25,000
- (total) @w4 All of it | ((@w4b=black $150,000))
text @w5 SEP and SIMPLE IRAs count, too. __@w5b=yellow* Roth IRAs do not__
--- @sh
# So __@ti4 20%__ of it is tax free
eq @h1 $30,000 ÷ $150,000 | @h1+1.2 = ((@h1b 20%))
stack max=25000 He took out $25,000
- @h2 gray 5000 __@h2b=black $5,000__ ;; Tax free
- @h3 green 20000 __@h3b $20,000__ ;; Income
text @h4 He has __@h4b $25,000 of basis left__, and tracks it on __@h4c* Form 8606__
```

Now an IRA with [ti1] some taxed money in it. Orson's 63. [b1] Over the years, he put [b1b] $30,000 into a traditional IRA, and didn't deduct it, so he'd already paid tax on it. [b2] This year, he takes out [b2b] $25,000. [b3] That $30,000 is his [b3b] basis, and he shouldn't be taxed on it twice. [mi] So does that money come out first? [ti2] No. [i1] It comes out [i1b] mixed. [i2] It's like milk in coffee. Once it's in there, [i3] you can't pour out [i3b] only the milk. [al] And the whole cup is [ti3] every IRA that he has, not only this one. [w1] On December 31, there's $35,000 in it. [w2] He has another one, with $90,000. [w3] Add back the $25,000 that he took out, because it was in the cup, too. [w4] That's [w4b] $150,000. [w5] {SEP|Sep} and {SIMPLE|simple} {IRAs|I R A's}, the ones for small businesses, count as well, but [w5b] a Roth doesn't. [sh] Now the share. [h1] $30,000 divided by $150,000 [h1b] is 20%. [h2] So [h2b] $5,000 of what he took out [ti4] is tax free, [h3] and [h3b] $20,000 is income. [h4] That leaves [h4b] $25,000 of basis for other years, and he tracks it on [h4c] Form 8606.

## A Roth is different (roth)

```screen
# In a Roth IRA, your own money __@ti1 comes out first__
table Mona's Roth IRA, at 49 |
- @u1 What she put in, after tax | ((@u1b=black $18,000))
- @u2 What it has earned | 7,000
stack max=21000 She takes out $21,000
- @u4 gray 18000 __@u4b=black $18,000__ ;; Her own money: tax free
- @u5 green 3000 __@u5b $3,000__ ;; Income, and $300 more
--- @cv
# What if Orson moves his $25,000 __@ti2 to a Roth__?
[left 38]
image safe 1:1 w=460
[right]
big @v1 It is __@v1b* a Roth conversion__
list plain
- @v2 The same split: __@v2b $20,000 is income__
- @v3 __@v3b* No 10%__, at any age
- @v4 __@v4b=yellow* He can't undo it__
--- @bk
# Nils tries __@ti3 a "backdoor" Roth__
text @x2 __@x2b $7,500__, after tax, into a traditional IRA, and then __@x3b into a Roth__
stack @z1 max=7500 If it is his only IRA
- @z1 gray 7500 __@z1b=black $7,500__ ;; Tax free
stack @z2 max=7500 If he has $67,500 in another IRA
- @z3 gray 750 __@z3b=black 10%__ ;; Tax free
- @z2b green 6750 __@z2b* $6,750__ ;; Income
```

A Roth IRA isn't mixed like that. [ti1] Your own money comes out first. [u1] Mona put [u1b] $18,000 into one, after tax, [u2] and it's earned $7,000. At 49, she's too young to take it all out tax free. [u4] But if she takes $21,000, the first [u4b] $18,000 is her own money, so it's tax free. [u5] Only the last [u5b] $3,000 is income, with $300 more. [cv] What if Orson doesn't spend his $25,000, but moves it [ti2] into a Roth? [v1] That's [v1b] a Roth conversion. [v2] It's split the same way, so [v2b] $20,000 is income. [v3] There's [v3b] no 10% on it, whatever his age. [v4] And it's final: [v4b] he can't undo it. [bk] Nils earns too much to pay into a Roth, so he tries [ti3] a backdoor Roth. [x2] He puts [x2b] $7,500 in a traditional IRA, with no deduction, and then [x3b] converts it. [z1] If that's his only IRA, [z1b] nothing is income. [z2] But say that he has $67,500 in another one. Then it's all mixed, and [z3] only [z3b] 10% is tax free. So [z2b] $6,750 is income.

## Who pays 10% more (early)

```screen
# Before 59½, it matters __@ti1 which account pays__
table What stops the 10% | An IRA | A plan at work
- @x1 Disability, or equal payments for life | __@x1b Yes__ | __@x1c Yes__
- @x5 Medical bills over __@x5b 7.5%__ of adjusted gross income | __@x5b Yes__ | __@x5b Yes__
- @x2 Leaving that job at 55 or later | __@x2b=yellow No__ | __@x2c* Yes__
- @x3 A court order in a divorce | __@x3b=yellow No__ | __@x3c* Yes__
- @x4 College, a first home up to $10,000, // or health insurance while out of work | __@x4b* Yes__ | __@x4c=yellow No__
--- @my
# Tilly, 56, leaves her job, and takes money out __@ti2 three times__
table What she takes | Income | 10% more
- @y1 From its 401(k) | $26,000 | __@y1b* $0__
- @y2 From her IRA, for college | 8,000 | __@y2b* 0__
- @y3 From her IRA, for a car | 15,000 | ((@y3b=black 1,500))
- (total) @y4 In all | ((@y4b=black $49,000)) | $1,500
--- @fl
# What if she __@ti3 rolls over the 401(k)__ first?
buckets h=200
- @g1 ![office] $26,000 from the 401(k)
  - @g2 10% more: __@g2b* $0__
- @g3 ![piggybank] The same $26,000, // moved to her IRA, and then taken out
  - @g4 10% more: __@g4b=yellow* $2,600__
```

Now the 10%. Before 59 and a half, a good reason can stop it, but it matters [ti1] which account pays. [x1] Some reasons work [x1b] for [x1c] both, like a disability, or equal payments for life, [x5] or medical bills over [x5b] 7.5% of adjusted gross income. [x2] If you leave the job in or after the year you turn 55, [x2c] that's only for that job's plan, [x2b] and not for an IRA. [x3] A court order in a divorce [x3b] works [x3c] the same way. [x4] And college, a first home, or health insurance while you're out of work [x4b] is only for an IRA, [x4c] not a plan. [my] Tilly's 56, and she's just left her job. She takes money out [ti2] three times. [y1] From that job's {401(k)|four oh one K}, she takes $26,000. [y1b] There's no 10%, because of her age when she left. [y2] From her IRA, she takes $8,000 for college, [y2b] and that's fine, too. [y3] And she takes $15,000 from her IRA to buy a car. That isn't on any list, so it's [y3b] $1,500 more. [y4] But all [y4b] $49,000 is income. A good reason only stops the 10%. [fl] Now a trap. What if Tilly [ti3] rolls over her {401(k)|four oh one K} first? [g1] From the plan, the 10% [g2] was [g2b] zero. [g3] But once the money's in her IRA, her last job doesn't help. [g4] The same $26,000 costs her [g4b] $2,600 more.

## Straight to charity (give)

```screen
# From 73, Wilma __@ti1 has to take money out__ of her IRA
[left 40]
image retired 1:1 w=500 | @wi Wilma
[right]
table Wilma, 76, this year |
- @a1 She has to take out | ((@a1b=black $22,000))
- @a2 She wants to give away | ((@a2b=black $8,000))
text @a3 What she has to take out is // __@a3b* a required minimum distribution__
--- @wy
# She can give it __@ti2 two ways__
buckets h=200
- @g1 ![donated-food] Her IRA pays the food bank
  - @g2 __@g2c $8,000 still counts__ toward the $22,000
  - @g2b Her income: __@g2b+0.3* $14,000__
  - @g3 __@g3b No deduction__ for the gift
- @g4 ![check] She takes it all, and writes a check
  - @g5 Her income: __@g5b=yellow* $22,000__
  - @g6 Then a deduction, __@g6b with limits__
--- @te
# It is a __@ti3* qualified charitable distribution__ (QCD)
[left 38]
image food-volunteers 1:1 w=480
[right]
list ticks
- @t1 She is __@t1b 70½ or older__
- @t2 It comes __@t2b from an IRA__, not a 401(k)
- @t3 It goes __@t3b* straight to the charity__
- @t4 It is __@t4b a public charity__, not a donor-advised fund
- @t5 For 2026, up to __@t5b $111,000__
--- @ln
# On her return, __@ti4 both numbers show__
doc Form 1040 ;; Wilma, 2026
- @n1 Line 4a: IRA distributions | __@n1b $22,000__
- @n2 Line 4b: Taxable amount | ((@n2b 14,000))
- @n3 Line 4c: A box for the gift | __@n3b Checked__
text @n4 With less income, __@n4b less of her Social Security__ may be taxed
```

Last, [wi] Wilma. She's 76. From age 73, you [ti1] have to take money out of an IRA every year. [a1] This year, for her, it's at least [a1b] $22,000, [a3] and that's called [a3b] a required minimum distribution. [a2] She'd like to give [a2b] $8,000 of it to a food bank. [wy] She can do that [ti2] two ways. [g1] Her IRA can pay the food bank. [g2] [g2c] The $8,000 still counts toward what she has to take out, but her income is only [g2b] $14,000. [g3] She gets [g3b] no deduction, because she was never taxed on the gift. [g4] Or she can take it all out, and write a check. [g5] Then [g5b] all $22,000 is income. [g6] She may get a deduction for the gift, but it comes [g6b] with limits. [te] The first way is called [ti3] a qualified charitable distribution, or {QCD|Q C D}. [t1] She has to be [t1b] 70 and a half or older. [t2] It has to come [t2b] from an IRA, and not from a {401(k)|four oh one K}. [t3] It has to go [t3b] straight to the charity, without passing through her hands. [t4] It has to be [t4b] a public charity, and not a donor-advised fund. [t5] And for 2026, the most is [t5b] $111,000. [ln] On her return, [ti4] both numbers show. [n1] All [n1b] $22,000 is on line {4a|4 A}, [n2] and [n2b] $14,000 is taxable, on line {4b|4 B}. [n3] Then she [n3b] checks a box for the gift. [n4] And with less income, [n4b] less of her Social Security may be taxed.

## Six things to keep (recap)

```screen
# Before you tax what came out
recap
- @r1 :arrow-right-left: A rollover | Straight across, or __@k1* in 60 days__
- @r2 :hand-coins: A plan loan | Income, __@k2* if it is not paid back__
- @r3 :coffee: Basis in an IRA | Mixed through __@k3* every IRA__
- @r4 :lock-open: A Roth IRA | Her own money __@k4* comes out first__
- @r5 :briefcase: 10% more | __@k5=yellow* Which account__ paid?
- @r6 :heart-handshake: To charity | From the IRA, __@k6* never taxed__
```

Before you tax what came out, ask where it went, and where it came from. [r1] A rollover goes straight across, or it has to get there [k1] in 60 days, with what was held back. [r2] A plan loan is income [k2] if it isn't paid back. [r3] Basis in an IRA is mixed through [k3] every IRA. [r4] In a Roth, your own money [k4] comes out first. [r5] For the 10%, ask [k5] which account paid. [r6] And a gift straight from an IRA [k6] is never taxed.

## Where to go next (outro)

[links] So box 1 is only the start. Find the part that was taxed before, and the part that moved. [next] In the next video, we'll look at the income that doesn't come from a job or an account: rent, prizes, and a lucky night at the casino. [date] Put the kettle on first.
