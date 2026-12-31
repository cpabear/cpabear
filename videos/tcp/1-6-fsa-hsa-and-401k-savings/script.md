---
number: 1.6
title: What an FSA, an HSA, // and a 401(k) really save
subtitle: One tax, or two?
bear: piggy
---

## Due by Friday (hook)

```screen
# Where should Lena put $2,000?
[left 44]
image two-forms 1:1 w=430
[right]
table Her choices | From her pay
- @k 401(k) | $2,000?
- @f Health FSA | $2,000?
- @h HSA | $2,000?
```

It's Thursday night, and Lena's benefits form is due tomorrow. She works at Polar Inc., she's a single parent with a little girl in day care, and she can spare $2,000 of next year's pay. The form gives her three places to put it. [k] There's a 401(k), for retirement. [f] There's a health {FSA|F S A}, a flexible spending account. [h] And there's an HSA, a health savings account. The form says that all three are pretax. So it doesn't matter which one she picks, right? [title] It does. Pretax can mean one tax, or it can mean two. In this video, we'll see what each one saves her, and what can go wrong with it.

## One tax or two (two)

```screen
# The same $2,000 saves $440 or $593
columns h=440 $ stacked
- (legend) green Income tax, 22%
- (legend) gray Payroll tax, 7.65%
- @k1 401(k) | 440
- @f1 Health FSA | 440 | 153
- @h1 HSA from pay | 440 | 153
- @c1 HSA by check | 440
```

Two taxes come out of Lena's pay. There's income tax, and she's in the 22% bracket. And there's payroll tax, for Social Security and Medicare. That's 7.65%. [k1] Put $2,000 in the 401(k), and she skips the income tax. That's $440. But the payroll tax still comes out, just as if she'd been paid in cash. [f1] Now the health {FSA|F S A}. It goes through what's called a cafeteria plan, and that money skips both. So she saves the $440, plus $153 of payroll tax. That's $593. [h1] An HSA does the same thing, if the money comes out of her pay. [c1] But say that she writes a check to the HSA herself. She can deduct it on her tax return, so she still gets the $440. The payroll tax was already paid, though, and she doesn't get it back. It's the same account, with a different way in.

## Higher pay (high)

```screen
# The payroll part shrinks at higher pay
chart h=440 x=0..300 y=0..8:4 xt="0 No pay, 125 Lena, 195 The cutoffs, 300 Marcus" right=150
- @l1 line green 0,7.65 184.5,7.65 184.5,1.45
- @l2 line gray 184.5,1.45 200,1.45 200,2.35 300,2.35
- @l1 dot 125,7.65 at=106,6.1 ;; 7.65% saves $153
- @b dot 300,2.35 at=250,1.1 ;; 2.35% saves $47
note @n Social Security tax stops at $184,500 for 2026 ;; @n2 An extra 0.9% starts at $200,000, if single
```

Does everyone save that much? [l1] Lena earns $125,000, so she saves the whole 7.65%. But Social Security tax stops at the wage base. [n] For 2026, that's $184,500. [l2] Somebody whose pay is still above that, after the money comes out, has already hit the maximum. So there's no Social Security tax to save. They only save the Medicare tax, 1.45%. [n2] And over $200,000, a single person pays an extra 0.9%, so that part gets saved, too. [b] Lena's boss, Marcus, is single, and makes $300,000. His $2,000 saves only $47 of payroll tax, against her $153. He does save more income tax, because he's in a higher bracket. So in a question, look at the salary before you use the 7.65%.

## Use it or lose it (lose)

```screen
# What Lena doesn't spend, she loses
timeline 0..16
- @a 0.6 January 1 ;; All $2,000 is ready
- @e 12 w=320 December 31 ;; The rest is lost
- @g 14.5 ^ March 15 ;; With a grace period
- @y span green 0.6..12 She can spend it
note @lim She picks the amount before the year starts ;; @lim2 Up to $3,400 for 2026
--- @sp
# Losing a little can still pay
[left 68]
table If she spends only $1,500 | 2026
- @s1 Tax saved on $2,000 | $593
- @s2 Money lost | (500)
- (total) @s3 Still ahead by | $93
[right]
image option-shares 1:1 w=360
```

So why not always take the $593? Look at what happens to the money. [y] With a health {FSA|F S A}, [lim] she picks an amount before the year starts. [lim2] For 2026, it can be up to $3,400. [a] And on January 1, all of it is ready. If her daughter breaks an arm that week, she can use the whole $2,000, before she's paid it in. [e] But whatever she hasn't spent by the end of the year, she loses. [g] Some plans give her a grace period, up to two and a half months. Others let her carry over a little, up to $680. The plan has to offer it, though. [sp] Now, losing some isn't always a disaster. [s1] Say that she saved $593 of tax, but she only spent $1,500. [s2] She loses $500, [s3] and she's still $93 ahead. If she'd spent less than about $1,400, she'd have been better off taking the pay.

## The HSA (keep)

```screen
# The HSA is hers to keep
[left 70]
table | Health FSA | HSA
- @p Needs a high-deductible plan? | @p1 No | @p2 Yes
- @d Whole amount on day one? | @d1 Yes | @d2 No
- @u Unspent money | @u1 Lost | ==@u2 Rolls over==
- @i Can it be invested? | @i1 No | @i2 Yes
text @both She can't have both, unless the FSA is ==@both+3 only for dental and vision==
[right]
image roth-trad-buckets 1:1 w=340
```

The HSA is the other way around. REG covered who can have one, how much can go in, and the last-month rule, so let's just compare. [p] [p1] [p2] It needs a high-deductible health plan. [d] [d1] [d2] And she can only spend what's already in there, so January is a bad time to break an arm. [u] [u1] But nothing's ever lost. [u2] It rolls over every year, and it goes with her if she changes jobs. [i] [i1] [i2] She can even invest it. The growth isn't taxed, and it comes out tax-free for medical bills. A 401(k) can't match that, because she'll pay income tax when she takes the money out. So for medical costs, the HSA is the best of the three. Just don't spend it on a vacation. Before 65, that's income tax, plus another 20%. [both] And here's the trap. She can't put money in an HSA if she also has a regular health {FSA|F S A}. It has to be the limited kind, for teeth and eyes.

## Day care (care)

```screen
# For Lena, the account beats the credit
[left 66]
stack @f max=2224 Dependent care FSA: $7,500 saves $2,224
- @f1 green 1650 $1,650 ;; Income tax
- @f2 gray 574 $574 ;; Payroll tax
stack @c max=2224 Dependent care credit: $3,000 at 20% saves $600
- @c1 green 600 $600 ;; Income tax
[right]
image foreign-tax-baskets 1:1 w=370
--- @cap
# The account uses up the credit
[left 68]
table With one child | 2026
- Costs that the credit can count | $3,000
- @cap2 Taken by her $7,500 account | (3,000)
- (total) @left Left for the credit | $0
[right]
image globe 1:1 w=360
```

There's one more line on her form, and it's the biggest. It's called a dependent care {FSA|F S A}, and it pays for day care. For 2026, she can put in up to $7,500, and she spends more than that. [f] It skips both taxes, too. [f1] That's $1,650 of income tax, [f2] and $574 of payroll tax. [c] But there's also a tax credit for child care. With one child, it only counts the first $3,000 of costs. [c1] At Lena's income, she gets 20% of that, so it's $600. Could she take both? [pause 1] [cap] Not here. [cap2] Every dollar that goes through the account comes off that $3,000. She put in $7,500, [left] so there's nothing left for the credit. The account still wins by a lot. At lower incomes, it can go the other way, because the credit's rate is higher.

## Two wage numbers (wages)

```screen
# Her W-2 will show two different wages
table Lena in 2026 | For income tax | For Medicare
- @s Salary | $125,000 | $125,000
- @h HSA from her pay | @ha (4,000) | @hb (4,000)
- @d Dependent care FSA | @da (7,500) | @db (7,500)
- @k 401(k) | @ka (10,000) | ==@kb 0==
- (total) @w Wages | @wa $103,500 | @wb $113,500
```

Now say that Lena can put in more than $2,000. Her health plan qualifies, so she picks the HSA. [s] She starts with $125,000 of salary. [h] She puts $4,000 in the HSA, [ha] and it comes off for income tax, [hb] and for Medicare. [d] [da] [db] The $7,500 for day care does the same. [k] Then there's $10,000 for the 401(k). [ka] It comes off for income tax. [kb] But it doesn't come off for Medicare. [w] So her W-2 has two numbers. [wa] Her wages for income tax are $103,500. [wb] Her Medicare wages are $113,500. The whole gap is the 401(k). When a question asks for Medicare wages, this is what it's testing.

## The whole thing (recap)

```screen
# Which taxes does each one skip?
[left 66]
recap
- @r1 401(k) from her pay | @r1b Income tax only
- @r2 HSA by her own check | @r2b Income tax only
- @r3 HSA from her pay | @r3b Both
- @r4 Health FSA | @r4b Both, but use it or lose it
- @r5 Dependent care FSA | @r5b Both, but it uses up the credit
[right]
image passport 1:1 w=360
```

So here's how to keep them straight. [r1] The 401(k) [r1b] skips income tax, and that's all. [r2] An HSA that she pays into herself [r2b] is the same. [r3] But run it through her pay, [r3b] and it skips both. [r4] So does a health {FSA|F S A}, [r4b] as long as she spends it. [r5] And so does the one for day care, [r5b] but it uses up the credit. When a question says cafeteria plan, think both taxes.

## One from the book (question)

Try one from the chapter. Sasha puts money in three accounts. There's a health {FSA|F S A} next to an HSA, so it'd have to be the limited kind, but that doesn't change the math. Look carefully at which wages the question asks for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Medicare wages keep the 401(k) in
[left 50]
table Sasha in 2026 | Medicare wages
- @a Salary | $120,000
- @b HSA | (4,000)
- @c Health FSA | (2,000)
- (hl@d) @d 401(k) | 0
- (total) @e Medicare wages | $114,000
[right]
answers
- @x94 $94,000 ;; Takes off the 401(k), too
- @x100 $100,000 ;; Takes off only the 401(k)
- @ok $114,000
- @x120 $120,000 ;; Takes off nothing
```

[a] Start with the $120,000 salary. The question asks for Medicare wages, so take off only what skips payroll tax. [b] That's the $4,000 for the HSA, [c] and the $2,000 for the {FSA|F S A}. Both went through the cafeteria plan. [d] The 401(k) stays in. [e] [ok] So it's $114,000. Now the others. [x94] $94,000 takes off all three. That's a real number, but it's Sasha's wages for income tax. [x100] $100,000 has it backward. It takes off the 401(k), and leaves the other two in. [x120] And $120,000 would be right if none of these plans saved any payroll tax at all.

## Where to go next (outro)

So the form said pretax three times, and it meant two different things. [links] The full chapter is free on cpabear.com, along with practice questions, and more on what each account allows. [next] In the next video, we'll start on year-end planning, with four deductions that only last through 2028. They're for tips, overtime, seniors, and car loans. [date] See you there.
