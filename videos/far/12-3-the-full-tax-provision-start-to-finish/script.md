---
number: 12.3
title: The full tax provision, // start to finish
subtitle: One worksheet, and one entry
bear: knitting
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
question: MCQ-FAR-01294
---

## Three answers to one question (hook)

```screen
# Which number is Bear's tax expense?
[left 54]
doc Bear Co. ;; Income Statement, Year 3
- @inc Income before taxes | $400,000
- @tax Income tax expense | ?
- (total) Net income | ?
[right]
note @n1 $84,000 ;; 21% of $400,000
note @n2 $74,550 ;; The tax on its tax return
note @n3 $79,800 ;; Neither of those
```

Bear Co. made $400,000 before tax, [inc] and the tax rate is 21%. [tax] So what goes on this line? [n1] You could take 21% of $400,000, and write $84,000. [n2] Or you could look at the tax return, which says that Bear owes $74,550. [n3] But the right answer is $79,800, and it isn't either one. [title] In this video, we'll build that number from the beginning. It takes one worksheet, and it ends with one journal entry.

## This year's column (current)

```screen
# Start with what is taxed this year
table Bear Co., Year 3 | Taxed this year
- @a1 Book income | $400,000
- @a2 Municipal bond interest | (20,000)
- @a3 Extra tax depreciation | (40,000)
- @a4 Warranty, not yet paid | 15,000
- @a5 (total) Taxable income | $355,000
- @a6 (double) Current tax, at 21% | $74,550
```

Start with this year's tax return. [a1] Take the $400,000 from the books. [a2] It has $20,000 of municipal bond interest, which is never taxed, so take it out. [a3] The return deducts $40,000 more depreciation than the books do. Take that out, too. [a4] And the books have a $15,000 warranty expense that Bear hasn't paid yet, so the return doesn't allow it. Add it back. [a5] That's $355,000 of taxable income. [a6] And 21% of that is $74,550. This is called current tax. It's the tax on this year's return, and it's the easy half.

## The other column (later)

```screen
# What leaves this year comes back later
table tight Bear Co., Year 3 | This year | Later
- Book income | $400,000 | 
- @b1 Municipal bond interest | (20,000) | @b1 never
- @b2 Extra tax depreciation | (40,000) | @b2 40,000
- @b3 Warranty, not yet paid | 15,000 | @b3 (15,000)
- @b4 (total) Taxable income | $355,000 | @b4 $25,000
- @b5 (double) Tax, at 21% | $74,550 | @b5 $5,250
eq @b6 $74,550 current + $5,250 deferred | @b7 **= $79,800**
```

Now give the worksheet a second column, for later years. Go down the list again, and ask where each amount went. [b1] The bond interest isn't taxed this year, and it won't be taxed later. It's permanent, so nothing goes here. [b2] The $40,000 of extra depreciation is different. Bear has used up that deduction, so later on, it'll be taxed on $40,000 more. [b3] The warranty is the other way around. Bear will get to deduct it later, so that takes $15,000 off. [b4] The later column comes to $25,000. [b5] And 21% of that is $5,250. This is deferred tax. [b6] Now put the two together. The current part, and the deferred part. [b7] That's $79,800, and it's the number we were looking for.

## Look at the balances (balances)

```screen
# Deferred tax is a change in two balances
table | Start of year | End of year | Change
- @c1 Depreciation gap | $60,000 | $100,000 | 
- @c2 Deferred tax liability | $12,600 | $21,000 | @c2x +$8,400
- @c3 Warranty liability | $20,000 | $35,000 | 
- @c4 Deferred tax asset | $4,200 | $7,350 | @c4x +$3,150
eq @c5 $8,400 | @c6 - $3,150 | @c7 **= $5,250 deferred tax expense**
```

This is Bear's third year, so it already had some deferred taxes when the year began. An exam question might give you those balances, instead of the year's differences. [c1] So here's the depreciation. The total gap went from $60,000 to $100,000. [c2] At 21%, the liability went from $12,600 to $21,000. [c2x] That's up by $8,400. [c3] The warranty liability went from $20,000 to $35,000, [c4] and so the asset went from $4,200 to $7,350. [c4x] Up by $3,150. Now be careful with the signs, because both of them went up. [c5] A bigger liability adds to the expense. [c6] A bigger asset takes away from it. So it's $8,400 minus $3,150, [c7] and that's the same $5,250. Use the change, and never the whole ending balance. The rest of it was recorded in earlier years.

## One entry (entry)

```screen
# One entry records the whole provision
journal December 31, Year 3
- @d4 Dr Income tax expense | 79,800
- @d3 Dr Deferred tax asset | 3,150
- @d1 Cr Income taxes payable | 74,550
- @d2 Cr Deferred tax liability | 8,400
note @d5 Expense is the last line you fill in ;; It is whatever makes the entry balance
```

Now the entry. The expense is on the top line, but fill it in last. [d1] Start with the tax return. Bear owes $74,550, so that's a payable. [d2] The deferred tax liability went up by $8,400, so credit it. [d3] The deferred tax asset went up by $3,150, so debit it. [d4] And the tax expense is whatever's left, $79,800. [d5] That's really how the rules think about it, too. Get the balance sheet right first: what Bear owes now, and what it will owe or save later. The expense just follows.

## Expense is not what it owes (paid)

```screen
# What Bear still owes is another number
stack max=74550 Current tax: $74,550
- @p1 gray 60000 $60,000 ;; Already paid during the year
- @p2 green 14550 $14,550 ;; Payable
table
- @q2 If Bear had paid $80,000 | A receivable of $5,450
- @q3 Its tax expense, either way | $79,800
```

One more thing about that payable. Companies don't wait until the end of the year. They send estimated payments as they go. [p1] Say that Bear has already paid $60,000. [p2] Then at year-end, it only owes the other $14,550. That's the income taxes payable on the balance sheet. [q2] If it had paid $80,000, it would've paid too much, and it would have a receivable of $5,450. [q3] None of this touches the expense, which is still $79,800. So read the last line of a question carefully. Does it want the expense, or what's still payable?

## A quick check (check)

```screen
# Only permanent differences change the total
table Bear Co., Year 3 |
- @k1 Book income | $400,000
- @k2 Municipal bond interest | (20,000)
- @k3 (total) Taxed sooner or later | $380,000
- @k4 (double) Total tax expense, at 21% | $79,800
note @k5 Why it works ;; @k6 Temporary differences only move tax between years
```

Here's a way to check your answer in ten seconds. [k1] Take the book income, [k2] and adjust it for the permanent differences only. [k3] That's $380,000. [k4] Times 21%, and there it is, $79,800. If a question wants only the total expense, this might be all you need. [k5] It works because the temporary differences [k6] only move tax from one year to another. What they take out of one column, they put in the other. That does need the tax rate to stay the same, and we'll get to that in the next video.

## Where the tax goes (intraperiod)

```screen
# Each part of income carries its own tax
statement Bear Co. ;; Income Statement, Year 3
- @m1 Income before income taxes | $400,000
- @m2 Income tax expense | (79,800)
- @m3 (total) Income from continuing operations | 320,200
- @m4 Discontinued operations, net of $10,500 tax | @m4b (39,500)
- @m5 (double) Net income | $280,700
--- @m6
# Other comprehensive income carries its own, too
table A gain on bonds available for sale |
- @m6 Gain, taxed when they are sold | $30,000
- @m8 Deferred tax, at 21% | (6,300)
- @m9 (total) Reported in other comprehensive income | $23,700
note @m7 Intraperiod tax allocation ;; The tax follows whatever caused it
```

Last thing. That $79,800 is only the tax on Bear's continuing operations. [m1] Suppose that in the same year, it also lost $50,000 on a business that it's getting rid of. [m4] That loss saves $10,500 of tax. Where does the saving go? [m2] Not up here, in tax expense. [m3] Continuing operations carry only their own tax. The saving goes with the loss, so the discontinued operations show up as [m4b] $39,500, net of tax. [m5] Then you get to net income. [m6] Other comprehensive income works that way, too. Say that Bear has a $30,000 gain on some bonds that are available for sale. [m8] The $6,300 of deferred tax comes out of the gain, [m9] and never touches income tax expense. [m7] The name for this is intraperiod tax allocation. It just means that the tax follows whatever caused it.

## The whole path (recap)

```screen
# From book income to one entry
recap
- @s1 Current tax | @s1b Taxable income × rate
- @s2 Deferred tax | @s2b Change in the balances
- @s3 Total expense | @s3b Current + deferred
- @s4 Still payable | @s4b Current - payments
```

So here's the whole path. [s1] Current tax [s1b] is taxable income, times the rate. [s2] Deferred tax [s2b] is the change in the liability, minus the change in the asset. [s3] Total expense [s3b] is the two together. [s4] And what's still payable [s4b] is the current tax, minus what's already been paid.

## Your turn (question)

Now you try one from the book. Panda has been sending in its estimated payments, and you need to know whether it gets anything back. Think about which column that depends on. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Panda gets back $16,200
[left 56]
table tight Panda, Year 1 | This year | Later
- @w1 Book income | $400,000 | 
- @w2 Bond interest | (20,000) | @w2 never
- @w3 Depreciation | (100,000) | @w3 100,000
- @w4 (total) Taxable income | $280,000 | $100,000
- @w5 Tax, at 21% | $58,800 | @w8 $21,000
- @w6 Already paid | (75,000) |
- @ok (double) Overpaid | $16,200 |
[right]
answers
- @x1 $0 ;; Uses the total expense
- @x2 $12,000 ;; Taxes the interest
- @ok $16,200
- @x3 $58,800 ;; The current tax
```

A refund depends only on this year's tax return, so work down the first column. [w1] Start with $400,000. [w2] Take out the bond interest. [w3] Take out the extra depreciation. [w4] That's $280,000 of taxable income, [w5] and $58,800 of tax. [w6] But Panda has already paid $75,000. [ok] So it overpaid by $16,200, and that's a receivable. Now the wrong ones. [x1] $0 compares the payments with the total expense. [w8] That includes $21,000 of deferred tax, which Panda doesn't owe yet. [x2] $12,000 forgets to take out the bond interest. [x3] And $58,800 is the tax for the year, before the payments.

## Where to go next (outro)

One worksheet, two columns, and one entry. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you work through a whole year and record the entry. It uses a loss carryforward, so watch the next video before you try it. [next] That's where we'll find out what happens when a deferred tax asset isn't worth what it says, or when Congress changes the rate. [date] See you there.
