---
number: 12.1
title: Permanent and // temporary differences
subtitle: Why the books and the tax return disagree
bear: reg
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
question: MCQ-FAR-00571
---

## Two expenses that look the same (hook)

```screen
# The tax return turns down two expenses
table Grizzly Inc., Year 1 | A fine | A warranty
- @fine Expense in the books | $10,000 | @war $10,000
- @ret Deducted this year | $0 | $0
- @later Deducted later | ? | ?
```

Grizzly Inc. has two expenses in Year 1. [fine] One is a $10,000 fine that it paid to a regulator. [war] The other is a $10,000 warranty accrual, for repairs that it expects to make next year. Both of them are in the books. [ret] And this year, the tax return allows neither one. So far, they look exactly the same. [later] But one of them will be deducted later, and the other never will. That's the difference between recording a deferred tax asset, and recording nothing at all. [title] In this video, you'll learn how to sort anything that the books and the tax return treat differently, and how to get from one income to the other.

## Same total, or not (kinds)

```screen
# Look at the total, not at one year
table Expense | Year 1 | Year 2 | Total
- @w1 Warranty, in the books | $10,000 | $0 | @wt $10,000
- @w2 Warranty, on the tax return | $0 | $10,000 | @wt $10,000
- @f1 Fine, in the books | $10,000 | $0 | @ft $10,000
- @f2 Fine, on the tax return | $0 | $0 | @ft $0
buckets
- @wt2 Same total: **temporary** ;; It reverses
- @ft2 Different total: **permanent** ;; It never does
```

The books follow GAAP. The tax return follows the tax law. So take each expense, and follow it for two years. [w1] The books record the warranty in Year 1, when Grizzly sells the product. [w2] The tax return waits until Grizzly pays for the repairs, in Year 2. [wt] But look at the totals. They're the same. Only the years are different. [wt2] That's a temporary difference. What happens in one year turns around in another. [f1] Now the fine. The books record it in Year 1. [f2] The tax return never does. [ft] The totals don't match, and they never will. [ft2] That's a permanent difference. There's nothing to turn around, so it never creates a deferred tax.

## The permanent ones to know (permanent)

```screen
# Four permanent differences to know by heart
buckets
- @inc Income that is never taxed ;; Subtract it from book income
  - @muni Interest on municipal bonds
  - @proc Life insurance proceeds
- @exp Expenses that are never deducted ;; Add them back
  - @fine Fines and penalties
  - @prem Life insurance premiums
note @ben Whose life insurance? ;; Policies that pay the company, such as one on an officer
```

There's a short list of permanent differences, and it comes up again and again. [inc] Two are income that's never taxed. [muni] Interest on municipal bonds. [proc] And the money that a life insurance policy pays when somebody dies. [exp] The other two are expenses that are never deducted. [fine] Fines and penalties. [prem] And the premiums on that same kind of life insurance. [ben] That's for policies that pay the company itself, like one on the life of an officer. It can't deduct the premiums, but it isn't taxed on the payout, either.

## From one income to the other (bridge)

```screen
# From book income to taxable income
bridge h=470 $
- @b0 (start) Book income | 200000
- @b1 gray Municipal interest | -20000
- @b2 gray Fine | +10000
- @b3 green Extra tax depreciation | -60000
- @b4 green Warranty | +10000
- @b5 (total) Taxable income | 140000
```

Now let's use them. [b0] Grizzly's pretax income in the books is $200,000, and the tax return starts from there. The trick is to ask what the books did, and then undo it. [b1] The books include $20,000 of municipal bond interest. It's never taxed, so take it out. [b2] The books subtracted the fine. The tax return doesn't allow that, so add it back. [b3] Now the temporary ones. Tax depreciation was $60,000 more than book depreciation, so the return deducts another $60,000. [b4] And the warranty isn't deductible until Grizzly pays, so add back the $10,000. [b5] That leaves $140,000 of taxable income. Notice that the fine and the warranty did the same thing here. The difference shows up in what comes next.

## The effective rate (rate)

```screen
# Permanent differences move the effective rate
table With only the two permanent differences |
- @p1 Book income | $200,000
- @p2 Municipal interest and the fine | (10,000)
- @p3 (total) Income that is ever taxed | $190,000
- @p4 Tax, at 21% | $39,900
eq @e1 $39,900 ÷ $200,000 | @e2 **= about 20%** | @eff (the effective tax rate)
```

Take the permanent ones first. Suppose that those two were all Grizzly had. [p1] It has $200,000 of book income, [p2] but the net $10,000 is never going to be taxed. [p3] So the tax is on $190,000. [p4] At 21%, that's $39,900. [e1] Now compare that with the income that people see in the income statement. [e2] It's about 20%, and not 21%. [eff] That's called the effective tax rate, and permanent differences move it. If a question asks why a company's rate isn't the rate in the law, look for something permanent first.

## The temporary ones look ahead (temporary)

```screen
# What will it do when it reverses?
table | Now | Later | So later, it owes
- @d Extra tax depreciation | @d Deducts more | @d2 Deducts less | @d3 **More** tax
- @w Warranty accrual | @w Deducts nothing | @w2 Deducts it | @w3 **Less** tax
flow
- @q When it reverses, does // taxable income go up? | @dtl Yes > Deferred tax liability
- @dta (end) Deferred tax asset
```

The temporary ones leave something behind, because the tax return still has to turn around. [d] Take the depreciation. Grizzly deducts more now, [d2] so there's less left to deduct later. [d3] That means more tax later. [w] The warranty is the opposite. Nothing now, [w2] and a deduction later, [w3] so that's less tax. [q] So there's one question to ask. When this reverses, will taxable income go up, or down? [dtl] If it goes up, Grizzly will owe more tax, and that's a deferred tax liability. [dta] If it goes down, Grizzly will save some tax, and that's a deferred tax asset. Don't start from whether it's income or an expense. Start from what happens later.

## Asset or liability? (sort)

```screen
# Asset, liability, or neither?
table The difference | It creates | Because
- @s1 A sale taxed as the customer pays | @a1! **Liability** | @a1! Taxed later
- @s2 An allowance for credit losses | @a2! **Asset** | @a2! Deducted later
- @s3 Rent collected in advance | @a3! **Asset** | @a3! Already taxed
- @s4 Interest on municipal bonds | @a4! **Neither** | @a4! Permanent
```

Let's try some. [s1] An installment sale. The profit is in the books now, but it's taxed as the customer pays. [a1] That's a liability, because the income is still going to be taxed. [s2] The allowance for credit losses. The books have the expense now. [a2] That's an asset, because the deduction comes later, when an account is written off. [s3] Here's the one that people miss. Grizzly collects next year's rent in advance. It's taxed right away, but the books wait until it's earned. Asset, or liability? [pause 1.5] [a3] Asset. The tax is already paid, so next year, Grizzly has book income that isn't taxed again. [s4] And interest on municipal bonds? [a4] Neither. It's permanent. The exam loves to slip one of those into the list.

## The whole thing on one screen (recap)

```screen
# Two questions sort them all
recap
- @r1 It never reverses | @r1b Permanent: no deferred tax
- @r2 Taxable income goes up later | @r2b Deferred tax liability
- @r3 Taxable income goes down later | @r3b Deferred tax asset
```

So you only need two questions. Does it ever reverse? [r1] If not, it's permanent. [r1b] It changes the effective rate, and there's no deferred tax. [r2] If it does, what happens to taxable income then? Up, [r2b] and it's a liability. [r3] Down, [r3b] and it's an asset.

## Your turn (question)

Now you try one from the book. Four things happen at Panda Industries this year. You're looking for the one that creates an asset, so think about what happens later. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda's asset is the rent
answers
- @x1 Depreciation that is larger... ;; Smaller deductions later, so it is a liability
- @x2 Interest earned on municipal bonds... ;; Permanent, so it is neither
- @x3 Gross profit on an installment sale... ;; Taxed later, so it is a liability
- @ok Rent collected in advance... ;; Taxed now, and not again when it is earned
```

Ask the same question about each one. What will it do to taxable income later? [x1] Bigger depreciation on the tax return means there's less left to deduct. Taxable income goes up later, so that's a liability. [x2] Municipal bond interest never gets taxed. It's permanent, so it creates neither one. [x3] The profit on an installment sale is in the books now, and it's taxed as the cash comes in. That's still ahead, so it's a liability. [ok] And the rent? Panda has already paid the tax on it. When it earns that rent, the books will show income that isn't taxed again. Taxable income will be lower than book income, and that's an asset.

## Where to go next (outro)

So the fine was permanent, and the warranty was temporary. That's all it takes to sort them. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll put numbers on the temporary ones, and watch a deferred tax liability grow, and then shrink. [date] See you there.
