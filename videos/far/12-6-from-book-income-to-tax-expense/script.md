---
number: 12.6
title: Four tax questions // about one year
subtitle: What is owed, what is saved, and what goes to expense
bear: star
strip: Tax owed | The allowance | Total expense | An investment
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
question: MCQ-FAR-00590
---

## The year is over (hook)

```screen
[left 46]
image desk 4:3 ;; An accountant alone in a small office on a dark December evening, with a laptop, a calculator, and a half-written check
[right]
# One year, and four different numbers
table Polar Co. | The question
- @a The tax return | How much is still owed?
- @b Bad debts | What will they save later?
- @c The income statement | What is the total expense?
- @d An investment | What tax is waiting?
```

It's the end of December, and Polar Co. is closing its books. Someone asks a simple question: how much tax do we have this year? And there are four good answers. [a] There's the tax that Polar still owes. [b] There's tax that it will save later, on its bad debts. [c] There's the expense on the income statement. [d] And there's tax that's waiting on an investment. [title] The exam gives you the same facts, and asks for any one of them. So let's work all four. You know the rules already. This is practice.

## Problem 1: what Polar still owes (owed)

```screen
strip 1
# How much tax does Polar still owe?
[left 62]
table tight
- @i Book income | $500,000
- @m Municipal bond interest in it | $20,000
- @d Extra tax depreciation | $100,000
- @c Credit losses, deducted later | $20,000
- @p Paid during the year | $70,000
[right]
countdown
```

Problem 1. [i] Polar's book income is $500,000. [m] That includes $20,000 of interest on municipal bonds. [d] Tax depreciation is $100,000 more than the books show. [c] And the books have $20,000 of credit losses that Polar can't deduct yet. The tax rate is 21%, [p] and Polar has already paid $70,000 in estimated taxes. How much does it owe at year-end? [stop] Stop the video here, and work it out. [pause 8]

## What Polar owes, worked (owedtwo)

```screen
strip 1
# From book income to what is still owed
table
- @t0 Book income | $500,000
- @t1 Municipal bond interest | (20,000)
- @t2 Extra tax depreciation | (100,000)
- @t3 Credit losses, deducted later | 20,000
- @t4 (total) Taxable income | $400,000
--- @s0
# The tax for the year, less what is paid
eq @s0 $400,000 × 21% | @s1 **= $84,000**
stack max=84000 Tax for the year: $84,000
- @s2 gray 70000 $70,000 ;; Already paid
- @s3 green 14000 $14,000 ;; Still owed
strip done 1 @s3 $14,000
note @miss If you got $35,000, you taxed book income ;; 21% of $500,000, less the $70,000
```

Start with the books, and walk over to the tax return. [t0] Book income is $500,000. [t1] The bond interest is never taxed, so take it out. [t2] The extra depreciation is a real deduction this year, so take that out, too. [t3] The credit losses aren't deductible yet, so add them back. [t4] Taxable income is $400,000. [s0] 21% of that [s1] is $84,000. That's the tax for the year. [s2] Polar has already paid $70,000, [s3] so it owes $14,000. That's what goes in current liabilities. [miss] If you got $35,000, you skipped the walk, and taxed the book income.

## Problem 2: the allowance (allowance)

```screen
strip 2
# What deferred tax asset goes with the allowance?
[left 58]
table tight Allowance for credit losses
- @b Balance on January 1 | $40,000
- @e Expense for the year | $50,000
- @w Accounts written off | $30,000
- @r Tax rate | 21%
[right]
countdown
```

Problem 2 is about those credit losses. [b] Polar's allowance was $40,000 on January 1. [e] It recorded $50,000 of expense, [w] and it wrote off $30,000 of accounts. For taxes, a bad debt counts only when it's written off. [r] The rate is 21%. What's the deferred tax asset on December 31? [stop] Stop the video here, and work it out. [pause 8]

## The allowance, worked (allowancetwo)

```screen
strip 2
# Use the balance that is left
[left 58]
tacct Allowance
- @l1 right Start | 40,000
- @l2 right Expense | 50,000
- @l3 left Write-offs | 30,000
- @l4 right (total) End | 60,000
[right]
table Deferred tax asset
- @d1 $60,000 × 21% | $12,600
- @d2 $40,000 × 21% | $8,400
- @d3 (total) Up by | $4,200
strip done 2 @d1 $12,600
note @miss Not $10,500 ;; That is 21% of the expense
```

Put it in a T account. [l1] It opens at $40,000. [l2] Add the expense, [l3] and take out the write-offs. The difference between those two is the $20,000 that you saw in problem 1. [l4] The allowance ends at $60,000. That's what Polar has expensed, but hasn't deducted. So that's what will save tax later. [d1] 21% of $60,000 is $12,600, and that's the answer. [miss] If you used the expense, you got $10,500. But some of that expense was already deducted this year, through the write-offs. [d2] Now, one more thing, because we'll need it. Last year, the same asset was $8,400. [d3] So it went up by $4,200 this year.

## Problem 3: the total expense (total)

```screen
strip 3
# What is Polar's total income tax expense?
[left 66]
table tight | Last year | This year
- @c Current tax | | $84,000
- @l Deferred tax liability | $21,000 | $42,000
- @a Deferred tax asset | $8,400 | $12,600
[right]
countdown
```

Problem 3. Now you have everything for the income statement. [c] The current tax is $84,000, from problem 1. [l] The deferred tax liability on the depreciation went from $21,000 to $42,000. [a] And the asset is the one that you just did. It went from $8,400 to $12,600. What's Polar's total income tax expense? [stop] Stop the video here, and work it out. [pause 8]

## The total expense, worked (totaltwo)

```screen
strip 3
# Add the liability's change, take away the asset's
bridge h=430 $
- @b0 (start) Current tax | 84000
- @b1 gray Liability rose | +21000
- @b2 green Asset rose | -4200
- @b3 (total) Total expense | 100800
strip done 3 @b3 $100,800
--- @k0
# Check it against the income that is ever taxed
table
- @k0 Book income | $500,000
- @k1 Municipal bond interest | (20,000)
- @k2 (total) Ever taxed | $480,000
- @k3 (double) At 21% | $100,800
note @miss If you got $113,400, you used the balances ;; Only the changes go in this year's expense
```

[b0] Start with the current tax, $84,000. [b1] The liability went up by $21,000. That's more tax to come, so it adds to the expense. [b2] The asset went up by $4,200. That's tax that Polar will save, so it takes away from the expense. [b3] The total is $100,800. [k0] And there's a check that takes ten seconds. Start with book income, [k1] and take out only what is never taxed. [k2] That leaves $480,000. [k3] 21% of that is $100,800. It matches. [miss] If you got $113,400, you put in the whole balances, and not the changes. Last year's part already went through last year's expense.

## Problem 4: an investment (invest)

```screen
strip 4
# What deferred tax liability does Polar report?
[left 58]
table tight The investment
- @o Polar's share of Koala Corp. | 30%
- @n Koala's net income | $200,000
- @v Dividends Koala paid | $50,000
- @r Tax rate | 21%
[right]
countdown
```

The last problem stands on its own, so set the other three aside. [o] Suppose that on January 1, Polar bought 30% of Koala Corp., and it uses the equity method. Its tax return counts only the dividends. [n] This year, Koala earned $200,000, [v] and paid $50,000 in dividends. [r] The rate is still 21%, and there's no special deduction for dividends. What deferred tax liability does Polar report for this investment? [stop] Stop the video here, and work it out. [pause 8]

## The investment, worked (investtwo)

```screen
strip 4
# The books see earnings, and the tax return sees dividends
table Polar's 30% | Koala | Polar
- @n In the books: earnings | $200,000 | $60,000
- @v On the tax return: dividends | (50,000) | (15,000)
- @g (total) Not taxed yet | $150,000 | $45,000
eq @e $45,000 × 21% | @e2 **= $9,450**
strip done 4 @e2 $9,450
note @miss If you got $12,600, you forgot the dividends ;; Polar already pays tax on those this year
```

The equity method puts Polar's share of the earnings in the books, right away. [n] That's 30% of $200,000, or $60,000. The tax return waits for the cash. [v] Polar's share of the dividends is $15,000. [g] So $45,000 is in the books, and hasn't been taxed yet. It'll be taxed later, and that makes it a liability. [e] Take 21% of $45,000, [e2] and you get $9,450. [miss] If you got $12,600, you used the whole $60,000. But the dividends are already on this year's tax return.

## One line for each (recap)

```screen
# Four numbers, and where each comes from
recap
- @r1 Tax still owed | Taxable income × rate, less payments
- @r2 A deferred tax balance | What is left at year-end × rate
- @r3 Total tax expense | Current tax, plus or minus the changes
- @r4 An equity method investment | Earnings not paid out × rate
```

So here are the four, side by side. [r1] What's still owed comes from taxable income, less the payments. [r2] A deferred tax balance comes from what's left at the end of the year, and not from the year's expense. [r3] Total expense is the current tax, plus or minus the changes in those balances. [r4] And for an equity method investment, tax the earnings that haven't been paid out.

## Your turn (question)

One more, from the book. This time, the answer is a rate. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly's effective rate is 19.95%
[left 56]
table Only what never reverses
- @w1 Book income | $1,000,000
- @w2 Municipal bond interest | (60,000)
- @w3 Fines | 10,000
- @w4 (total) Ever taxed | $950,000
- @w5 (double) At 21% | $199,500
text @w6 $199,500 ÷ $1,000,000 = **19.95%**
[right]
answers
- @x1 18.27% ;; Leaves out the deferred tax
- @x2 19.74% ;; Deducts the fines
- @ok 19.95%
- @x3 21.00% ;; Forgets what is never taxed
```

The question wants total expense, over book income. And you have a shortcut for total expense. [w1] Start with $1,000,000, [w2] take out the bond interest, [w3] and add the fines back. [w4] $950,000 will be taxed, in one year or another. [w5] At 21%, that's $199,500. [w6] Divide it by the $1,000,000, [ok] and the effective rate is 19.95%. And did you notice? The depreciation never came up. It moves tax from one year to another, but it doesn't change the total. [x1] If you got 18.27%, you used only the current tax. [x2] 19.74% deducts the fines, and nobody gets to deduct a fine. [x3] And 21% is the rate in the law, before the two permanent differences.

## Where to go next (outro)

One year, and four different numbers. [links] The chapter, with practice questions and simulations, is free on cpabear.com. [next] In the next video, nothing goes to plan. There's a new tax rate, a loss, some doubt, and an audit that never comes. [date] See you there.
