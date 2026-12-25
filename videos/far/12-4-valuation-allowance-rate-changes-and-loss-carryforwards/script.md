---
number: 12.4
title: Valuation allowance, rate changes, // and loss carryforwards
subtitle: Three ways to shrink a deferred tax asset
bear: balloons
links: Accounting for Income Taxes, with practice questions and simulations
---

## A loss that is worth something (hook)

```screen
# Grizzly lost $400,000, and gained an asset
stack max=100000 Deferred tax asset, end of Year 1
- @a green 100000 $100,000 ;; From a loss of $400,000
list
- @q1 How much of the loss can it use each year?
- @q2 Will it earn enough to use it at all?
- @q3 What will the tax rate be by then?
```

Grizzly Inc. had a terrible year. It lost $400,000. And because of that loss, [a] it put a $100,000 asset on its balance sheet. That's because a loss this year can lower the taxes of later years. But is it really worth $100,000? That depends on three things. [q1] How much of the loss can Grizzly use each year? [q2] Will it ever earn enough to use it? [q3] And what will the tax rate be when it does? [title] In this video, we'll take that one asset, and look at the three things that can make it smaller. Each one is a question that the exam can ask.

## The loss becomes an asset (loss)

```screen
# A loss carries forward, not back
timeline 0..12
- @b1 span green 5..12 No time limit
- @b0 2 Earlier years ;; No refund
- @b2 5 Year 1 ;; Lost $400,000
- @b3 9 Later years ;; A deduction
eq @b4 $400,000 × 25% | @b5 **= $100,000 saved later**
--- @l1
# So the loss becomes an asset
table
- @l1 Loss before tax | ($400,000)
- @l2 Tax benefit, at 25% | 100,000
- @l3 (total) Net loss | ($300,000)
journal December 31, Year 1
- @j1 Dr Deferred tax asset | 100,000
- @j2 Cr Income tax benefit | 100,000
```

[b2] When a company's deductions are more than its income, the tax law calls that a net operating loss. [b0] Under today's law, with a few exceptions, Grizzly can't carry it back, and get a refund for earlier years. [b1] It can only carry it forward, but there's no time limit. [b3] So the $400,000 will be a deduction in some later year. [b4] The tax rate is 25%, [b5] so it should save Grizzly $100,000. [l1] In the books, Grizzly lost $400,000. [l2] But it records that tax benefit right away, [l3] so its net loss is only $300,000. [j1] Debit a deferred tax asset, [j2] and credit the tax benefit. It's the same idea as in the last two videos: a future deduction, times the rate.

## The 80% limit (limit)

```screen
# The loss can only shelter 80% of a year's income
stack @u0 max=200000 Year 2 taxable income, before the loss: $200,000
- @u1 gray 160000 $160,000 ;; Covered by the loss
- @u2 green 40000 $40,000 ;; Still taxed
table Year 2 tax expense, at 25% | 
- @u3 Current: $40,000 still taxed | $10,000
- @u4 Deferred: $160,000 of the loss used | 40,000
- @u5 (total) Total | $50,000
--- @t1
# The part that was used comes off the asset
tacct Deferred tax asset
- @t1 left Loss of $400,000 | 100,000
- @t2 right Used $160,000 | 40,000
- @t3 left (total) Loss of $240,000 | 60,000
```

First, how much can it use? In Year 2, Grizzly makes money. [u0] It has $200,000 of taxable income, before it uses the loss. And it has a $400,000 loss waiting. You'd think that wipes out the whole year. [u1] But the law only lets it cover 80% of the income, so that's $160,000. [u2] The other $40,000 gets taxed, even though Grizzly has plenty of the loss left. [u3] So the current tax is $10,000. [u4] And it used up $160,000 of the loss, which was worth $40,000. That's deferred tax expense. [u5] Together, they come to $50,000, which is just 25% of $200,000. [t1] Now look at the asset. It started at $100,000. [t2] $40,000 of it is used up. [t3] There's $240,000 of the loss left, and that's worth $60,000. That's the good way to shrink an asset. Grizzly got what it was waiting for.

## Will it ever be used? (allowance)

```screen
# Doubt goes in a valuation allowance
stack @v0 max=100000 Deferred tax asset, end of Year 1: $100,000
- @v1 green 70000 $70,000 ;; More likely than not to be used
- @v2 (hatch) 30000 $30,000 ;; Not likely enough
journal December 31, Year 1
- @v3 Dr Income tax expense | 30,000
- @v4 Cr Valuation allowance | 30,000
--- @e0
# It all depends on future income
buckets
- @e0 Where the income could come from
  - @e1 Existing deferred tax liabilities
  - @e2 Profits in later years
  - @e3 Carryback years, if allowed
  - @e4 Tax planning
- @g0 Evidence against it
  - @g1 Losses in recent years
  - @g2 Losses expected soon
  - @g3 Old carryforwards that expired
```

Go back to the end of Year 1, for the second question. Nobody knows yet whether Grizzly will ever make money. And if there's no income, there's nothing to deduct the loss from. [v0] So ask how much of the asset is more likely than not to be used. That means a chance of more than 50%. [v1] Say that it's $70,000. [v2] Then the other $30,000 needs a valuation allowance. [v3] Debit tax expense, [v4] and credit the allowance. The balance sheet shows the net amount, $70,000. [e0] To decide, look for income. [e1] It can come from deferred tax liabilities that are going to reverse, [e2] from later profits, [e3] from earlier years, if the law allows a carryback, [e4] or from tax planning. [g0] Then look at the other side. [g1] A company that's been losing money lately will find it hard to argue that everything's fine. [g2] So will one that expects more losses, [g3] or one that's let old carryforwards expire. Grizzly checks this again every period. If things get better, the allowance comes down, and so does tax expense.

## The rate changes (rate)

```screen
# The same loss, at a lower rate
stack @r0 max=100000 A loss of $400,000
- @r1 green 80000 $80,000 ;; Worth at 20%
- @r2 (hatch) 20000 $20,000 ;; Gone
journal When the law is enacted
- @r3 Dr Income tax expense | 20,000
- @r4 Cr Deferred tax asset | 20,000
--- @w0
# Only an enacted law counts
timeline 0..12
- @w1 2 Proposed ;; Do nothing
- @w2 6 Enacted ;; Remeasure it all
- @w3 10 In effect ;; Already done
note @w4 A deferred tax liability goes the other way ;; When the rate falls, there is less to pay, so expense goes down
```

The third question is the rate. Start again from the whole $100,000, and suppose that Congress lowers the rate from 25% to 20%. [r0] Grizzly still has the same $400,000 loss. [r1] But now, it'll only save $80,000. [r2] $20,000 of the asset is gone, and Grizzly didn't do anything. [r3] So debit tax expense for $20,000, [r4] and take it off the asset. [w0] When do you record that? [w1] Not when somebody proposes the law. [w2] It has to be enacted. In that period, you remeasure the whole balance, and all of the change goes into income tax expense. [w3] You don't wait for the new rate to start. [w4] And if it's a deferred tax liability, a lower rate is good news. Grizzly would owe less later, so its expense goes down.

## More than one rate (schedule)

```screen
# Each year gets its own rate
table Loss used in | Amount | Rate | Worth
- @s1 Year 2 | $200,000 | 25% | $50,000
- @s2 Year 3 | 200,000 | 20% | 40,000
- @s3 (total) Total | $400,000 | | $90,000
note @s4 This year's rate is only for this year's tax ;; Unless it also applies in the year of the reversal
```

Sometimes, the new rate starts later. Say that the law keeps 25% for Year 2, and moves to 20% in Year 3. Then ask when Grizzly will use the loss. [s1] If it uses half in Year 2, that half is worth $50,000. [s2] The other half, in Year 3, is worth only $40,000. [s3] So the asset is $90,000. You match each piece with the rate for the year it reverses. [s4] Watch out for this year's rate. It's for current tax. Don't use it for the deferred part, unless it's still the rate when the difference reverses.

## A credit is different (credit)

```screen
# A tax credit needs no rate
table Carried forward | Rate | Deferred tax asset
- @k1 A loss of $20,000 | × 25% | $5,000
- @k2 A credit of $20,000 | none | @k3 $20,000
note @k4 A loss lowers taxable income ;; A credit lowers the tax itself
```

One more trap. A tax credit, like the one for research, can be carried forward, too. [k1] A loss of $20,000 is worth $5,000 to Grizzly, because it only lowers taxable income. [k2] But a credit comes straight off the tax. [k3] So a credit of $20,000 is worth all $20,000. [k4] Don't multiply it by the rate.

## Three ways down (recap)

```screen
# Each one adds to income tax expense
recap
- @c1 Grizzly uses the loss | @c1b Up to 80% of income
- @c2 It might not use it all | @c2b Valuation allowance
- @c3 The enacted rate falls | @c3b Remeasure all of it
```

So there are three ways for a deferred tax asset to shrink. [c1] The company uses it, [c1b] up to 80% of a year's income. [c2] It might not be able to use it, [c2b] so there's a valuation allowance. [c3] Or the rate falls, [c3b] and you remeasure the whole thing when the law is enacted. And every time, the other side is income tax expense.

## Your turn (question)

Now you try one from the book. This one has a rate change, and it's a liability this time. Before you start, sort out which rate goes with which year. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Bear's deferred tax expense is $10,500
[left 56]
table Deferred tax liability | 
- @w1 End: $90,000 × 25% | $22,500
- @w2 Start: $60,000 × 20% | (12,000)
- @ok (double) Deferred tax expense | $10,500
note @w3 Where it comes from ;; $7,500 new, and $3,000 // from the higher rate
[right]
answers
- @ok $10,500
- @x1 $6,000 ;; Uses the old rate
- @x2 $7,500 ;; Leaves the old balance alone
- @x3 $22,500 ;; The balance
```

Start with the balance at the end of the year. [w1] The whole $90,000 reverses in Year 3 or later, when the rate is 25%. So the liability is $22,500. [w2] At the start of the year, it was $12,000. [ok] The change is $10,500, and that's the deferred tax expense. [w3] $7,500 of it is the new difference, and $3,000 is the old one, measured again at the higher rate. Now the wrong ones. [x1] $6,000 keeps the old rate, 20%, but that's only for this year's return. [x2] $7,500 uses the new rate for the new difference, and leaves the old balance alone. [x3] And $22,500 is the balance, not the expense. The $400,000 of taxable income is only there for current tax.

## Where to go next (outro)

So a deferred tax asset is worth only what you'll really save, at the rate you'll really pay. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation with a rate change in it. [next] In the next video, we'll ask a harder question. What if the IRS doesn't agree with a deduction that the company has already taken? [date] See you there.
