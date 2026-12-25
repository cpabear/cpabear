---
number: 12.5
title: Uncertain tax positions
subtitle: When the IRS might say no
bear: sitting-cross-legged
links: Accounting for Income Taxes, with practice questions and simulations
---

## A deduction that might not last (hook)

```screen
# Panda saved $100,000. How much can it count?
table On its Year 1 tax return |
- @d Tax saved by one deduction | $100,000
- @i Is Panda sure it will hold up? | No
buckets
- @a All of it? ;; It is on the return
- @n None of it? ;; Wait for the IRS
- @s Some of it? ;; But how much?
```

Panda Industries takes a deduction on its federal tax return, [d] and it saves $100,000 of tax. The rules on this one aren't clear. [i] Panda thinks that it's right, but if the IRS ever looks, it might disagree. So how much of that $100,000 can Panda count in this year's financial statements? [a] All of it, since that's what the return says? [n] None of it, until the IRS makes up its mind? [s] Or something in between? [title] In this video, you'll learn the two steps that answer that question. They're short, but the order matters, and the second one has a table that's easy to read the wrong way.

## Step one: would it stand up? (recognize)

```screen
# Step 1: would it probably stand up?
flow
- @g Is there more than a 50% chance // that the position is sustained? ;; @mer On its technical merits | @no No > Count none of it
- @yes (end) Go to Step 2, and measure
note @t Assume that the IRS will look ;; And that it knows everything Panda knows
```

The first step is a yes or no question. [g] Is it more likely than not, meaning over 50%, that Panda's position would be sustained if the tax authority, which here is the IRS, examined it? [mer] And that's judged on its technical merits. What do the law and the rulings say? [no] If the answer's no, Panda can't count any of the benefit, and it stops right here. [yes] If the answer's yes, it goes on to the second step. Now here's the trap. Panda can't say that it'll probably never be audited. [t] It has to assume that the IRS will look, and that it'll know everything. The chance of getting caught isn't part of the test.

## Step two: add up the chances (measure)

```screen
# Step 2: add up the chances, from the top
table Panda keeps | Chance | Added up
- @r1 $100,000 | 40% | @c1 40%
- @r2 70,000 | 20% | @c2 **60%**
- @r3 30,000 | 15% | @c3 75%
- @r4 0 | 25% | @c4 100%
eq @k Stop at the first one over 50%: | @k2 **$70,000**
```

Say that Panda passes the first step. Now, how much does it count? It makes a list of how things could end, with the biggest benefit on top. [r1] There's a 40% chance that it keeps the whole $100,000. [r2] A 20% chance that they settle, and it keeps $70,000. [r3] 15% for $30,000, [r4] and a 25% chance that it gets nothing. Then add up the chances, going down. [c1] 40%. [c2] 60%. [k] And stop, because that's the first one over 50%. [k2] So Panda counts $70,000. The rule says it like this: the largest amount that has more than a 50% chance, added up, of being realized. [c3] You don't even need [c4] the rest of the table.

## Why it works that way (line)

```screen
# The chance of keeping at least $70,000 is 60%
stack max=100 Every way that it could end
- @p1 green 40 40% ;; Keeps $100,000
- @p2 green 20 20% ;; $70,000
- @p3 gray 15 15% ;; $30,000
- @p4 gray 25 25% ;; Nothing
- (mark) @m 50 50%
table Two answers that look right |
- @x1 The most likely one: 40% | $100,000
- @x2 The average of all four | $58,500
```

Why add them up? Here are the same chances, side by side. [p1] If Panda keeps the whole $100,000, then it has also kept at least $70,000. [p2] So the chance of keeping at least $70,000 is both of these together, 60%. [m] That gets it over the line. The first one couldn't do that by itself. [p3] The other two [p4] don't matter. Two wrong answers are easy to fall for here. [x1] One is to pick the single most likely result. That's $100,000, but it only has a 40% chance. [x2] The other is to take the average, weighted by the chances. That comes to $58,500. It sounds reasonable, and it isn't the rule.

## The entry (entry)

```screen
# What Panda cannot count is a liability
table
- @a1 Claimed on the return | $100,000
- @a2 Counted in the books | (70,000)
- @a3 (total) Liability | $30,000
journal December 31, Year 1
- @j1 Dr Income tax expense | 30,000
- @j2 Cr Liability for unrecognized tax benefits | 30,000
--- @f1
# If it fails Step 1, the liability is all of it
table | Passes Step 1 | Fails Step 1
- Claimed on the return | $100,000 | @f1 $100,000
- Counted in the books | (70,000) | @f2 0
- (total) Liability | $30,000 | @f3 $100,000
```

Now record it. [a1] The return claimed $100,000. [a2] The books can count only $70,000. [a3] So there's $30,000 that Panda might have to give back. [j1] Debit income tax expense, [j2] and credit a liability for unrecognized tax benefits. That's a long name, but it says what it is: a benefit that Panda took, and hasn't recognized. [f1] And what if it had failed the first step? [f2] Then it counts nothing. [f3] The liability is the full $100,000, and you never look at the table of chances at all.

## What happens later (later)

```screen
# New information counts when it arrives
timeline 0..12
- @y1 1.5 Year 1 ;; Liability of $30,000
- @y2 6 Year 2 or 3 ;; Settled, or a new ruling
- @y4 10.5 Year 4 ;; The time limit runs out
journal In Year 4
- @j3 Dr Liability for unrecognized tax benefits | 30,000
- @j4 Cr Income tax expense | 30,000
note @no Never go back and change Year 1
```

Panda looks at this again every time it reports. [y1] It starts with the $30,000 liability, and while it waits, it accrues any interest and penalties. [y2] It might settle with the IRS. Or a court might rule on a case like this one, and change the odds. [y4] Or the statute of limitations runs out, which means that it's too late for the IRS to challenge it. Say that's what happens, in Year 4. [j3] Take the liability off, [j4] and tax expense goes down by $30,000. [no] In every case, the change goes in the period when it happens. Panda never restates Year 1, even if the news comes in January, before the Year 1 statements are issued.

## On the balance sheet (sheet)

```screen
# Deferred taxes are always noncurrent
table | Federal | State
- @b1 Deferred tax liability | $50,000 |
- @b2 Deferred tax asset | (20,000) | @b3 $10,000
- @b4 (total) Reported | $30,000 liability | @b5 $10,000 asset
note @b6 Net them within one tax jurisdiction ;; Never one government against another
```

Before we leave income taxes, one last thing. Where do deferred taxes go on the balance sheet? They're always noncurrent, even if they reverse next year. And you net them. [b1] Say that Panda has a $50,000 federal deferred tax liability, [b2] and a $20,000 federal asset. [b4] It reports one number, a $30,000 liability. [b3] But if it also has a $10,000 asset from its state taxes, [b5] that one stays separate. [b6] You only net the balances that belong to the same tax jurisdiction. Saving on your state taxes won't lower your federal bill.

## The two steps (recap)

```screen
# Two steps, and one liability
recap
- @s1 Is it over 50% on its merits? | @s1b If not, count nothing
- @s2 Add the chances from the top | @s2b Stop when over 50%
- @s3 Claimed - counted | @s3b Liability
- @s4 New information | @s4b In the period it arrives
```

So here are the steps. [s1] Would it stand up, on its merits? [s1b] If not, count nothing. [s2] If so, add up the chances from the top, [s2b] and stop at the first amount that's over 50%. [s3] What you claimed, minus what you counted, [s3b] is the liability. [s4] And if something changes later, [s4b] record it then.

## Your turn (question)

Now you try one from the book. Polar has already passed the first step, so you can go straight to the table. Look carefully at which amount the question is asking for. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Polar's liability is $20,000
[left 54]
table Polar keeps | Chance | Added up
- @w1 $50,000 | 45% | 45%
- @w2 30,000 | 15% | **60%**
- @w3 0 | 40% | 100%
eq @ok $50,000 - $30,000 **= $20,000**
[right]
answers
- @ok $20,000
- @x1 $23,000 ;; Uses the average
- @x2 $30,000 ;; What it counts
- @x3 $50,000 ;; As if it failed Step 1
```

Add from the top. [w1] $50,000 has a 45% chance. That's close, but it isn't over half. [w2] Add the 15%, and you're at 60%. So Polar counts $30,000. [w3] You don't need the last row. [ok] It claimed $50,000, and it can count $30,000, so the liability is $20,000. Now the wrong ones. [x1] $23,000 comes from the weighted average, which is $27,000. [x2] $30,000 is the benefit that Polar counts, not the part that it can't. [x3] And $50,000 would be right only if Polar had failed the first step.

## Where to go next (outro)

That's the last of the income tax videos. Two steps, one table, and you stop at the first number over 50%. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation that takes you through a valuation allowance and an uncertain position. [next] In the next video, we'll look at what happens when a company changes its accounting, and when it has to go back and change the past. [date] See you there.
