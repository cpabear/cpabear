---
number: 16.10
title: Turn a year of cash records // into accrual statements
subtitle: One plumbing company, from its cash to all three statements
bear: scale
voice: Gillian
spoken: shine
links: Modified Cash Basis: the chapter, its practice questions, and a simulation
---

## Two ways to count a year (hook)

```screen
# Cash records show __@a0 when money moves__
[left 42]
image cash-to-accrual-bridge 4:3 w=560
[right]
big @a1 The accrual basis asks __@a1b* something else__
list plain
- @a2 Revenue: __@a2b when is the work done?__
- @a3 Expenses: __@a3b when are things used up?__
--- @b
# A bank may ask for __@b0 accrual statements__
[left 36]
image banker 1:1 w=470
[right]
big @b1 Cash records leave things out
list plain
- @b2 Work that customers __@b2b haven't paid for yet__
- @b3 Bills that the company __@b3b hasn't paid yet__
--- @c
# One year of cash becomes __@c0 three statements__
cards h=210
- @c1 ![market-stall] Income statement ;; What it earned // in the year
- @c2 ![three-assets-on-the-lawn] Balance sheet ;; What it has and owes // on the last day
- @c3 ![cash] Statement of cash flows ;; Where the cash // came from and went
```

Many small companies keep their records on the cash basis. They write down [a0] when money comes in, and when it goes out. [a1] The accrual basis asks [a1b] something else. [a2] Revenue counts [a2b] when the work is done. [a3] And an expense counts [a3b] when something is used up. [b] So why would a company turn one into the other? Often, because a bank asks for [b0] accrual statements before it makes a loan. [b1] Cash records leave things out, [b2] like work that customers [b2b] haven't paid for yet, [b3] and bills that the company [b3b] hasn't paid yet. [c] So you turn one year of cash into [c0] three statements. [c1] The income statement shows what the company earned. [c2] The balance sheet shows what it has, and what it owes, on the last day. [c3] And the statement of cash flows shows where the cash came from, and where it went. [title] In this video, we'll do all of that for one plumbing company. We'll see [facts] what its records leave out, and fix [revenue] its revenue, [cogs] its parts, [costs] its insurance and wages, [van] and a new van. We'll put together [income] the income statement, [equity] the balance sheet, [flows] and the cash flows. And we'll finish with [already] books that are only partly cash.

## What the records show, and leave out (facts)

```screen
# Kodiak Plumbing Co. __@d0 only writes down cash__
[left 38]
image broken-pipe 1:1 w=480
[right]
big @d1 It fixes pipes, and __@d1b sells parts__
list plain
- @d2 It began Year 2 with __@d2b $50,000__ in the bank
- @d3 Its owners put in nothing, // and __@d3b took nothing out__
--- @e
# On the cash basis, it made __@e0 $100,000__
table Kodiak Plumbing Co., Year 2 | Cash basis
- @e1 Collected from customers | $500,000
- @e2 Paid to suppliers, for parts | (210,000)
- @e3 Paid for wages and insurance | (150,000)
- @e4 Paid for a van | __@e4b=yellow (40,000)__
- (total) @e5 Cash-basis income | ((@e5b=black $100,000))
--- @f
# The cash leaves out __@f0 three things that it has__
table Kodiak Plumbing Co. | January 1 | December 31
- @f1 Accounts receivable | $30,000 | @f1b $50,000
- @f2 Inventory of parts | 40,000 | @f2b 55,000
- @f3 Prepaid insurance | 9,000 | @f3b 5,000
--- @g
# And it leaves out __@g0 three things that it owes__
table Kodiak Plumbing Co. | January 1 | December 31
- @g1 Accounts payable | $20,000 | @g1b $30,000
- @g2 Wages payable | 10,000 | @g2b 16,000
- @g3 Unearned revenue | 15,000 | @g3b 25,000
text @g4 Each of the six balances __@g4b* fixes one number__
```

Kodiak Plumbing [d1] fixes pipes, and [d1b] sells parts. [d0] It only writes down cash. [d2] It began Year 2 with [d2b] $50,000 in the bank. [d3] Its owners put in no money during the year, and [d3b] took none out. [e] Here's Year 2, on the cash basis. [e1] Customers paid $500,000. [e2] Suppliers got $210,000 for parts. [e3] Wages and insurance took $150,000. [e4] And it paid [e4b] $40,000 for a van, which the cash basis treats like any other payment. [e5] So its cash-basis income is [e0] [e5b] $100,000. [f] Now, what does that leave out? You need two lists, one from the first day of the year, and one from the last. [f0] Start with what the company has. [f1] Accounts receivable, which is what customers owe it, went from $30,000 [f1b] to $50,000. [f2] Its inventory of parts went from $40,000 [f2b] to $55,000. [f3] Prepaid insurance is insurance that it has paid for, but hasn't used yet. That went down, from $9,000 [f3b] to $5,000. [g] Then, list [g0] what it owes. [g1] Accounts payable, to its suppliers, went from $20,000 [g1b] to $30,000. [g2] Wages payable, to its people, went from $10,000 [g2b] to $16,000. [g3] And unearned revenue is money from customers for work that isn't done yet. It went from $15,000 [g3b] to $25,000. [g4] That's six balances, and each one [g4b] fixes one number.

## Fix the revenue (revenue)

```screen
# Customers owe more, so __@h0 add $20,000__
[left 36]
image invoice 1:1 w=460
[right]
list plain
- @h1 $30,000 was __@h1a for Year 1's work__: __@h1b=yellow take it off__
- @h2 $50,000 is still owed for Year 2's: __@h2b add it__
eq @h3 $50,000 | @h3+0.5 - $30,000 | @h4 = ((@h4+0.3 $20,000))
--- @i
# More was paid early, so __@i0=yellow take off $10,000__
[left 36]
image calendar 1:1 w=450
[right]
list plain
- @i1 $15,000 was for Year 2's work: __@i1b add it__
- @i2 $25,000 is for Year 3's work: __@i2b=yellow take it off__
eq @i3 $15,000 | @i3+0.5 - $25,000 | @i4 = ((@i4+0.3=black -$10,000))
--- @j
# Year 2's revenue is __@j0 $510,000__
bridge h=400 $ min=460000 max=540000
- @j1 (start) Collected | 500000
- @j2 Customers // owe more | +20000
- @j3 More was // paid early | -10000
- @j4 (total) Revenue | ((@j4b 510000))

```

Two balances fix the revenue. The first is accounts receivable. [h1] On January 1, customers owed $30,000 [h1a] for Year 1's work. They paid it in Year 2, but it isn't Year 2's revenue, [h1b] so take it off. [h2] On December 31, they still owed $50,000 for work that was done in Year 2. That is revenue, [h2b] so add it. [h3] Put the two together, [h4] and [h0] you add $20,000, which is how much the balance went up. [i] The second is unearned revenue. [i1] On January 1, customers had already paid $15,000 for work that was done in Year 2, [i1b] so add that. [i2] On December 31, they had paid $25,000 for work in Year 3, [i2b] so take that off. [i3] Together, [i4] [i0] you take off $10,000. [j] Now walk from the cash to the revenue. [j1] Customers paid $500,000. [j2] Add $20,000, because they owe more, [j3] and take off $10,000, because more was paid early. [j4] That makes [j0] [j4b] $510,000 of revenue.

## What did the parts cost? (cogs)

```screen
# $210,000 is __@k0=yellow not the cost of goods sold__
[left 38]
image packages 1:1 w=460
[right]
big @k1 Cash paid to suppliers: $210,000
list plain
- @k2 But did it __@k2b pay__ for everything that it bought?
- @k3 And did it __@k3b sell__ everything that it bought?
--- @l
# So there are __@l0 two steps__
buckets h=210
- @l1 ![bills] Step 1: purchases
  - @l2 What did it __@l2b* buy__?
  - @l3 Use accounts payable
- @l4 ![packages] Step 2: cost of goods sold
  - @l5 What did it __@l5b* sell__?
  - @l6 Use inventory
--- @m
# Step 1: it bought __@m0 $220,000__ of parts
[left 54]
tacct Accounts payable
- @m1 left Cash paid | 210,000
- @m2 right Jan. 1 | 20,000
- @m7 right __@m7b* Purchases__ | 220,000
- @m3 right (total) Dec. 31 | 30,000
[right]
table Work backward |
- @m4 Cash paid | $210,000
- @m5 Owed at the end | 30,000
- @m6 Owed at the start | (20,000)
- (total) @m7 Purchases | ((@m7+0.5 $220,000))
--- @n
# Step 2: it sold __@n0 $205,000__ of them
[left 54]
tacct Inventory
- @n1 left Jan. 1 | 40,000
- @n2 left Purchases | 220,000
- @n6 right __@n6b* Sold__ | 205,000
- @n4 left (total) Dec. 31 | 55,000
[right]
table What is missing? |
- @n3 Could be sold | $260,000
- @n5 Still on the shelf | (55,000)
- (total) @n6 Sold | ((@n6+0.5 $205,000))

```

Next, the parts. [k1] The company paid its suppliers $210,000, [k0] but that isn't its cost of goods sold. [k2] It may not have [k2b] paid for everything that it bought, [k3] and it may not have [k3b] sold it all. [l] So there are [l0] two steps. [l1] Step one finds the purchases: [l2] what did it [l2b] buy? [l3] For that, use accounts payable. [l4] Step two finds the cost of goods sold: [l5] what did it [l5b] sell? [l6] For that, use inventory. [m] Here's accounts payable. [m1] The company paid $210,000. [m2] It owed $20,000 at the start, [m3] and $30,000 at the end. What's missing is what it bought, so work backward. [m4] Take the cash that it paid, [m5] add what it owed at the end, [m6] and take off what it owed at the start. [m7] So [m7b] purchases were [m0] $220,000. [n] Now take that to inventory. [n1] The year began with $40,000 of parts, [n2] and it bought $220,000 more. [n3] So it had $260,000 of parts that it could sell. [n4] On December 31, $55,000 of them [n5] were still on the shelf. [n6] The rest were [n6b] sold, [n0] and they cost $205,000.

## Insurance and wages (costs)

```screen
# It used more insurance than __@p0 it bought__
[left 36]
image insurance 1:1 w=460
[right]
big @p1 Prepaid insurance: $9,000, then __@p1b $5,000__
list plain
- @p2 It used __@p2b $4,000__ that was paid for in Year 1
- @p3 So __@p3b* add $4,000__ to the expense
--- @q
# Some of the year's wages __@q0 are not paid yet__
[left 36]
image overtime 1:1 w=440
[right]
big @q1 Wages payable: $10,000, then __@q1b $16,000__
list plain
- @q2 Work from late December // is __@q2b paid in January__
- @q3 So __@q3b* add $6,000__ to the expense
--- @r
# Together, the expense is __@r0 $160,000__
table Wages and insurance | Amount
- @r1 Paid in Year 2 | $150,000
- @r2 Insurance, __@r2b paid for in Year 1__ | 4,000
- @r3 Wages, __@r3b paid in Year 3__ | 6,000
- (total) @r4 Year 2's expense | ((@r4b $160,000))
```

Next, the insurance. [p1] Prepaid insurance went from $9,000 [p1b] to $5,000. [p0] So in Year 2, the company used more insurance than it bought. [p2] The extra [p2b] $4,000 was paid for in Year 1, [p3] so [p3b] add it to the expense. [q] [q1] Wages payable went from $10,000 [q1b] to $16,000. [q2] Its people worked in late December, [q2b] but they get that pay in January. [q0] It's still a cost of Year 2, [q3] so [q3b] add the $6,000 increase, too. [r] [r1] Start with the $150,000 that was paid. [r2] Add $4,000 for insurance [r2b] that was paid for last year, [r3] and $6,000 for wages [r3b] that will be paid next year. [r4] The expense is [r0] [r4b] $160,000.

## The new van (van)

```screen
# The van will work for __@s0 more than one year__
[left 42]
image van 4:3 w=540
[right]
big @s1 Bought on July 1, Year 2, for __@s1b $40,000__
list plain
- @s2 It should last __@s2b five years__
- @s3 It has no __@s3b salvage value__
- @s4 Year 2 used it for __@s4b* six months__
--- @t
# Year 2 pays for __@t0 one half year out of ten__
blocks 10 ;; July 1, Year 2 | June 30, Year 7
- @t1 green 1
eq @t2 $40,000 ÷ 5 years | @t3 × 6/12 | @t4 = ((@t4+0.3 $4,000))
text @t5 The other $36,000 is __@t5b* still an asset__
--- @u
# Two entries __@u0 fix the records__
journal The van is an asset, not an expense
- @u1 Dr __@u1b Van__ | 40,000
- @u2 Cr Expenses on the cash basis | 40,000
journal And Year 2 used some of it
- @u3 Dr __@u3b Depreciation expense__ | 4,000
- @u4 Cr Accumulated depreciation | 4,000
```

Now the van. [s1] The cash basis made it an expense on July 1, all [s1b] $40,000 of it. But [s0] it will work for more than one year. [s2] It should last [s2b] five, [s3] and after that it's worth nothing, so there's no [s3b] salvage value. [s4] In Year 2, it only worked for [s4b] six months. [t] So think of five years as ten half years. [t1] Year 2 gets [t0] one of them. [t2] On the straight-line method, take $40,000 over five years, [t3] for six months, [t4] and that's $4,000 of depreciation. [t5] The other $36,000 is [t5b] still an asset on December 31. [u] It takes [u0] two entries to fix the records. [u1] First, debit [u1b] the van for $40,000, [u2] and credit the expenses, because a van is an asset. [u3] Then debit [u3b] depreciation expense for $4,000, [u4] and credit accumulated depreciation.

## The income statement, and a check (income)

```screen
# Here is the same year, __@v0 counted both ways__
table Kodiak Plumbing Co., Year 2 | Cash basis | Accrual basis
- @v1 Revenue | $500,000 | __@v1b $510,000__
- @v2 Cost of goods sold | (210,000) | __@v2b (205,000)__
- @v3 Wages and insurance | (150,000) | __@v3b (160,000)__
- @v4 The van | (40,000) | __@v4b (4,000)__
- (double) @v5 Net income | $100,000 | ((@v5b $141,000))
--- @w
# There is __@w0 a shorter way__, too
table For net income | It goes up | It goes down
- @w1 An asset, such as receivables | __@w1b Add__ | @w1c Subtract
- @w2 A liability, such as wages payable | __@w2b=yellow Subtract__ | @w2c Add
text @w3 Use it alone when you need __@w3b* only net income__, or to check
--- @x
# Six balances and a van lead __@x0 to the same number__
bridge h=420 $ min=80000 max=155000
- @x1 (start) Cash // income | 100000
- @x2 Receiv- // ables | +20000
- @x3 Inven- // tory | +15000
- @x4 Prepaid | -4000
- @x5 Accounts // payable | -10000
- @x6 Wages // payable | -6000
- @x7 Un- // earned | -10000
- @x8 The // van | +36000
- @x9 (total) Net // income | 141000
```

Now you can write [v0] the income statement. [v1] Revenue is [v1b] $510,000. [v2] The cost of goods sold is [v2b] $205,000. [v3] Wages and insurance are [v3b] $160,000. [v4] For the van, it's only [v4b] $4,000. [v5] So net income is [v5b] $141,000, and not $100,000. [w] There's [w0] a shorter way to get there. Start with the cash income, and use each change once. [w1] If an asset went up, [w1b] add the change, [w1c] and if it went down, subtract. [w2] If a liability went up, [w2b] subtract, [w2c] and if it went down, add. [w3] That's enough when you need [w3b] only net income, and here, it's a check. [x] [x1] Start with $100,000. [x2] Add $20,000 for receivables, [x3] and $15,000 for inventory. [x4] Take off $4,000 for prepaid insurance. [x5] The three liabilities went up, so take off $10,000, [x6] $6,000, [x7] and $10,000. [x8] For the van, add back its price, and take off the depreciation. That's plus $36,000. [x9] And you come [x0] to the same number, $141,000.

## The balance sheet (equity)

```screen
# Income uses changes. Equity uses __@y0 the last day__
timeline 0..12 pad=140
- @y1 span gray 0..12 Net income: __@y1b how the balances changed__
- 0 January 1
- @y2 12 December 31 ;; __@y2b* Equity: the balances // on this day__
--- @z
# On December 31, the owners have __@z0 $225,000__
statement Kodiak Plumbing Co. ;; Balance Sheet, December 31, Year 2 | Amount
- @z1 Cash, $50,000 + __@z1b $100,000__ | __@z1c $150,000__
- @z2 Receivables, inventory, and prepaid insurance | 110,000
- @z3 Van, less depreciation | 36,000
- (double) @z4 Total assets | $296,000
- @z5 Payables and unearned revenue | $71,000
- @z6 __@z6b=arrow Equity__ | ((@z6c 225,000))
- (double) @z7 Total liabilities and equity | $296,000
--- @aa
# What if you use __@aa0=yellow the changes__ for equity?
columns h=360 $ max=240000
- @aa1 $150,000 of cash, // plus the $41,000 change | ((@aa1b=black 191000))
- @aa2 green The balances // on the last day | ((@aa2b=black 225000))
text @aa3 The $34,000 gap was __@aa3b* there on January 1__
--- @bb
# The first day __@bb0 proves it__
bridge h=400 $ min=0 max=260000
- @bb1 (start) Cash, // January 1 | 50000
- @bb2 Other assets, // January 1 | +79000
- @bb3 Liabilities, // January 1 | -45000
- @bb4 Net income, // Year 2 | +141000
- @bb5 (total) Equity, // December 31 | ((@bb5b 225000))
text @bb6 On January 1, equity was __@bb6b* $84,000__, not $50,000
```

Next, the balance sheet. [y1] Net income is about the whole year, so it used [y1b] how the balances changed. [y2] But equity is about one day. So [y0] use [y2b] the balances on that day, all of them. [z] [z1] The company began with $50,000 in cash, [z1b] and that went up by $100,000, [z1c] so it has $150,000. [z2] Receivables, inventory, and prepaid insurance come to $110,000. [z3] The van, less its depreciation, is $36,000. [z4] That's $296,000 of assets. [z5] Take off the three liabilities, $71,000. [z6] What's left is [z6b] the owners' equity, [z0] [z6c] $225,000, [z7] and the two sides agree. [aa] Here's a common mistake. [aa1] You take the $150,000 of cash, and add only [aa0] the change for Year 2, $41,000. That gives you [aa1b] $191,000, [aa2] and not [aa2b] $225,000. [aa3] Why is it $34,000 short? Because the cash records were already missing that much [aa3b] on January 1. [bb] You can prove it from [bb0] the first day. [bb1] The company had $50,000 of cash, [bb2] and $79,000 of other assets, [bb3] and it owed $45,000. [bb6] So its equity was already [bb6b] $84,000. [bb4] Add net income of $141,000, [bb5] and you're at [bb5b] $225,000.

## The cash flows (flows)

```screen
# The cash records give you __@cc0 most of this one__
statement Kodiak Plumbing Co. ;; Statement of Cash Flows, Year 2 | Amount
- @cc1 From customers | $500,000
- @cc2 To suppliers, and for wages and insurance | (360,000)
- (total) @cc3 __@cc3b* Operating activities__ | ((@cc3c 140,000))
- @cc4 __@cc4b* Investing activities__: the van | (40,000)
- (total) @cc5 Increase in cash | 100,000
- @cc6 Cash, January 1 | 50,000
- (double) @cc7 Cash, December 31 | ((@cc7b=black $150,000))
--- @dd
# The same changes go back __@dd0 from income to cash__
table Operating activities, the other way | Amount
- @dd1 Net income | $141,000
- @dd2 Depreciation, which used no cash | 4,000
- @dd3 Three assets, which went up by $31,000 | __@dd3b=yellow (31,000)__
- @dd4 Three liabilities, which went up by $26,000 | __@dd4b 26,000__
- (double) @dd5 Cash from operating activities | ((@dd5b $140,000))
```

GAAP needs a statement of cash flows, too, and [cc0] the cash records give you most of it. [cc1] Customers paid $500,000. [cc2] Suppliers, wages, and insurance took $360,000. [cc3] So [cc3b] operating activities brought in [cc3c] $140,000. [cc4] The van goes under [cc4b] investing activities, $40,000. [cc5] Cash went up by $100,000, [cc6] from $50,000 [cc7] to [cc7b] $150,000. [dd] You can also get there from net income. [dd0] Use the same changes, with the signs turned around. [dd1] Start with $141,000. [dd2] Add back $4,000 of depreciation, because it used no cash. [dd3] The three assets went up by $31,000, [dd3b] so subtract that. [dd4] The three liabilities went up by $26,000, [dd4b] so add it. [dd5] And there's the same [dd5b] $140,000.

## When the books are only partly cash (already)

```screen
# Some things may __@ee0 already be fixed__
[left 42]
image van 4:3 w=520
[right]
big @ee1 The __@ee1b* modified cash basis__
list plain
- @ee2 The van may already be __@ee2b an asset__
- @ee3 Then the books show __@ee3b $136,000__
- @ee4 Fix the six balances, __@ee4b=yellow but not the van__
eq @ee5 $136,000 | @ee5+0.6 + $5,000 | @ee6 = ((@ee6+0.3 $141,000))
--- @ff
# It may be the same with __@ff0 the parts__
[left 38]
image packages 1:1 w=450
[right]
big @ff1 Some books wait until __@ff1b parts are sold__
list plain
- @ff2 Then the cost of goods sold __@ff2b is right__
- @ff3 Leave __@ff3b* inventory and payables__ alone
```

What if the books aren't pure cash? [ee1] On [ee1b] the modified cash basis, a company has [ee0] already fixed some things. [ee2] Say that the van is already [ee2b] an asset, with its depreciation. [ee3] Then the income that you start with is [ee3b] $136,000. [ee4] So fix the six balances, [ee4b] but not the van, or you'd count it twice. [ee5] The six balances add $5,000, [ee6] and that's $141,000 again. [ff] It's the same with [ff0] the parts. [ff1] Some books wait to count their cost until [ff1b] the parts are sold. [ff2] Then the cost of goods sold [ff2b] is already right, [ff3] so leave [ff3b] inventory and accounts payable alone.

## The whole thing on one screen (recap)

```screen
# From cash to accrual, __@rt one line at a time__
recap
- @r1 :receipt: Revenue | @r1b Receivables up, add. __@r1c* Unearned up, subtract__
- @r2 :package: Cost of goods sold | @r2b Find the purchases, __@r2c* then what was sold__
- @r3 :clock: Other expenses | @r3b Add __@r3c* what is owed, and what was used up__
- @r4 :truck: A van | @r4b An asset, with __@r4c* depreciation__
- @r5 :trending-up: Net income | @r5b Use __@r5c* how each balance changed__
- @r6 :scale: Equity | @r6b Use __@r6c* the balances on the last day__
```

Here it is, [rt] one line at a time. [r1] For revenue, [r1b] add if receivables went up, and [r1c] subtract if unearned revenue did. [r2] For the cost of goods sold, [r2b] find the purchases first, [r2c] and then what was sold. [r3] For other expenses, [r3b] add [r3c] what's owed, and what was used up. [r4] A van is [r4b] an asset, with [r4c] depreciation. [r5] For net income, [r5b] use [r5c] how each balance changed. [r6] And for equity, [r6b] use [r6c] the balances on the last day.

## Where to go next (outro)

[links] So first ask what you need, a year's income or one day's equity, and you'll know which numbers to use. [next] In the next video, a company skips GAAP, and prepares its statements the way that it files its tax return.
