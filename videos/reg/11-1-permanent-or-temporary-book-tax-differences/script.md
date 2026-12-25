---
number: 11.1
title: Permanent // or temporary
subtitle: Some gaps between the books and the return close, and some never do
bear: journal
---

## A gap in two parts (hook)

```screen
[left 44]
image workshop 4:3 ;; A bear in a workshop, standing proudly beside a shiny new machine, with a framed bond certificate on the wall behind
[right]
# Grizzly paid no tax on $50,000
table Income before federal tax | 2026
- @a On the books | $300,000
- @b On the return | 250,000
- (total) @c The gap | $50,000
text @ask How much of it does Grizzly ==@ask+0.9 keep==?
```

[a] Before tax, Grizzly Inc. made $300,000 in 2026. That's what its books say. [b] Its tax return says $250,000. So there's [c] $50,000 that it paid no tax on. The owner is thrilled. But most of that is only borrowed. The tax law is going to take it back, a little every year. The rest is Grizzly's to keep, for good. [ask] So how do you tell which part is which? [title] In this video, you'll learn the one question that sorts them, and what the exam does with the answer.

## The machine (machine)

```screen
# The machine: the gap closes
chart h=500 x=0..5 y=0..75000:25000 $ xt="0 Start, 1 2026, 2 2027, 3 2028, 4 2029, 5 2030" right=170
- @ret line gray 0,0 1,50000 5,50000 at=2,62500 ;; Deducted on the return so far
- @bk line green 0,0 5,50000 at=2.7,12500 ;; Deducted on the books so far
- @g1 dot gray 1,50000 at=1.1,40000 ;; $50,000
- @g2 dot green 1,10000 at=1.2,6000 ;; $10,000
- @meet dot dark 5,50000 at=5.08,50000 ;; $50,000
small @ret Each point is a total at the end of the year.
--- @tab
# What the return takes early, it gives back
table Depreciation | 2026 | 2027 | 2028 | 2029 | 2030
- @t1 On the books | $10,000 | $10,000 | $10,000 | $10,000 | $10,000
- @t2 On the return | 50,000 | 0 | 0 | 0 | 0
- (total) @t3 Taxable income is | @t3 $40,000 ;; lower | @t4 $10,000 ;; higher | @t4+0.4 $10,000 ;; higher | @t4+0.8 $10,000 ;; higher | @t4+1.2 $10,000 ;; higher
text @sum Both sides deduct **the same $50,000**, in different years
```

Start with a machine. Grizzly buys it in January, for $50,000. [ret] The return deducts the whole cost in the first year. That's bonus depreciation. [bk] The books spread it over five years, $10,000 at a time. So when 2026 ends, the return is way ahead. [g1] It has deducted $50,000, [g2] and the books only $10,000. That's $40,000, and it's most of our gap. But look at what happens after that. The return has nothing left to deduct, and the books keep going, [meet] until the two lines meet. [tab] Here it is, year by year. [t1] The books take $10,000 every year. [t2] The return takes it all in 2026, and then nothing. [t3] So in 2026, taxable income is $40,000 lower than the books. [t4] Then it's $10,000 higher, four years in a row. Add that up, and you get zero. [sum] That's a temporary difference. Both sides count the same cost, and they only disagree about when.

## The bond (bond)

```screen
# The bond: the gap never closes
chart h=500 x=0..5 y=0..75000:25000 $ xt="0 Start, 1 2026, 2 2027, 3 2028, 4 2029, 5 2030" right=170
- @bk line green 0,0 5,50000 at=0.5,37500 ;; Interest on the books so far
- @ret line dark 0,0 5,0 at=2.4,9500 ;; Interest on the return so far
- @f1 dot green 5,50000 at=5.08,50000 ;; $50,000
- @f2 dot dark 5,0 at=5.08,0 ;; $0
small @bk Each point is a total at the end of the year.
```

Now the other $10,000. Grizzly owns some city bonds, and they pay it $10,000 of interest a year. [bk] On the books, that's income, like any other. [ret] On the return, it's nothing at all, because interest on municipal bonds is tax-exempt. And next year? Still nothing. There's no year when the return catches up, so the lines only get farther apart. [f1] After five years, the books have counted $50,000, [f2] and the return has counted nothing. That's a permanent difference. One side counts it, and the other side never will.

## The question to ask (sort)

```screen
# Two questions sort every difference
flow
- @q1 Will both sides count it, sooner or later? | No > Permanent
- @q2 Do they count it in the same year? | Yes > No difference
- @q3 (end) Temporary
```

So here's the question to ask. [q1] Will both sides count this, the books and the return, sooner or later? If one of them never will, it's permanent. [q2] If they both will, do they do it in the same year? Then there's no difference at all. State income tax is like that. The books deduct it, and so does the return. [q3] And if they count it in different years, it's temporary. Notice what doesn't matter. It doesn't matter how big it is, or how long it takes to come back. Goodwill can take 15 years, and it's still temporary.

## What it does to the tax (tax)

```screen
# One part is a bill that has not come yet
stack @m max=50000 The gap in 2026: $50,000
- @m gray 40000 $40,000 ;; The machine
- @b green 10000 $10,000 ;; The bond
table | The machine | The bond
- @t1 Tax saved in 2026, at 21% | @t1 $8,400 | @u1 $2,100
- @t2 Later | @t2 Grizzly pays it | @u2 It never does
- @t3 On the books | @t3 A deferred tax liability | @u3 A lower effective tax rate
```

Why does it matter? Because of the tax. [m] The machine took $40,000 out of this year's taxable income. [t1] At 21%, that's $8,400 that Grizzly didn't pay. [t2] But it will, as the gap closes. [t3] So the books record a deferred tax liability, which is a bill that hasn't come yet. [b] The bond took out $10,000. [u1] That saves $2,100, [u2] and nobody will ever ask for it back. So there's no deferred tax. [u3] Instead, Grizzly's effective tax rate ends up a little under 21%. That's the pair to remember for the exam. Temporary differences create deferred taxes. Permanent ones only move the rate.

## When the tax comes first (first)

```screen
# Sometimes Grizzly pays the tax early
[left 50]
tacct Warranty liability
- @r right Expense | 30,000
- @l left Paid | 12,000
- @e right (total) Left | 18,000
[right]
table This year | Deducted
- @k1 On the books | $30,000
- @k2 On the return | 12,000
- (total) @k3 Still to come | $18,000
[full]
text @dta So the books record a **deferred tax asset**
```

A temporary difference can also go the other way. Say that Grizzly sold its products with a warranty. [r] It expects $30,000 of repairs on this year's sales, [k1] so the books take the whole expense now. But the return waits until the money is paid. [l] Grizzly paid for $12,000 of repairs, [k2] so that's all it can deduct. [e] The other $18,000 is still sitting in the account. [k3] The return will take it later, so it's temporary. But this year, taxable income is higher than the books. Grizzly pays the tax first, and gets the benefit later. [dta] That's a deferred tax asset. Bad debts work the same way. The books estimate them, and the return waits until an account is written off.

## Sort four more (try)

```screen
# Permanent or temporary?
[left 60]
list numbers
- @a Money spent on lobbying
- @b Lunches with customers
- @c Life insurance collected when an officer dies
- @d Next year's rent, received early
[right]
countdown
```

Here are four more that Grizzly could have. [a] Money that it spent on lobbying. [b] Lunches with its customers. [c] Life insurance that it collected when an officer died. [d] And rent from a tenant, who paid a year early. For each one, ask if both sides will ever count it. [stop] Stop the video here, and work it out. [pause 8]

## Which kind, and which way (ways)

```screen
# Three are permanent, and one is not
table | Kind | On Schedule M-1
- @a Lobbying | Permanent | @wa Add back
- @b Lunches | Permanent, for half | @wb Add back half
- @c Life insurance collected | Permanent | @wc Subtract
- @d Rent received early | Temporary | @wd Add
text @way Start from the books, and **end at the return**
```

[a] The return never allows a deduction for lobbying, so that's permanent. [b] For the lunches, it generally allows half. The other half is permanent. [c] Life insurance is income on the books, and the return normally doesn't tax it. Permanent. [d] But the rent is temporary. The return taxes it when it's received, and the books count it next year. [way] The exam also likes to ask which way each one goes. Schedule M-1 starts from the books, and ends at the return. [wa] So an expense that the return won't take gets added back. [wb] Half of the lunches, too. [wc] Income that the return won't tax gets subtracted. [wd] And the early rent gets added, because the return already counted it.

## One account, two answers (options)

```screen
# Do not sort by the name of the account
table Stock option expense | Amount | The return | Kind
- @n Nonqualified options | $20,000 | Deducts at exercise | Temporary
- @i Incentive options | $10,000 | Never deducts | Permanent
text @both Grizzly adds back **all $30,000** this year
```

One warning. Don't sort by the name of the account, because one account can hold both kinds. Say that Grizzly has $30,000 of expense for stock options, and nobody has exercised one yet. [n] $20,000 is for nonqualified options. When an employee exercises those and gets the shares, the return takes a deduction, so that's temporary. [i] The other $10,000 is for incentive stock options. If the employees hold the shares long enough, the return never deducts anything for those, so that part is permanent. [both] This year, Grizzly adds back all of it. But only one part will ever come back.

## On one screen (recap)

```screen
# Will both sides ever count it?
recap
- @r1 Only one side ever counts it | @r1b Permanent
- @r2 Both do, in different years | @r2b Temporary
- @r3 Both do, in the same year | @r3b No difference
- @r4 Permanent | @r4b Moves the effective tax rate
- @r5 Temporary | @r5b Deferred tax
```

Here's all of it. [r1] If only one side will ever count it, [r1b] it's permanent. [r2] If both sides will, in different years, [r2b] it's temporary. [r3] In the same year, [r3b] there's nothing to adjust. [r4] A permanent difference [r4b] moves the effective tax rate, and that's all. [r5] And a temporary one [r5b] creates a deferred tax, a liability if you saved tax now, or an asset if you paid it early.

## Your turn (question)

Now you try one from the book. Bear Co. has four items, and you want the one that passes two tests. It has to be permanent, and it has to be one that Bear adds. There's one item in there that we haven't talked about, so ask it the same question. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The return ignores the bond and its loan
[left 50]
table Bear's bonds | On the return
- @e Interest it earns | Never taxed
- @p Interest it pays on the loan | Never deducted
text @add An expense only on the books, so ==@add+1.5 add it back==
[right]
answers
- @ok Interest on a loan... ;; Permanent, and added
- @x1 Accrued warranty expense... ;; Added, but temporary
- @x2 Life insurance proceeds... ;; Permanent, but subtracted
- @x3 State income tax expense... ;; No difference
```

It's the interest on the loan. Think about it from the government's side. [e] It never taxes the interest that Bear earns on the bonds. [p] So it won't let Bear deduct the interest on the loan that bought them. The books count that expense, and the return never will. That's permanent. [add] And since it's an expense that the return won't take, [ok] Bear adds it back. Now the others. [x1] The warranty expense gets added back, too, but it's temporary. Bear deducts it when it pays the claims. [x2] The life insurance is permanent, but it goes the wrong way. It's income, so Bear subtracts it. [x3] And state income tax is deducted on both sides in the same year, so there's nothing to adjust.

## Where to go next (outro)

So don't memorize the list. Ask if both sides will ever count it. [links] The full chapter is free on cpabear.com, along with practice questions on every one of these. [next] In the next video, we'll take one company all the way from its book income to its taxable income, on Schedule M-1. [date] See you there.
