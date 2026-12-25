---
number: 2.7
title: Cash flows 2: the indirect method
subtitle: From net income to cash from operations
bear: calculator
strip: Net income | Noncash expenses | Gains and losses | Operating accounts
question: MCQ-FAR-01057
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## A company that made money and ran out of cash (hook)

```screen
# W. T. Grant, a chain of stores
cards
- @price :trending-up: 1973: investors are happy ;; The stock sells for nearly 20 times earnings
- @cash :trending-down: Through 1973: cash is not ;; Operations use more cash than they bring in
- @fail :store: 1975 ;; Bankrupt
--- @gap
eq @gap Net income | is not cash
```

W. T. Grant was a chain of stores, and to investors in 1973, it looked like a healthy one. [price] Investors were paying nearly 20 times earnings for its stock. [cash] But over the years up to then, its operations had used more cash than they brought in. [fail] In 1975, it went bankrupt. [gap] Net income isn't cash, and there's a statement that shows you the difference. [title] In this video, you'll learn to build the part of it that matters most: cash from operations, by the indirect method.

## Why net income and cash differ (why)

```screen
# Three reasons net income is not cash
list numbers
- @r1 Expenses that use no cash ;; Depreciation, amortization, depletion
- @r2 Gains and losses that belong in another section ;; Selling equipment is investing, not operating
- @r3 Timing on the operating accounts ;; Sold but not collected, used but not paid
note @start2 The indirect method ;; Start with net income, then undo each difference.
```

Net income is an accrual number. It counts sales you haven't collected yet, and costs you haven't paid. So how does it get to cash? There are only three kinds of difference. [r1] First, some expenses use no cash at all. Depreciation is the big one. [r2] Second, some gains and losses are in net income, but the cash behind them belongs in another section of the statement. [r3] And third, timing. You made the sale, but the customer hasn't paid. Or you used the supplies, but you haven't paid for them. [start2] The indirect method starts with net income, and undoes those differences one at a time. Almost every company uses it, and it's the one the exam tests most.

## Start with Bear Co. (start)

```screen
strip 1
strip done 1 @ni $180,000
# How much cash came in from operations?
[left 48]
table
- @ni Net income | 180,000
- @l1 Depreciation expense | 45,000
- Amortization of patent | 5,000
- @l2 Gain on sale of equipment | 12,000
- Loss on sale of investment | 8,000
[right]
table
- @l3 Increase in receivables | 25,000
- Decrease in inventory | 15,000
- Increase in payables | 10,000
- Decrease in wages payable | 3,000
- Increase in deferred taxes | 7,000
```

Here's Bear Co. [ni] It earned $180,000 this year. Below that is everything you need, and you'll get a list a lot like this one on the exam. [l1] Two noncash expenses. [l2] A gain, and a loss. [l3] And five balance sheet accounts that went up or down. Notice that the list doesn't tell you which ones to add and which to subtract. That's the whole skill, so let's take the three groups in order.

## Noncash expenses (noncash)

```screen
strip 2
strip done 2 @sum +$50,000
# Add back expenses that used no cash
[left 52]
journal Depreciation
- @entry Dr Depreciation expense | 45,000
- Cr Accumulated depreciation | 45,000
text @nocash ==@nocash+0.6 Cash is nowhere== in this entry
[right]
bridge h=430 max=250 $
- @entry (start) Income | 180
- @dep Depreciation | +45
- @amort Patent | +5
--- @trap
# Depreciation is not a source of cash
stack max=225 Income before depreciation: $225,000
- @trap gray 180 $180,000 ;; Net income
- @trap green 45 $45,000
list
- It was only ==@only subtracted== to reach net income
- @addb So add it back, and you are at $225,000 again
```

Start with depreciation. [entry] Here's the entry. Debit depreciation expense, credit accumulated depreciation. [nocash] Look for cash. It isn't there. The expense brought net income down, but nobody wrote a check. So we put it back. [dep] Add $45,000 for depreciation. [amort] The patent works the same way, so add $5,000 of amortization. [sum] That's $50,000 so far. [trap] Now, one thing the exam likes to test. Depreciation is not a source of cash. A company can't raise money by depreciating faster. [only] We add it back only because it was subtracted in the first place. [addb] Before depreciation, Bear had $225,000 of income. Adding back the $45,000 just gets us there again.

## Gains and losses (gains)

```screen
strip 3
strip done 3 @sum -$4,000
# Take gains out, and put losses back
[left 50]
table The equipment
- @book Book value | $30,000
- @sold Sold for | $42,000
- @gain (total) Gain | $12,000
list
- @inv **Investing** shows ==@whole all $42,000==
- @twice Left in, the gain counts **twice**
[right]
bridge h=430 max=250 $
- @start0 (start) So far | 230
- @minus Gain | -12
- @plus Loss | +8
```

Next, gains and losses. [start0] We're at $230,000. Bear Co. has a $12,000 gain on some equipment. [book] Say that the equipment had a book value of $30,000, [sold] and Bear sold it for $42,000. [gain] The difference is the $12,000 gain, and it's sitting in net income. [inv] But selling equipment is an investing activity. The investing section shows the cash that came in, and that's [whole] the whole $42,000, gain included. [twice] So if you leave the gain in net income, you count that $12,000 twice. [minus] Take it out. Subtract the gain. [plus] A loss is the mirror image. It lowered net income, and the cash from the sale is in investing, so add the $8,000 back. [sum] Together, that's minus $4,000. Subtract gains, add losses.

## Operating accounts (accounts)

```screen
strip 4
# When receivables go up, cash is stuck
stack max=100 An example: $100,000 of sales on account
- @sales gray 75 $75,000 ;; Collected
- @stuck green 25 $25,000 ;; Still owed
list
- @inni All $100,000 is in **net income**
- @only Only $75,000 came in as **cash**
- @sub So subtract the ==@subhl $25,000 increase== in receivables
--- @rule
# Two rules cover every operating account
table Account | <Goes up | <Goes down
- @asset Current asset ;; Receivables, inventory, prepaids | < @assetup **Subtract** ;; Cash is tied up | < @assetdown **Add** ;; Cash is freed
- @liab Current liability ;; Payables, wages, taxes | < @liabup **Add** ;; You have not paid yet | < @liabdown **Subtract** ;; You paid more than you used
note @short The short version ;; Assets move against cash. Liabilities move with it.
--- @five
strip done 4 @five5 +$4,000
# Bear Co.'s five accounts
table Account | Change | Effect on cash
- @a1 Accounts receivable | Up 25,000 | @b1! (25,000)
- @a2 Inventory | Down 15,000 | @b2! 15,000
- @a3 Accounts payable | Up 10,000 | @b3! 10,000
- @a4 Wages payable | Down 3,000 | @b4! (3,000)
- @a5 Deferred tax liability | Up 7,000 | @b5! 7,000
- (total) @five5 Total | | 4,000
```

The last group is the one people mix up, so let's slow down. Bear's receivables went up by $25,000. What does that do to cash? [sales] Suppose Bear sold $100,000 on account and collected $75,000 of it. [stuck] The other $25,000 is still owed. [inni] All $100,000 is in net income. [only] But only $75,000 showed up in the bank. [sub] So we have to [subhl] subtract the $25,000 increase. [rule] That logic gives you two rules. [asset] For a current asset, [assetup] an increase is subtracted, because cash is tied up in it. [assetdown] A decrease is added. [liab] A current liability goes the other way. [liabup] If payables went up, you used something and haven't paid for it, so add the increase. [liabdown] If they went down, you paid off more than you used, so subtract. [short] In short, assets move against cash, and liabilities move with it. [five] Now run through Bear's five accounts. Say the answer before I do. [a1] Receivables are up. [b1] Asset, up, subtract $25,000. [a2] Inventory is down. [b2] Asset, down, add $15,000. [a3] Accounts payable, up. [b3] Liability, up, add $10,000. [a4] Wages payable, down. [b4] Subtract $3,000. [a5] And the deferred tax liability went up. [b5] It isn't a current liability, but the same rule works: Bear recorded tax expense that it hasn't paid yet, so add $7,000. [five5] The five accounts add up to $4,000.

## The finished section (finish)

```screen
# From $180,000 of net income to $230,000
bridge h=380 max=250 min=100 $
- @go (start) Net income | 180
- @g1 Noncash expenses | +50
- @g3 Gains and losses | -4
- @g5 Operating accounts | +4
- @done (total) Operating cash | 230
small @go In thousands of dollars. The bars start at $100.
--- @stmt
statement Bear Co. ;; Cash flows from operating activities
- (hl@brk) Net income | $180,000
- Depreciation and amortization | 50,000
- Gain on sale of equipment | (12,000)
- Loss on sale of investment | 8,000
- Increase in accounts receivable | (25,000)
- Decrease in inventory | 15,000
- Increase in accounts payable | 10,000
- Decrease in wages payable | (3,000)
- Increase in deferred tax liability | 7,000
- (double) (hl@total) Net cash provided by operating activities | $230,000
```

Put it all together. [go] Start with net income of $180,000. [g1] Add depreciation, and the patent. [g3] Take out the gain, and put back the loss. [g5] Receivables up, subtract. Inventory down, add. Payables up, add. Wages payable down, subtract. Deferred taxes up, add. [done] And you land on $230,000. [stmt] Here it is the way it's printed on the statement. [total] Net cash provided by operating activities, $230,000. [brk] Bear brought in $50,000 more cash than it earned, and this section tells the reader exactly why.

## Two traps (traps)

```screen
# Two items that do not belong in this section
buckets
- @t1 Dividends paid ;; In the question to distract you
  - @t1a Dividends **paid** are a financing outflow
  - @t1b They never go through net income, so there is nothing to undo
- @t2 A payable for equipment ;; Hiding inside accounts payable
  - @t2a Bear owes a vendor for a new machine
  - @t2b That is not an operating payable, so leave its change out
```

Two traps before you try one. [t1] The first is dividends paid. They'll often be on the list, just to see if you use them. [t1a] Dividends paid are a financing outflow. [t1b] They were never in net income, so there's nothing to undo. Leave them out. [t2] The second is a payable for equipment. [t2a] If part of the increase in accounts payable is owed for a new machine, [t2b] that part isn't operating. Take it out of the change before you use it.

## The whole thing on one screen (recap)

```screen
# Net income to cash from operations
recap
- @r1 Start with net income | @r1 The accrual number
- @r2 Noncash expenses | @r2b **Add back**
- @r3 Gains and losses | @r3b **Subtract gains**, **add losses**
- @r4 Current assets | @r4b Up: **subtract**. Down: **add**
- @r5 Current liabilities | @r5b Up: **add**. Down: **subtract**
```

Here's the method on one screen. [r1] Start with net income. [r2] Noncash expenses, [r2b] add them back. [r3] Gains and losses: [r3b] subtract gains, add losses. [r4] Current assets: [r4b] up means subtract, down means add. [r5] Current liabilities: [r5b] up means add, down means subtract.

## Your turn (question)

Now you try one. This question is from the book. Grizzly Inc. forgot to record some depreciation. Work out what happens to net income when it does, and then follow that down to cash. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grizzly: income falls, and cash does not move
[left 52]
journal Depreciation
- @j Dr Depreciation expense | 15,000
- @j Cr Accumulated depreciation | 15,000
table The effect on |
- @s1 Net income | ($15,000)
- @s2 Depreciation, added back | 15,000
- @s3 (total) Operating cash | $0
[right]
answers
- @w1 Decrease of $15,000; decrease of $15,000 ;; Treats it as a payment
- @ok Decrease of $15,000; no effect
- @w2 Decrease of $15,000; increase of $15,000 ;; Treats it as a source of cash
- @w3 No effect; no effect ;; It is still an expense
```

Start with the entry that Grizzly missed. [j] Debit depreciation expense, credit accumulated depreciation. There's no cash in it, so you could stop right there: cash from operations can't change. But let's see how the indirect method gets to the same place. [s1] The extra expense lowers net income by $15,000. [s2] Then you add back the same $15,000, because it used no cash. [s3] Together, that's zero. [ok] So net income goes down, and operating cash doesn't move. Now the wrong answers. [w1] The first one takes cash down with income, as if somebody had written a check. [w2] The third one sees the bigger number being added back, and thinks that cash went up. It forgets that the line it starts from is lower by the same amount. Depreciation is never a source of cash. [w3] And the last one says that nothing changes at all. It uses no cash, but it's still an expense, so net income goes down.

## Where to go next (outro)

That's the operating section by the indirect method. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this exact skill. [next] In the next video, we'll build all three sections, starting from nothing but two balance sheets. [date] See you there.
