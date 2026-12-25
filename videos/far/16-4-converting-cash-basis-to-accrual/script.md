---
number: 16.4
title: Converting cash basis // to accrual
subtitle: Find the missing figure in a T account
bear: books
links: Modified Cash Basis: the chapter, practice questions, and a simulation
---

## Where did $12,000 go? (hook)

```screen
# One year, two profits
table Sloth Security, Year 2 | Its own books | For the bank
- @b1 Cash from customers | $300,000
- @b2 Cash paid out | (188,000)
- (total) @b3 Profit | $112,000 | @bank **$100,000**
big @q Where did the other $12,000 go?
```

Sloth Security puts in alarms and watches over them. Its bookkeeping is simple. [b1] When cash comes in, it's revenue. [b2] When cash goes out, it's an expense. [b3] And this year, that says Sloth made $112,000. But the bank wants the same year on the accrual basis, and there, [bank] the profit is $100,000. Nobody stole anything, and the cash is all there. [q] So where did the other $12,000 go? [title] In this video, you'll turn cash records into accrual numbers. You'll use one tool for every account, and then a shortcut for the exam.

## Cash and earning are different days (idea)

```screen
# Some cash is for last year's work
stack @c0 max=305 Cash collected in Year 2: $250,000 ;; $40,000 was for Year 1
- @c1 gray 40 $40,000
- @c2 green 210 $210,000
stack @rv max=305 Revenue earned in Year 2: $265,000 ;; $55,000 is still owed
- (hatch) @e0 40
- @e1 green 210 $210,000
- @e2 green 55 $55,000
```

Start with the alarms. Sloth puts one in, sends a bill, and gets paid later. In Year 2, it collected [c0] $250,000. But when the year began, customers already owed it $40,000 for work from Year 1. [c1] So $40,000 of that cash paid for last year's work. [c2] Only $210,000 was for this year's. [rv] Now, the revenue. Accrual accounting asks what Sloth earned in Year 2, no matter when it got paid. [e0] The old $40,000 is out. [e1] The $210,000 is in. [e2] And so is the $55,000 that customers still owe for this year's alarms. That's $265,000. It earned more than it collected.

## Let a T account find it (receivable)

```screen
# Accounts receivable holds the missing number
[left 56]
tacct @ar Accounts receivable
- @a1 left Beginning | 40,000
- @a4 left Revenue | ==@a5 265,000==
- @a3 right Cash | 250,000
- @a2 left (total) Ending | 55,000
[right]
table Work backward |
- @w1 It ended at | $55,000
- @w2 Cash collected | + 250,000
- @w3 It began with | - 40,000
- (total) @a5 Revenue | $265,000
--- @off
# A write-off leaves the account too
tacct Accounts receivable
- @off left Beginning | 40,000
- @o3 left Revenue | ==@o3 269,000==
- @off right Cash | 250,000
- @o2 right Written off | 4,000
- @off left (total) Ending | 55,000
text @gross Use the balances before any allowance for credit losses.
```

You won't want to draw bars on the exam, so here's the tool. [ar] Take the account that sits between the cash and the revenue. For alarms, that's accounts receivable. Now fill in what you know. [a1] It began at $40,000. [a2] It ended at $55,000. [a3] Cash collected takes it down, on the right. [a4] Only one thing is missing, and that's what took it up: revenue. So solve for it. [w1] It ended at 55, [w2] even though 250 went out. That's 305 that must have been there. [w3] It began with 40. [a5] So $265,000 came in. The same answer as the bars. And here's why I like this more than a formula. [off] Suppose that Sloth also gave up on some customers, [o2] and wrote off $4,000. Put it on the right, because it left the account. [o3] Now revenue has to be $269,000. That $4,000 was earned. It just never turned into cash. [gross] This only works with the receivables before any allowance.

## Cash that comes too early (unearned)

```screen
# Paid in advance is not earned yet
[left 56]
tacct Unearned revenue
- @u1 right Beginning | 10,000
- @u2 right Cash | 50,000
- @u4 left Revenue | ==@u4 44,000==
- @u3 right (total) Ending | 16,000
[right]
table Revenue in Year 2 |
- @t1 Alarms | $265,000
- @t2 Monitoring | 44,000
- (total) @t3 Accrual | $309,000
- (quiet) @t4 Cash collected | 300,000
```

Sloth also watches the alarms, and customers pay for that in advance. So the account in the middle is a liability, unearned revenue. [u1] It began at $10,000. [u2] Sloth collected another $50,000, and since a liability goes up on the right, that's where it goes. [u3] At the end of the year, $16,000 still wasn't earned. So what left the account? [u4] $44,000. That's the revenue. [t1] Add it to the $265,000 from alarms, [t2] [t3] and Sloth's accrual revenue is $309,000. [t4] It only collected $300,000.

## Expenses work the same way (expenses)

```screen
# Owed at the end, or paid too early
[left 50]
tacct Wages payable
- @p1 right Beginning | 9,000
- @p2 left Cash | 84,000
- @p4 right Expense | ==@p4 89,000==
- @p3 right (total) Ending | 14,000
[right]
tacct @pr Prepaid rent
- @r1 left Beginning | 6,000
- @r2 left Cash | 24,000
- @r4 right Used | ==@r4 28,000==
- @r3 left (total) Ending | 2,000
```

Now the expenses. For wages, the account in the middle is wages payable. [p1] Sloth owed $9,000 when the year began. [p2] It paid $84,000. [p3] And it owed $14,000 at the end. [p4] So the expense was $89,000. That's $5,000 more than it paid, because it fell further behind. [pr] For rent, it's the other way around. Sloth pays that early, so the account is an asset, prepaid rent. [r1] It began with $6,000. [r2] It paid $24,000 more. [r3] And at the end, only $2,000 was left. [r4] So it used up $28,000. Part of this year's rent had been paid the year before.

## Cost of goods sold takes two steps (cogs)

```screen
# First purchases, then cost of goods sold
[left 50]
tacct @ap Accounts payable
- @g1 right Beginning | 12,000
- @g2 left Cash | 80,000
- @g4 right Purchases | 88,000
- @g3 right (total) Ending | 20,000
[right]
tacct Inventory
- @i1 left Beginning | 30,000
- @i2 left Purchases | 88,000
- @i4 right Sold | ==@i4 92,000==
- @i3 left (total) Ending | 26,000
```

There's one expense that needs two accounts. Sloth buys the alarms from suppliers, and it paid them [g2] $80,000. But the expense is the cost of the alarms that it sold. So first, how much did it buy? [ap] Look at accounts payable. [g1] It began at 12, Sloth paid 80, [g3] and it ended at 20. [g4] So it bought $88,000 of alarms. Now, run that through inventory. [i1] It began with 30. [i2] The purchases came in, 88. [i3] At the end, there was 26 left on the shelf. [i4] So $92,000 of alarms went out the door. A common wrong answer stops after the first step, or skips it and starts from the cash.

## The shortcut (shortcut)

```screen
# Assets up, add. Liabilities up, subtract.
[left 50]
table Change in each asset |
- @s1 Accounts receivable | 15,000
- @s2 Prepaid rent | (4,000)
- @s3 Inventory | (4,000)
- (total) @sa Add | $7,000
[right]
table Change in each liability |
- @s4 Unearned revenue | 6,000
- @s5 Wages payable | 5,000
- @s6 Accounts payable | 8,000
- (total) @sl Subtract | $19,000
[full]
eq @s0 $112,000 cash basis | @sa + $7,000 | @sl - $19,000 | @s7 **= $100,000 accrual**
--- @went
# The missing $12,000 is timing
table
- @z1 Cash for work not done yet | ($6,000)
- @z2 Wages and alarms not paid for yet | (13,000)
- @z3 Rent and alarms from last year | (8,000)
- @z4 Revenue not collected yet | 15,000
- (total) @z5 Less than the cash basis | ($12,000)
text @dep A truck deducted when paid? Add it back, and subtract depreciation.
```

Sometimes, a question only wants net income. Then you don't need any of those T accounts. [s0] Start with the cash basis profit, and look at how each balance changed. Assets first. [s1] Receivables went up by $15,000, which means that Sloth earned more than it collected. So add that. [s2] Prepaid rent went down by four, [s3] and so did inventory. Sloth used up things that it paid for last year, so subtract those. [sa] That's $7,000 to add. Liabilities are the opposite. When they go up, subtract. [s4] Unearned revenue went up by six, [s5] wages payable by five, [s6] and accounts payable by eight. [sl] Take off $19,000. [s7] And you get $100,000, the bank's number. [went] So where did the $12,000 go? [z1] $6,000 was cash for work that Sloth hasn't done yet. [z2] $13,000 was wages and alarms that it hasn't paid for. [z3] $8,000 was rent and alarms left over from last year. [z4] And going the other way, $15,000 was earned, but not collected. [z5] It's all timing. [dep] There's one more thing to check. If the cash figure deducted a new truck, add that back, and subtract the year's depreciation instead.

## The whole thing on one screen (recap)

```screen
# Pick the account in the middle, and solve
recap
- @r1 Revenue, billed | @r1 Accounts receivable
- @r2 Revenue, paid in advance | @r2 Unearned revenue
- @r3 Expenses | @r3 Accrued liabilities, or prepaids
- @r4 Cost of goods sold | @r4 Accounts payable, then inventory
- @r5 Net income only | @r5 The change in each balance
```

So here's the method. Pick the account that sits between the cash and the number you want, fill in what you know, and solve for the rest. [r1] For revenue that you bill, that's accounts receivable. [r2] For cash that you get in advance, it's unearned revenue. [r3] For expenses, it's what you owe, or what you've prepaid. [r4] Cost of goods sold takes two, payables and then inventory. [r5] And if you only need net income, use the changes.

## Your turn (question)

Now you try one from the book. Panda Industries wants operating expenses for Year 2. There are three accounts in the table, and one of them has nothing to do with expenses. Watch which way the other two moved. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Both changes take the expense down
[left 57]
table | Year 2
- @n1 Cash paid | $420,000
- @n2 Accrued expenses, down | (8,000)
- @n3 Prepaid expenses, up | (6,000)
- (double) @ok Operating expenses | $406,000
- (quiet) @n4 Accounts receivable | Not used
[right]
answers
- @ok $406,000
- @x1 $418,000 ;; Adds the change in prepaids
- @x2 $420,000 ;; The cash paid, unchanged
- @x3 $422,000 ;; Adds the change in accrued expenses
```

Here it is. [n1] Panda paid $420,000. [n2] Accrued expenses went down, from 26,000 to 18,000. So $8,000 of that cash paid off last year's bills. It isn't a Year 2 expense. Take it out. [n3] Prepaid expenses went up, from 9,000 to 15,000. So $6,000 more was paid for next year. Take that out too. [ok] The expense is $406,000. [n4] And the receivables? They'd matter for revenue, but nobody asked about revenue. [x1] $418,000 goes the wrong way on the prepaids. [x2] $420,000 is just the cash. [x3] And $422,000 goes the wrong way on the accrued expenses. If you mix up the signs, draw the T account. It won't let you.

## Where to go next (outro)

That's how you get from cash to accrual. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we'll look at companies that never make that switch, and what they have to call their statements instead. [date] See you there.
