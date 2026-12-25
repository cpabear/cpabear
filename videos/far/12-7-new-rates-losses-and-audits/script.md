---
number: 12.7
title: Four tax questions // when plans change
subtitle: A new rate, a loss, an allowance, and an audit
bear: rocket
strip: A new rate | A loss | The allowance | An audit
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
question: MCQ-FAR-00596
---

## Nothing goes to plan (hook)

```screen
[left 46]
image calendar 4:3 ;; A desk with a wall calendar behind it, every day crossed off but the last, and a dusty box of old tax files
[right]
# Four things that change a tax balance
table Panda Industries | The question
- @a A new law | What is the asset worth now?
- @b A bad year | How much of the loss is left?
- @c Better news | What happens to the doubt?
- @d A date goes by | Can the IRS still ask?
```

Panda Industries had its deferred taxes all worked out. Then things started to happen. [a] Congress passes a new tax rate. [b] Panda has a bad year, and loses money. [c] Business gets better, and some old doubts go away. [d] And one day, a date goes by on the calendar, and nobody from the IRS has called. [title] Each of those changes a tax number, and each one is a favorite on the exam. Here are four short problems, one for each.

## Problem 1: a new rate (rate)

```screen
strip 1
# What does the new law do to Year 1's expense?
[left 62]
table tight
- @f Deductions still to come | $200,000
- @o Rate in Year 1 | 21%
- @l New law signed in Year 1 | November
- @n New rate, from Year 2 | 25%
[right]
countdown
```

Problem 1. [f] Panda has $200,000 of warranty costs that it will deduct in later years. [o] The rate has been 21%, so its deferred tax asset is $42,000. [l] In November of Year 1, a new law is signed. [n] Starting in Year 2, the rate is 25%. What does that do to Panda's tax expense, and in which year? [stop] Stop the video here, and work it out. [pause 8]

## The new rate, worked (ratetwo)

```screen
strip 1
# A higher rate makes a deduction worth more
[left 50]
columns h=430 $
- @c1 At 21% | 42000
- @c2 At 25% | 50000
[right]
table The asset grows
- @r1 $200,000 × 4% | $8,000
- @r2 Tax expense | Goes down
- @r3 When | Year 1
strip done 1 @r1 $8,000 less
--- @miss
# For a liability, turn it around
table A higher rate makes | It gets | Tax expense
- @m1 A deferred tax asset | Bigger | Goes down
- @m2 A deferred tax liability | Bigger | Goes up
text @m3 A bill that is **only proposed** changes nothing
```

Don't panic when you see a higher tax rate. Ask what Panda has. [c1] It has deductions that haven't been used. At 21%, they were worth $42,000. [c2] At 25%, the same deductions are worth $50,000. [r1] So the asset grows by $8,000, and that's 4% of $200,000. [r2] When an asset grows, tax expense goes down. [r3] And it happens in Year 1, because that's when the law was signed, even though the new rate starts later. [miss] Now turn it around. [m1] A higher rate makes an asset worth more, and that lowers the expense. [m2] It makes a liability bigger, too, but that's more tax to pay, so the expense goes up. [m3] And if the law is only a proposal, nothing changes. Wait until it's signed.

## Problem 2: a loss (loss)

```screen
strip 2
# What deferred tax asset is left after Year 3?
[left 58]
table tight
- @l Loss in Year 2 | $300,000
- @i Taxable income in Year 3, before the loss | $200,000
- @r Tax rate | 25%
- @d Any doubt? | No
[right]
countdown
```

Problem 2. [l] In Year 2, Panda loses $300,000. [i] In Year 3, it's back, with $200,000 of taxable income before it uses the loss. [r] The rate is 25%, [d] and nobody doubts that Panda will use all of it. So what deferred tax asset is left for this loss at the end of Year 3? [stop] Stop the video here, and work it out. [pause 8]

## The loss, worked (losstwo)

```screen
strip 2
# A loss can cover only 80% of the income
stack max=300000 Year 3's income: $200,000
- @i1 green 160000 $160,000 ;; Covered by the loss
- @i2 gray 40000 $40,000 ;; Still taxed
stack max=300000 The loss: $300,000
- @l1 gray 160000 $160,000 ;; Used
- @l2 green 140000 $140,000 ;; Left
eq @e1 $140,000 × 25% | @e2 **= $35,000**
strip done 2 @e2 $35,000
--- @m0
# Year 3's expense has two parts
table
- @m1 Tax on the $40,000 | $10,000
- @m2 Asset used up, on the $160,000 | 40,000
- @m3 (total) Total expense | $50,000
note @miss If you got $25,000, you used too much of the loss ;; It can't take Year 3's income down to zero
```

Two bars will do it. [i1] The loss can cover 80% of Year 3's income, and that's $160,000. [i2] The other $40,000 gets taxed, no matter how big the loss was. [l1] So Panda uses $160,000 of its loss, [l2] and $140,000 is left. [e1] Take 25% of that, [e2] and the asset is $35,000. [miss] If you got $25,000, you let the loss wipe out all of the income. The law stops at 80%. [m0] And look at the expense for Year 3. [m1] There's $10,000 of tax to pay now, [m2] and $40,000 of the asset is used up. [m3] The total is $50,000, and that's just 25% of $200,000. The loss was already counted as a benefit, back in Year 2.

## Problem 3: less doubt (doubt)

```screen
strip 3
# What does this do to Year 5's tax expense?
[left 58]
table tight End of | Year 4 | Year 5
- @a Deferred tax asset | $60,000 | $75,000
- @v Valuation allowance | $20,000 | $5,000
[right]
countdown
```

Problem 3. [a] At the end of Year 4, Panda has a deferred tax asset of $60,000. [v] But it doubted that it would use all of it, so it had a valuation allowance of $20,000. A year later, the asset is $75,000. Sales are strong, and Panda needs only $5,000 of the allowance. What does all of that do to Year 5's tax expense? [stop] Stop the video here, and work it out. [pause 8]

## Less doubt, worked (doubttwo)

```screen
strip 3
# Compare what Panda expects to use
table End of | Year 4 | Year 5 | Change
- @t1 Deferred tax asset | $60,000 | $75,000 | @c1 +$15,000
- @t2 Valuation allowance | (20,000) | (5,000) | @c2 +15,000
- @t3 (total) Expects to use | $40,000 | $70,000 | @c3 $30,000
strip done 3 @c3 $30,000 less
text @say Year 5's tax expense goes **down** by $30,000
note @miss If you got $15,000, you did half ;; The asset grew, and the doubt shrank. Both lower the expense
```

Take the allowance off the asset, in both years. [t1] The asset goes from $60,000 to $75,000. [t2] The allowance goes from $20,000 down to $5,000. [t3] So Panda expected to use $40,000 a year ago, and now it expects to use $70,000. [c1] The asset grew by $15,000. [c2] The allowance shrank by $15,000, [c3] and together, that's $30,000. [say] And that lowers Year 5's tax expense, by the whole $30,000. [miss] If you stopped at $15,000, you did half of it. An allowance that gets smaller is good news, and the good news goes to expense, too.

## Problem 4: an audit that never comes (audit)

```screen
strip 4
# What happens to tax expense in Year 6?
[left 58]
table tight A deduction from Year 2
- @c Tax it saved on the return | $40,000
- @k Benefit in the books | $25,000
- @u Liability for the rest | $15,000
- @s The IRS runs out of time | Year 6
[right]
countdown
```

And problem 4. Back in Year 2, Panda took a deduction that the IRS might not like. [c] It saved $40,000 on the tax return. [k] In the books, Panda counted only $25,000 of that, [u] and it kept a liability for the other $15,000. The IRS never looked at it. [s] In Year 6, the statute of limitations runs out, so it can't look at it anymore. What happens to Panda's tax expense in Year 6? [stop] Stop the video here, and work it out. [pause 8]

## The audit, worked (audittwo)

```screen
strip 4
# When time runs out, the benefit is safe
timeline 2..7 pad=170
- @w span gray 2..6 The IRS could still ask
- @y2 2 Year 2 ;; Counts $25,000
- @y6 6 Year 6 ;; Counts the last $15,000
--- @j0
# The liability goes away, and expense comes down
journal Year 6
- @dr Dr Liability for unrecognized tax benefits | 15,000
- @cr Cr Income tax expense | 15,000
strip done 4 @cr $15,000 less
note @miss Leave Year 2 alone ;; It used what Panda knew at the time
```

[y2] In Year 2, Panda counted $25,000. [w] For the next few years, the IRS could still ask about the rest, so the liability stayed. [y6] In Year 6, time runs out, and nobody can take that $15,000 away anymore. [j0] Here's the entry. [dr] The liability goes away, [cr] and tax expense goes down by $15,000, in Year 6. [miss] Don't go back and change Year 2. Those statements were right, with what Panda knew at the time. It would be the same if a court ruled Panda's way, or if it settled with the IRS. You record the change in the year that it happens.

## What moves, and when (recap)

```screen
# Every change goes in the year it happens
recap
- @r1 A new law is signed | Balance × the change in the rate
- @r2 A loss gets used | Up to 80% of the year's income
- @r3 Doubt goes down | The allowance shrinks, and so does expense
- @r4 The IRS runs out of time | Expense falls by the liability
```

Four events, and one idea. [r1] When a new law is signed, remeasure what you have, in that same year. [r2] When you use a loss, it can cover up to 80% of the year's income, and the rest of it waits. [r3] When there's less doubt, the allowance shrinks, and tax expense goes down with it. [r4] And when the IRS runs out of time, the liability goes away, and expense falls by that much. Every one of them goes through this year's tax expense, and you never reopen an old year.

## Your turn (question)

The last question is about the balance sheet. Watch who each tax belongs to. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar's liability is $110,000
[left 56]
table Federal only
- @w1 Deferred tax liability | $150,000
- @w2 Asset, after the allowance | (40,000)
- @w3 (total) Net liability | $110,000
note @st The state asset sits by itself ;; $10,000, on its own line
[right]
answers
- @x1 $90,000 ;; Skips the allowance
- @x2 $100,000 ;; Mixes in the state
- @ok $110,000
- @x3 $150,000 ;; Nets nothing
```

Keep the federal amounts in one pile, and the state in another. [w1] The federal liability is $150,000. [w2] The federal asset is $60,000, but $20,000 of it is in doubt, so only $40,000 counts. [w3] Net them, and you get a liability of $110,000. [ok] That's the answer, and it's all noncurrent. [st] The state asset is $10,000, and it can't be used to pay a federal tax. So it goes on a line of its own. [x1] $90,000 forgets the allowance. [x2] $100,000 mixes the state in with the federal. [x3] And $150,000 doesn't net anything.

## Where to go next (outro)

New rates, losses, doubts, and audits, and they all go through this year's expense. [links] The chapter, with practice questions and simulations, is free on cpabear.com. [next] In the next video, we'll put the whole tax provision together, in a simulation with a new rate. [date] See you there.
