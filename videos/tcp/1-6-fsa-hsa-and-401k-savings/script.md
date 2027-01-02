---
number: 1.6
title: What an FSA, an HSA, // and a 401(k) really save
subtitle: One tax, or two?
bear: piggy
voice: Reece
spoken: shine
---

## Due by Friday (hook)

```screen
# Lena has __@ti1 $2,000__ to put away
[left 40]
image parent-child 1:1 w=440
[right]
table Lena at Polar Inc. |
- @j1 Her pay | __@j1b $125,000__
- @j2 Her daughter | __@j2b In day care__
- @j3 She can spare | __@j3b $2,000__
--- @frm
# Where should she put it?
[left 34]
image old-folder 1:1 w=400
[right]
table Lena's benefits form |
- @k 401(k) | __@k1 Retirement__
- @f Health FSA | __@f1 Flexible spending account__
- @h HSA | __@h1 Health savings account__
text @pre All three are __@pre1 "pretax"__
--- @diff
# Pretax can mean __@d1 one tax__, or __@d2* two__
[left 40]
image pay-stubs 1:1 w=430
[right]
list
- (v@d1) @d1 Income tax
- (v@d2) @d2 Payroll tax
```

Some accounts save you one tax, and some save you two. That's what Lena has to know by tomorrow, when her benefits form is due. [j1] She works at Polar Inc., and she makes [j1b] $125,000. [j2] She's a single parent, with a little girl [j2b] in day care. [j3] And she can spare [ti1] [j3b] $2,000 of next year's pay. [frm] The form gives her three places to put it. [k] There's a 401(k), [k1] for retirement. [f] There's a health {FSA|F S A}, [f1] a flexible spending account, for medical bills. [h] And there's an HSA, [h1] a health savings account. That's for medical bills, too. [pre] The form says that all three are [pre1] pretax. So it doesn't matter which one she picks, right? [diff] It does. Pretax can mean [d1] one tax, income tax. Or it can mean [d2] two, with payroll tax on top. [title] In this video, we'll see [two] what each one saves her, and [high] what changes at higher pay. We'll learn [lose] how she could lose the money, and [keep] how she could keep it for good. We'll help somebody [late] who joins late. Then we'll look at [care] her day care bill, and [wages] what all this does to her W-2.

## One tax or two (two)

```screen
# __@ti1 Two taxes__ come out of her pay
[left 40]
image pay-stubs 1:1 w=430
[right]
table On $2,000 of Lena's pay | Rate | Tax
- @x1 Income tax | __@x1b 22%__ | __@x1c $440__
- @x2 Payroll tax | __@x2b 7.65%__ | __@x2c 153__
- (total) @x3 Both | | ((@x3b $593))
--- @sv
# The same $2,000 saves __@ti2 $440__, or __@ti3* $593__
columns h=440 $ stacked
- (legend) green Income tax, 22%
- (legend) gray Payroll tax, 7.65%
- @k1 401(k) | 440
- @f1 Health FSA | 440 | 153
- @h1 HSA from pay | 440 | 153
- @c1 HSA by check | ((@bk=black 440))
--- @caf
# A __@cf1* cafeteria plan__ skips both taxes
[left 38]
image check 1:1 w=430
[right]
table How the money goes in | Tax she saves
- @y1 From her pay, through the plan | __@y1b* Both__
- @y2 By her own check to an HSA | __@y2b=yellow Income tax only__
```

[ti1] Two taxes come out of Lena's pay. [x1] There's income tax, and she's in the [x1b] 22% bracket. On $2,000, that's [x1c] $440. [x2] And there's payroll tax, for Social Security and Medicare. That's [x2b] 7.65%, [x2c] or $153. [x3] So both of them take [x3b] $593. [sv] Now look at which ones she can skip. [k1] Put $2,000 in the 401(k), and she skips the income tax. That's [ti2] $440. But the payroll tax still comes out, just as if she'd been paid in cash. [f1] The health {FSA|F S A} skips both, so she saves [ti3] $593. [h1] An HSA does the same thing, if the money comes out of her pay. [c1] But say that she writes a check to the HSA herself. Then she's back to [bk] $440. [caf] Why is that? [y1] The money from her pay goes through what's called [cf1] a cafeteria plan, and that's what [y1b] skips both taxes. [y2] When she writes a check, the payroll tax has already been taken. She can deduct the money on her tax return, [y2b] but that only saves the income tax. It's the same account, with a different way in.

## Higher pay (high)

```screen
# Social Security tax __@ti1=yellow stops at $184,500__
chart h=440 x=0..300 y=0..8:4 xt="0 No pay, 125 Lena, 195 The cutoffs, 300 Marcus" right=150
- @l1 line green 0,7.65 184.5,7.65 184.5,1.45
- @l2 line gray 184.5,1.45 200,1.45 200,2.35 300,2.35
- (hl@l1b) @l1 dot 125,7.65 at=106,6.1 ;; 7.65%
- (hl@b1) @b dot 300,2.35 at=265,1.1 ;; 2.35%
text @n Over that, a dollar only skips __@n1 Medicare tax, 1.45%__
text @n2 Over $200,000, if single, add __@n3 0.9%__
--- @mar
# So Marcus saves __@ma1 less payroll tax__
[left 36]
image boss 1:1 w=420
[right]
table On $2,000 | Lena | Marcus
- @m1 Their pay | $125,000 | __@m1b $300,000__
- @m2 Payroll tax rate | __@m2a 7.65%__ | __@m2b 2.35%__
- (total) @m3 Payroll tax saved | __@m3a $153__ | __@m3b=yellow $47__
text @hb Income tax: his rate is __@hb1 35%__, not 22%
text @lk Look at __@lk1* the salary__ before you use 7.65%
```

Does everyone save that much? [l1] Lena earns $125,000, so she saves [l1b] the whole 7.65%. But Social Security tax stops at the wage base. For 2026, that's [ti1] $184,500. [l2] Somebody whose pay is still above that, after the money comes out, has already paid the maximum. [n] So there's no Social Security tax to save. They only save [n1] the Medicare tax, 1.45%. [n2] And over $200,000, a single person pays [n3] an extra 0.9%, so that part gets saved, too. [b] That makes [b1] 2.35%. [mar] Lena's boss, Marcus, is single, [m1] and he makes [m1b] $300,000. [m2] So her rate is [m2a] 7.65%, and his is [m2b] 2.35%. [m3] On $2,000, she saves [m3a] $153 of payroll tax, and [ma1] he only saves [m3b] $47. [hb] He does save more income tax, because he's in [hb1] the 35% bracket. [lk] So look at [lk1] the salary before you use the 7.65%.

## Use it or lose it (lose)

```screen
# The health FSA: __@ti1=yellow use it or lose it__
[left 36]
image use-it-or-lose-it 1:1 w=420
[right]
list
- (v@q1) @q1 She picks the amount __@q1b before the year starts__
- (v@q2) @q2 Up to __@q2b $3,400__ for 2026
- (v@q3) @q3 __@q3c All $2,000__ is ready __@q3b* on January 1__
- (x@q4) @q4 What is left on December 31 __@q4b=yellow is lost__
--- @soft
# Some plans give her __@so1 a little more time__
[left 36]
image wait-for-next-year 1:1 w=420
[right]
table The plan may offer one | She gets
- @g1 A grace period | __@g1b Up to March 15__
- @g2 A carryover | __@g2b Up to $680__
--- @sp
# Losing a little __@sp1 can still pay__
[left 36]
image pretax-pharmacy 1:1 w=420
[right]
table If she spends only $1,500 | 2026
- @s1 Tax saved on $2,000 | __@s1b $593__
- @s2 Money lost | __@s2b=yellow (500)__
- (total) @s3 Still ahead by | ((@s3b $93))
text @be Below about __@be1=yellow $1,400__, she would lose more than she saved
```

So why not always take the $593? With a health {FSA|F S A}, [q1] she picks an amount [q1b] before the year starts. [q2] For 2026, it can be up to [q2b] $3,400. [q3] And all of it is ready [q3b] on January 1. If her daughter breaks an arm that week, she can use [q3c] the whole $2,000, before she's paid it in. [q4] But whatever she hasn't spent by the end of the year, [q4b] she loses. That's why people say [ti1] use it or lose it. [soft] Some plans are [so1] a little kinder. [g1] They may give her a grace period, [g1b] up to two and a half months, so until March 15. [g2] Or they may let her carry over some of it, [g2b] up to $680. It's one or the other, and the plan has to offer it. [sp] Now, losing some isn't always a disaster. [s1] Say that she saved [s1b] $593 of tax, but she only spent $1,500. [s2] She loses [s2b] $500, [s3] and [sp1] she's still [s3b] $93 ahead. [be] If she'd spent less than [be1] about $1,400, she'd have been better off taking the pay.

## The HSA (keep)

```screen
# The HSA is __@ti1* hers to keep__
[left 30]
image piggybank 1:1 w=380
[right]
table | Health FSA | HSA
- @u Unspent money | __@u1=yellow Lost__ | __@u2* Rolls over__
- @i Invest it? | __@i1 No__ | __@i2* Yes__
- @d All of it on day one? | __@d1* Yes__ | __@d2=yellow No__
--- @who
# But not everyone __@wh1=yellow can have one__
[left 34]
image doctor 1:1 w=400
[right]
list
- (v@p1) @p1 She needs __@p1b a high-deductible health plan__
- (x@p2) @p2 She can't be __@p2b on Medicare__, or a dependent
- (x@p3) @p3 She can't have __@p3b a regular health FSA__, too
- (v@p4) @p4 One for __@p4b teeth and eyes only__ is fine
--- @how
# How much can go in, and __@ho1 how it comes out__
[left 32]
image hospital 1:1 w=390
[right]
table Her HSA for 2026 |
- @r1 Just for herself | __@r1b $4,400__
- @r2 With her daughter on the plan | __@r2b $8,750__
- @r3 From age 55 | __@r3b $1,000 more__
- @r4 Spent on medical bills | __@r4b* No tax__
- @r5 Spent on a vacation, before 65 | __@r5b=yellow Income tax + 20%__
```

The HSA is the other way around. [u] [u1] With this one, nothing's ever lost. [u2] It rolls over every year, and [ti1] it goes with her if she changes jobs. [i] [i1] [i2] She can even invest it, and the growth isn't taxed. [d] But on day one, the {FSA|F S A} is better. [d1] There, the whole amount is ready. From an HSA, [d2] she can only spend what's already in it. So January is a bad time to break an arm. [who] And [wh1] not everyone can have one. [p1] She needs [p1b] a health plan with a high deductible, so she pays more herself before the insurance starts. [p2] She can't be [p2b] on Medicare, and nobody else can claim her as a dependent. [p3] And here's the trap. She can't put money in an HSA if she also has [p3b] a regular health {FSA|F S A}. [p4] It has to be a limited one, [p4b] for teeth and eyes. [how] How much can she put in? [r1] For 2026, it's [r1b] $4,400 if the plan covers only her. [r2] With her daughter on it, it's [r2b] $8,750. [r3] From the year she turns 55, she can add [r3b] $1,000. [r4] And when it [ho1] comes out for medical bills, there's [r4b] no tax. A 401(k) can't match that, because she'd pay income tax on the way out. [r5] Just don't spend it on a vacation. Before 65, that's [r5b] income tax, plus another 20%.

## Joining late (late)

```screen
# Marcus joins __@ti1 on October 1__
[left 34]
image boss 1:1 w=400
[right]
table Marcus, __@ag age 40__, on a plan for one | For 2026
- @a1 By the month: 3/12 × $4,400 | __@a1b $1,100__
- @a2 If he is covered on December 1 | ((@a2b $4,400))
text @a3 This is called __@a3b* the last-month rule__
--- @tst
# But then he has to __@ts1=yellow stay until the end of 2027__
timeline 9..25 w=420
- @b1 9.6 October 1, 2026 ;; He joins
- @b2 span green 11..24 He has to stay covered
- @b4! 15.5 April 15, 2027 ;; Last day to pay in
- @b3 24 December 31, 2027 ;; The test ends
table If he leaves in 2027 | That year
- @c1 Income: $4,400 - $1,100 | __@c1b $3,300__
- @c2 Extra tax of 10% | __@c2b=yellow $330__
```

What if somebody starts in the middle of the year? Say that Marcus moves to a high-deductible plan [ti1] on October 1, 2026. The plan covers only him, and [ag] he's 40. [a1] Normally, he counts the months. He has three out of 12, so he can put in [a1b] $1,100. [a2] But if he's still covered on December 1, he can put in [a2b] the full $4,400, as if he'd been there all year. [a3] That's called [a3b] the last-month rule. [tst] And it has a price. [b1] He joined in October, [b2] and he has to stay covered [ts1] [b3] through the end of 2027. What if he switches to another kind of plan before that? [c1] Then the extra [c1b] $3,300 goes into his income for 2027. [c2] And he pays 10% on top of that, [c2b] $330. He doesn't have to hurry with the money, though. He has until [b4] April 15, 2027 to put it in.

## Day care (care)

```screen
# The biggest line: __@ti1 a dependent care FSA__
[left 34]
image childcare 1:1 w=400
[right]
table Lena puts in __@f0 $7,500__ | She saves
- @f1 Income tax, 22% | __@f1b $1,650__
- @f2 Payroll tax, 7.65% | __@f2b 574__
- (total) @f3 Both | ((@f3b $2,224))
text @f4 She can only use __@f4b=yellow what she has paid in so far__
--- @cr
# Or she could take __@cr1 the credit__
[left 34]
image tax-return 1:1 w=400
[right]
table The child care credit, with one child |
- @c1 Costs that it can count | __@c1b $3,000__
- @c2 Her rate | __@c2b 20%__
- (total) @c3 The credit | ((@c3b=black $600))
--- @cap
# The account __@cap1=yellow uses up the credit__
table Costs that the credit can count | One child | Two or more
- @z1 The limit | $3,000 | __@z1b $6,000__
- @z2 Taken by the $7,500 account | __@z2b (3,000)__ | (6,000)
- (total) @z3 Left for the credit | ((@z3b=yellow $0)) | $0
text @wi The account still wins: __@wi1* $2,224__, not $600
text @lo At low incomes, the credit's rate goes __@lo1 up to 50%__
```

There's one more line on her form, and it's the biggest. It's called [ti1] a dependent care {FSA|F S A}, and it pays for day care. For 2026, she can put in up to [f0] $7,500, and she spends more than that. It skips both taxes, too. [f1] That's [f1b] $1,650 of income tax, [f2] and [f2b] $574 of payroll tax. [f3] So she saves [f3b] $2,224. [f4] This one usually isn't all ready in January. She can only use [f4b] what she's paid in so far. [cr] But there's also [cr1] a tax credit for child care. [c1] With one child, it only counts the first [c1b] $3,000 of costs. [c2] At Lena's income, she gets [c2b] 20% of that, [c3] so it's [c3b] $600. Could she take both? [cap] Not here. [z1] The limit is $3,000, or [z1b] $6,000 with two or more children. [z2] And every dollar that goes through the account [z2b] comes off that limit. She put in $7,500, [z3] so [cap1] there's [z3b] nothing left for the credit. [wi] The account still wins, [wi1] by a lot. [lo] At low incomes, it can go the other way, because the credit's rate goes [lo1] as high as 50%.

## Two wage numbers (wages)

```screen
# Her W-2 will show __@ti1 two different wages__
table Lena in 2026 | For income tax | For Medicare
- @s Salary | $125,000 | $125,000
- @h HSA from her pay | @ha __@ha1 (4,000)__ | @hb __@hb1 (4,000)__
- @d Dependent care FSA | @da __@da1 (7,500)__ | @db __@db1 (7,500)__
- @k 401(k) | @ka __@ka1 (10,000)__ | @kb __@kb1=yellow* 0__
- (total) @w Wages | @wa ((@wa1 $103,500)) | @wb ((@wb1=black $113,500))
```

Now say that Lena can put in more than $2,000, and she picks the HSA. What will her W-2 say? [s] She starts with $125,000 of salary. [h] She puts $4,000 in the HSA, [ha] and it comes off [ha1] for income tax, [hb] and [hb1] for Medicare. [d] The $7,500 for day care [da] [da1] does [db] [db1] the same. [k] Then there's $10,000 for the 401(k). [ka] It comes off [ka1] for income tax. [kb] But it [kb1] doesn't come off for Medicare. [w] So her W-2 has [ti1] two numbers. [wa] Her wages for income tax are [wa1] $103,500. [wb] Her Medicare wages are [wb1] $113,500. The whole gap is the 401(k).

## The whole thing (recap)

```screen
# __@rt Which taxes__ does each one skip?
recap
- @r1 401(k) from her pay | @r1b __@r1c* Income tax__ only
- @r2 HSA by her own check | @r2b __@r2c* Income tax__ only
- @r3 HSA from her pay | @r3b __@r3c* Both__
- @r4 Health FSA | @r4b Both, but __@r4c=yellow* use it or lose it__
- @r5 Dependent care FSA | @r5b Both, but it __@r5c=yellow* uses up the credit__
```

So here's how to keep them straight. Ask [rt] which taxes each one skips. [r1] The 401(k) [r1b] skips [r1c] income tax, and that's all. [r2] An HSA that she pays into herself [r2b] [r2c] is the same. [r3] But run it through her pay, [r3b] and it skips [r3c] both. [r4] So does a health {FSA|F S A}, [r4b] [r4c] as long as she spends it. [r5] And so does the one for day care, [r5b] but it [r5c] uses up the credit. When you see the words cafeteria plan, think both taxes.

## Where to go next (outro)

[links] So the form said pretax three times, and it meant two different things. [next] In the next video, we'll start on year-end planning, with four deductions that only last through 2028. They're for tips, overtime, seniors, and car loans. [date] Sleep on this one first, if it's late.
