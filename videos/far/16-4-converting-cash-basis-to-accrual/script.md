---
number: 16.4
title: Converting cash basis // to accrual
subtitle: One year, two profits
bear: books
voice: Gillian
spoken: shine
links: Modified Cash Basis: the chapter, practice questions, and a simulation
---

## Two profits for one year (hook)

```screen
# When does __@ti1 money count__?
buckets h=240
- @h0 ![cash-box] Cash basis
  - @h1 Revenue when money __@h1b comes in__
  - @h2 Expense when money __@h2b goes out__
- @h4 ![alarm-install] __@h6 Accrual basis__
  - @h3 Revenue when the work __@h4b* is done__
  - @h5 Expense when it __@h5b* is used up__
--- @gv
# The U.S. government __@ti2 reports both__
[left 36]
image government 1:1 w=460
[right]
table __@v0 Fiscal year 2025__ |
- @v1 Budget deficit, mostly cash | ((@v1b=black $1.78 trillion))
- @v2 Net operating cost, accrual | ((@v2b=black $2.09 trillion))
text @v3 The biggest difference is mostly benefits // __@v3b* promised but not paid yet__
small U.S. Department of the Treasury, Financial // Report of the United States Government, // fiscal year 2025
```

There are two ways to count a year's profit: [h0] the cash basis, [h4] and the accrual basis. With the cash basis, a business only looks at [ti1] when money moves. [h1] Money [h1b] comes in, and that's revenue. [h2] Money [h2b] goes out, and that's an expense. It's simple, so a lot of small businesses do it. [h6] The accrual basis looks at the work instead. [h3] Revenue counts when [h4b] the work is done, [h5] and a cost counts when [h5b] it's used up. [gv] The two can be far apart, and the U.S. government [ti2] reports both. [v0] For the year that ended in September 2025, [v1] the budget deficit, which is mostly counted in cash, was [v1b] $1.78 trillion. [v2] Its accrual number for the same year was a net cost of [v2b] $2.09 trillion. [v3] The biggest difference is mostly [v3b] benefits that were promised, but not paid yet. [title] In this video, we'll take one small business and turn its cash numbers into accrual numbers. We'll look at [balances] what to ask for, and then fix [receivable writeoff unearned] its revenue, and [expenses goods] its costs. We'll do [shortcut] the whole thing again in one step. And we'll end with [truck equity] two places where people slip.

## What do you need to know? (balances)

```screen
# Sloth Security __@ti1 puts in alarms__
[left 38]
image alarm-install 1:1 w=500
[right]
table Its own books, Year 2 |
- @s1 Cash from customers | $300,000
- @s2 Cash paid out | (188,000)
- (total) @s3 Profit | ((@s3b=black $112,000))
text @s4 The bank wants __@s4b* accrual numbers__
--- @tw
# Cash can come __@ti2 at the wrong time__
cards h=230
- @c1 ![late-envelope] __@c1b Late__ ;; For last year's work
- @c2 ![calendar] __@c2b Early__ ;; For next year's work
- @c3 ![bills] __@c3b Not yet__ ;; Bills that are // still waiting
--- @bs
# The answer is in __@ti3 two balance sheets__
table | __@b4 January 1__ | __@b5 December 31__
- @b1 Accounts receivable | $40,000 | $55,000
- @b6 Prepaid rent | 6,000 | 2,000
- @b7 Inventory | 30,000 | 26,000
- @b2 Unearned revenue | 10,000 | 16,000
- @b8 Wages payable | 9,000 | 14,000
- @b9 Accounts payable | 12,000 | 20,000
```

This is Sloth Security. It [ti1] puts in alarms, and then it watches the buildings. [s1] In Year 2, it collected $300,000, [s2] and it paid out $188,000. [s3] So its own books show a profit of [s3b] $112,000. [s4] But it's asking for a loan, and the bank wants [s4b] accrual numbers. [tw] Why would those be different? Because cash can come [ti2] at the wrong time. [c1] Some of it comes [c1b] late, for work that was done last year. [c2] Some comes [c2b] early, for work that will be done next year. [c3] And some hasn't moved [c3b] yet, like bills that are waiting on the desk. [bs] To find all that, you need [ti3] two balance sheets: one from [b4] the first day of the year, and one from [b5] the last. First come the assets that aren't cash: [b1] what customers owe, [b6] the rent that's paid in advance, [b7] and the alarms on the shelf. Then the liabilities: [b2] work that's paid for, but not done yet, [b8] wages, [b9] and the suppliers' bills. Each line will fix one number.

## Revenue that is still owed (receivable)

```screen
# Which cash is __@ti1 from Year 2's work__?
stack max=305 Cash collected for alarms: __@c9 $250,000__
- @c0 gray 40 $40,000 ;; __@c0b=yellow For Year 1__
- @c5 green 210 $210,000 ;; For Year 2
text @c5 Take out Year 1's part, and __@c5b* $210,000__ is for Year 2
--- @e0
# Some of Year 2's work is __@ti4 still owed__
stack max=305 Cash collected for alarms: $250,000
- @c0 gray 40 $40,000 ;; For Year 1
- @c5 green 210 $210,000 ;; For Year 2
stack max=305 Revenue in Year 2: __@rvb* $265,000__
- (hatch) @e0 40
- @e1 green 210 $210,000 ;; Collected
- @e2 green 55 $55,000 ;; __@e2b Still owed__
--- @ta
# Put it in a T account, and __@ti2 solve for revenue__
[left 56]
tacct Accounts receivable
- @a1 left Beginning | 40,000
- @a4 left Revenue | __@a5* 265,000__
- @a3 right Cash | 250,000
- @a2 left (total) Ending | 55,000
[right]
table Work backward |
- @w1 It ended at | 55,000
- @w2 Add the cash | 250,000
- @w3 Less: it began at | (40,000)
- (total) @a5 Revenue | $265,000
--- @ow
# The question may go __@ti3 the other way__
[left 56]
tacct Accounts receivable
- @x5 left Beginning | 40,000
- @x6 left Revenue | 265,000
- @x8 right Cash | __@x8b* 250,000__
- @x7 left (total) Ending | 55,000
[right]
list plain
- @x9 The same account, but // __@x9b another number // is missing__
```

Start with the alarms. In Year 2, customers paid [c9] $250,000 for them. [ti1] But which year were they for? [c0] The first $40,000 was [c0b] for alarms that went in last year. That's Year 1's revenue. [c5] So [c5b] $210,000 was for Year 2. [e0] [e1] But that's [ti4] not all of Year 2's work. [e2] On December 31, customers [e2b] still owed $55,000. So the revenue for the year is [rvb] $265,000. [ta] A T account does this work for you, because you can [ti2] solve for the missing number. [a1] Accounts receivable began at 40,000, [a2] and ended at 55,000. [a3] When customers paid, 250,000 came out. [a4] So what went in? Work backward. [w1] Take the 55,000 at the end, [w2] add the cash, [w3] and take off what was there at the start. [a5] That's 265,000. [ow] And if a question goes [ti3] the other way, nothing changes. Say that it gives you the revenue, and asks for the cash. [x5] Start at 40,000, [x6] add the 265,000 of revenue, [x7] and end at 55,000. [x8] So [x8b] 250,000 came out. [x9] It's the same account, [x9b] with another number missing.

## A customer who never paid (writeoff)

```screen
# What if one customer __@ti1=yellow never paid__?
[left 38]
image closed-store 1:1 w=500
[right]
list plain
- @o6 It closed its store
- @o7 It still owed __@o7b $4,000__
- @o8 So Sloth Security // __@o8b* writes that off__
--- @o0
# The write-off __@ti3 comes out, too__
[left 56]
tacct Accounts receivable
- @o0 left Beginning | 40,000
- @o4 left Revenue | __@o4b* 269,000__
- @o1 right Cash | 250,000
- @o2 right Written off | __@o3 4,000__
- @o0 left (total) Ending | 55,000
[right]
text @o5 Sloth Security // did the work, so // __@o5b* it earned the revenue__
--- @tr
# The write-off is __@ti2=yellow not the expense__
table Credit losses |
- @r2 Written off | $4,000
- @r3 The allowance went up, // __@r3b from $3,000 to $5,000__ | 2,000
- (total) @r4 Credit loss expense | ((@r4b $6,000))
text @r1 And for revenue, use receivables // __@r1b* before the allowance__
```

Now change one thing. Say that one customer [o6] closed its store, and [ti1] never paid [o7] the [o7b] $4,000 that it owed. [o8] Sloth [o8b] wrote that off. [o0] What does the T account do? [o1] The cash still comes out on the right. [o2] But [ti3] so does [o3] the write-off, because nobody owes that money anymore. [o4] Two amounts came out, so more had to go in: [o4b] $269,000. That makes sense. [o5] Sloth did the work, so [o5b] it earned the revenue. It just never got the cash. [tr] And be careful: that write-off [ti2] isn't the expense for the year. [r2] The expense is what was written off, [r3] plus any increase in the allowance, which is the part that Sloth doesn't expect to collect. If that went [r3b] from $3,000 to $5,000, [r4] the expense is [r4b] $6,000. [r1] For revenue, use the receivables [r1b] before you take off the allowance.

## Money for work not done yet (unearned)

```screen
# Sloth Security also __@ti3 watches buildings__
[left 38]
image alarm-watch 1:1 w=500
[right]
list plain
- @m6 Customers pay __@m6b* before the work is done__
--- @m0
# A customer pays for a year __@ti1 on October 1__
blocks 12 ;; October | September
- @m1 green 3
- @m2 gray 9
list plain
- @m3 It pays __@m3b $480__ for 12 months
- @m4 Earned by December 31: __@m4b* $120__
- @m5 Not earned yet: __@m5b=yellow* $360__
- @m7 That is a liability, called __@m7b* unearned revenue__
--- @ut
# The same T account, __@ti2 turned around__
[left 56]
tacct Unearned revenue
- @u1 right Beginning | 10,000
- @u2 right Cash | 50,000
- @u4 left Revenue | __@u4b* 44,000__
- @u3 right (total) Ending | 16,000
[right]
table Revenue in Year 2 |
- @t1 Alarms | $265,000
- @t2 Watching | 44,000
- (total) @t3 Accrual | ((@t3b $309,000))
- (quiet) @t4 Cash collected | 300,000
```

Let's go back to a year with no write-off, and look at the other work: [ti3] watching buildings. [m6] For that, customers pay [m6b] in advance. [m0] Say that one pays [ti1] on October 1, [m3] [m3b] $480 for twelve months. [m1] By December 31, Sloth has watched the building for three of them, [m4] so it has earned [m4b] $120. [m2] The other nine months are next year's work, [m5] so [m5b] $360 isn't revenue yet. [m7] It's a liability, called [m7b] unearned revenue. [ut] For all of these customers, use a T account again, [ti2] turned around, because this one is a liability. [u1] It began at 10,000. [u2] Customers paid 50,000 in the year. [u3] It ended at 16,000. [u4] So [u4b] 44,000 was earned. [t1] Now put the two kinds of revenue together, [t2] [t3] and that's [t3b] $309,000, [t4] when only 300,000 came in.

## Wages and rent (expenses)

```screen
# Wages: __@ti1 some of them are still owed__
[left 38]
image pay-stubs 1:1 w=440
[right]
tacct Wages payable
- @p1 right Beginning | 9,000
- @p2 left Cash | 84,000
- @p4 right Expense | __@p4b* 89,000__
- @p3 right (total) Ending | 14,000
--- @re
# Rent: __@ti2 some was paid in advance__
[left 42]
image landlord 3:2 w=600
[right]
tacct Prepaid rent
- @q1 left Beginning | 6,000
- @q2 left Cash | 24,000
- @q4 right Expense | __@q4b* 28,000__
- @q3 left (total) Ending | 2,000
--- @al
# Every account __@ti3 works the same way__
[left 36]
image magnifier 1:1 w=420
[right]
list numbers
- @f1 Fill in __@f1b the beginning__ and __@f1c the ending__
- @f2 Fill in __@f2b the cash__
- @f3 Solve for __@f3b* the number that is missing__
text @f4 No need to remember // __@f4b when to add or subtract__
```

The costs work the same way. Take the wages. [p1] Sloth owed its people 9,000 at the start of the year, [p2] and it paid them 84,000. [p3] But at the end, [ti1] it owed them 14,000. [p4] So the wages for the year's work were [p4b] 89,000, even though less was paid. [re] For the rent, it's the other way around. [ti2] Some was paid in advance. [q1] At the start, 6,000 was already paid. [q2] Sloth paid 24,000 more, [q3] and at the end, only 2,000 was left. [q4] So it used up [q4b] 28,000 of rent. [al] By now, you can see that every one of these accounts [ti3] works the same way. [f1] Fill in [f1b] the beginning and [f1c] the ending, [f2] and then [f2b] the cash. [f3] The number that's [f3b] missing is the one that you want. [f4] You don't have to remember [f4b] when to add and when to subtract.

## The cost of the alarms (goods)

```screen
# Cost of goods sold __@ti1 takes two steps__
cards h=220
- @g1 ![invoice] __@g1b What did it buy?__ ;; Accounts payable
- @g2 ![packages] __@g2b What did it sell?__ ;; Inventory
--- @st
# Step one: __@ti2 what did it buy__?
[left 38]
image invoice 1:1 w=440
[right]
tacct Accounts payable
- @k1 right Beginning | 12,000
- @k2 left Cash | 80,000
- @k4 right Purchases | __@k4b* 88,000__
- @k3 right (total) Ending | 20,000
--- @s2
# Step two: __@ti3 what did it sell__?
[left 38]
image packages 1:1 w=440
[right]
tacct Inventory
- @i1 left Beginning | 30,000
- @i2 left Purchases | __@i2b* 88,000__
- @i4 right Sold | __@i4b* 92,000__
- @i3 left (total) Ending | 26,000
text @i5 Payables and inventory in one question: // __@i5b* do two steps__
```

The alarms themselves are harder, because the cost of goods sold [ti1] takes two steps. [g1] First, [g1b] what did it buy? That's in accounts payable. [g2] Then, [g2b] what did it sell? That's in inventory. [st] So in step one, look for [ti2] what it bought. [k1] Sloth owed its suppliers 12,000, [k2] paid them 80,000, [k3] and ended up owing 20,000. [k4] So it bought [k4b] 88,000 worth of alarms. [s2] Now take that number to step two. [i1] Inventory began at 30,000. [i2] The purchases [i2b] went in. [i3] 26,000 is still on the shelf, [i4] so the alarms that it [ti3] sold had cost it [i4b] 92,000. [i5] If a question gives you both payables and inventory, that's your sign: [i5b] do two steps.

## The whole thing in one step (shortcut)

```screen
# Now the bank __@ti1 gets its numbers__
statement Sloth Security ;; Income statement, Year 2 | Accrual
- @n1 Revenue | $309,000
- @n2 Cost of goods sold | (92,000)
- @n3 Wages | (89,000)
- @n4 Rent | (28,000)
- (total) @n5 Net income | ((@n5b $100,000))
text @n6 The cash basis said __@n6b=yellow $112,000__
--- @ru
# The shortcut: __@ti2 look at the changes__
buckets h=200
- @x1 ![assets] Assets
  - @x1 Went up: __@x1b* add__
  - @x2 Went down: __@x2b=yellow subtract__
- @x3 ![bills] Liabilities
  - @x3 Went up: __@x3b=yellow* subtract__
  - @x4 Went down: __@x4b add__
--- @br
# From cash to accrual, __@ti3 line by line__
bridge h=430 max=140 $
- @y0 (start) Cash // basis | 112
- @y1 Customers // owe | +15
- @y2 Prepaid // rent | -4
- @y3 Alarms // in stock | -4
- @y4 Paid in // advance | -6
- @y5 Wages // owed | -5
- @y6 Bills // owed | -8
- @y7 (total) Accrual // basis | ((@y7b 100))
small In thousands of dollars
--- @kw
# Only fix __@ti4* what the cash number got wrong__
[left 38]
image packages 1:1 w=440
[right]
list plain
- @k6 Alarms are an expense when __@k6b paid for__: // __@k6c* fix inventory and accounts payable__
- @k7 Alarms are an expense when __@k7b sold__: // __@k7c=yellow* leave both alone__
```

So here's the income statement that [ti1] the bank wanted. [n1] Revenue of $309,000. [n2] Take off the alarms, [n3] the wages, [n4] and the rent, [n5] and net income is [n5b] $100,000. [n6] The cash books said [n6b] $112,000. [ru] If a question only wants net income, there's a shortcut. You don't need any T accounts. Just [ti2] look at how each balance changed. [x1] If an asset went up, [x1b] add the change, because you have more than your cash shows. [x2] If it went down, [x2b] subtract. [x3] If a liability went up, [x3b] subtract, because you owe more than your cash shows. [x4] If it went down, [x4b] add. [br] Try it, [ti3] line by line. [y0] Start with 112,000. [y1] Receivables went up by 15,000, so add. [y2] Prepaid rent went down by 4,000, [y3] and so did inventory, so subtract both. [y4] The liabilities all went up: 6,000, [y5] 5,000, [y6] and 8,000. [y7] And you land on [y7b] 100,000 again. [kw] One warning, though. Only fix [ti4] what the cash number got wrong. [k6] Sloth's books count alarms as an expense when they're [k6b] paid for, so [k6c] we fixed inventory and accounts payable. [k7] If its books already waited until the alarms were [k7b] sold, we'd [k7c] leave both of those alone.

## Slip one: the truck (truck)

```screen
# What if it also __@ti1 bought a truck__?
[left 40]
image delivery-truck 1:1 w=500
[right]
table A $30,000 truck, 5 years |
- @z1 Cash basis expense | ((@z1b=black $30,000))
- @z2 Accrual expense | ((@z2b $6,000))
--- @z0
# So there are __@ti3 two more steps__
stack max=30 The truck's price: $30,000
- @z5 green 6 $6,000 ;; __@z5b Used up__ in Year 2
- @z6 gray 24 $24,000 ;; __@z6b Still an asset__
list numbers
- @z3 Add back __@z3b* the whole price__
- @z4 Subtract __@z4b* one year's depreciation__
--- @tb
# Then make __@ti2 the same changes as before__
bridge h=430 max=125 $
- @a6 (start) Cash // basis | 82
- @a7 The truck's // price | +30
- @a8 Depreciation | -6
- @a9 The other // changes | -12
- @a0 (total) Accrual // basis | ((@a0b 94))
small In thousands of dollars
```

Now the first slip. What if Sloth [ti1] had also bought a truck on January 1, for $30,000 in cash? [z1] On a pure cash basis, the whole price is an expense [z1b] on the day it's paid. [z2] On the accrual basis, the truck is an asset. If it lasts five years, Year 2's expense is only [z2b] $6,000. [z0] Of that $30,000, [z5] $6,000 was [z5b] used up this year, [z6] and $24,000 is [z6b] still an asset. So there are [ti3] two more steps. [z3] Add back [z3b] the whole price, [z4] and subtract [z4b] one year of depreciation. Many people do only one of them. [tb] With the truck, the cash profit would be [a6] $82,000. [a7] Add the 30, [a8] and take off the 6. [a9] Then [ti2] make the same changes as before, which came to minus 12. [a0] And now, net income is [a0b] $94,000.

## Slip two: equity (equity)

```screen
# Profit is about a year, and equity is __@ti2* about one day__
timeline 0..12 pad=140
- @e8 span green 0..12 Net income: use __@e8b the changes__
- @e8 0 January 1
- @e9 12 December 31 ;; Equity: use // __@e9b* the ending balances__
--- @eq
# For equity, __@ti1 use everything that is there__
table Equity, December 31 |
- @e4 Cash basis: only the cash | $60,000
- @e5 Add: the other assets | 83,000
- @e6 Less: the liabilities | (50,000)
- (total) @e7 Accrual equity | ((@e7b $93,000))
--- @e0
# The changes __@ti3=yellow are not enough__
table If you use Year 2's changes |
- @e0 Cash basis equity | $60,000
- @e1 The changes in Year 2 | (12,000)
- (total) @e2 You get | ((@e2b=black $48,000))
- @e3 What it leaves out: January 1 | __@e3b* 45,000__
- (total) @e10 Accrual equity | ((@e10b $93,000))
small @e3c $76,000 of other assets on January 1, less $31,000 of liabilities
```

And the second slip is equity. [e8] Net income is about the whole year, so you use [e8b] what changed in the year. [e9] But equity is [ti2] about one day. So you use [e9b] everything that's there on that day. [eq] Leave out the truck, and say that Sloth has $60,000 in the bank on December 31. [e4] On a pure cash basis, that's all it has, so that's its equity. [e5] Now [ti1] add all of the other assets at the end of the year, $83,000. [e6] Subtract all of the liabilities, $50,000. [e7] That's [e7b] $93,000. [e0] What if you use the changes instead? [e1] They came to minus 12,000, [e2] so you'd get [e2b] $48,000. But those changes [ti3] aren't enough, because they're only about Year 2. [e3] They leave out what was already there on January 1: [e3b] $45,000, [e3c] after the liabilities. [e10] Put that in, and you're back at [e10b] $93,000.

## The whole thing on one screen (recap)

```screen
# Find the missing number
recap
- @l1 :receipt: Revenue | __@l1b* What went into__ receivables
- @l2 :eraser: A write-off | It comes out, __@l2b=yellow* like cash__
- @l3 :clock: Expenses | Cash, plus __@l3b* what you owe or used up__
- @l4 :package: Cost of goods sold | __@l4b* Purchases first__, then inventory
- @l5 :arrow-up-down: Net income | Assets up, __@l5b* add__. Liabilities up, __@l5c* subtract__.
- @l6 :scale: Equity | __@l6b* Ending balances__, not changes
```

Here's the whole thing. [l1] Revenue is [l1b] what went into receivables. [l2] A write-off comes out, [l2b] just like cash does. [l3] For an expense, start with the cash, and fix it for [l3b] what you owe, or used up. [l4] For cost of goods sold, find [l4b] the purchases first. [l5] For net income in one step: assets up, [l5b] add. Liabilities up, [l5c] subtract. [l6] And for equity, use [l6b] the ending balances.

## Where to go next (outro)

[links] So the cash isn't wrong. It just tells you when the money moved, and the balance sheets tell you the rest. [next] In the next video, we'll meet a small theater that doesn't need accrual books at all, and we'll see what its statements may look like. [date] Before you go, write down the one thing you want to remember.
