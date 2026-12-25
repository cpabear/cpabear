---
number: 2.8
title: Cash flows 3: a full statement // from two balance sheets
subtitle: Find the missing number in every account
bear: journal
strip: Investing | Financing | Operating | Cash
question: MCQ-FAR-00986
links: Statement of Cash Flows: the chapter, practice questions, and simulations
---

## An $80,000 question (hook)

```screen
# How much did Sun Bear spend on equipment?
table Sun Bear Co. | Last year | This year
- @eq Equipment | $300,000 | $380,000
table
- @guess Everyone's first guess | [q:$80,000]
- @real What it really spent | [g:**$130,000**]
```

Sun Bear Co. rents out surfboards. [eq] Last year, its balance sheet had $300,000 of equipment. This year, it has $380,000. So how much did it spend on new equipment? [guess] It's tempting to say $80,000. [real] It really spent $130,000. So if you put $80,000 on the statement of cash flows, you'd be wrong, even though you read both balance sheets correctly. [title] In this video, we'll build a full statement of cash flows from two balance sheets and a few facts, and you'll see where numbers like that one come from.

## Why it works (why)

```screen
# The other accounts explain the cash
eq @bal ==@all Cash== + other assets | @bal = liabilities + equity
table When this goes up | Cash goes | Because
- @a Another asset | **Down** | Cash is tied up in it
- @l A liability | **Up** | Someone lent it, or is waiting
- @e Equity | **Up** | It came from profit, or from owners
```

Why can two balance sheets tell you about cash at all? [bal] Because a balance sheet always balances. If cash changed, something else on it changed, too. [a] When another asset goes up, cash went into it. [l] When a liability goes up, somebody lent the company money, or is still waiting to be paid. [e] And when equity goes up, the company earned money, or its owners put some in. So if you explain the change in every other account, you've explained [all] the change in cash. That's the whole method.

## What we have (have)

```screen
# Start with the change in every account
[left 49]
table tight Assets | Last // year | This // year | Change
- @cash **Cash** | 40 | 66 | [g:**26**]
- @one Receivables | 50 | 62 | 12
- @one Inventory | 70 | 64 | (6)
- @two Equipment | 300 | 380 | 80
- @two Depreciation | (90) | (105) | (15)
[right]
table tight Liabilities // and equity | Last // year | This // year | Change
- @three Accounts payable | 45 | 52 | 7
- @three Dividends payable | 5 | 10 | 5
- @four Note payable | 120 | 130 | 10
- @four Stock and APIC | 150 | 170 | 20
- @four Retained earnings | 50 | 105 | 55
[full]
small @cash In thousands of dollars. Depreciation is accumulated depreciation.
--- @facts
# A few facts fill the gaps
doc Notes from the controller
- @f1 Net income | $80,000
- @f1b Depreciation expense | $45,000
- @f2 Cost of equipment sold | $50,000
- @f2b Accumulated depreciation on it | $30,000
- @f2c Cash from selling it | $26,000
- @f3 Cash borrowed on the note | $40,000
- @f4 New stock | All sold for cash
```

Here are Sun Bear's two balance sheets, in thousands. The first thing to do is write down the change in every account. [cash] Cash went from $40,000 to $66,000. That's $26,000 more, and it's the number we have to end up with. [one] Receivables and inventory. [two] Equipment, and its depreciation. [three] Two payables. [four] Then the note, the stock, and retained earnings. [facts] We also get a few facts. [f1] Net income was $80,000, [f1b] after $45,000 of depreciation. [f2] Sun Bear sold some old equipment that cost $50,000 [f2b] and had $30,000 of depreciation on it. [f2c] It got $26,000 in cash. [f3] And it borrowed $40,000 more on its note. [f4] All of the new stock was sold for cash. We'll start with investing and financing, because that's where the missing numbers are.

## Equipment (equip)

```screen
strip 1
# Fill in the account, and solve for what is missing
[left 50]
tacct Equipment
- @beg left Start | 300,000
- @buy left Bought | @buy2! [g:130,000]
- @sold right Sold | 50,000
- @endb left (total) End | 380,000
[right]
tacct Accumulated depreciation
- @ad right Start | 90,000
- @dep right Expense | 45,000
- @old left Sold | 30,000
- @adend right (total) End | 105,000
--- @cash
strip done 1 @net -$104,000
# The sale brings in $26,000, not $20,000
[left 40]
table The old equipment
- @bv Carrying amount | $20,000
- @cash2 Sold for | 26,000
- @gain (total) Gain | $6,000
[right]
statement Investing activities
- @p1 Purchase of equipment | ($130,000)
- @p2 Sale of equipment | 26,000
- @net (total) Net cash used | ($104,000)
```

Equipment first. When a number is missing, draw the T account. [beg] It starts at $300,000, [endb] and ends at $380,000. [sold] The equipment that was sold comes out at its full cost, $50,000. [buy] So what was bought? $300,000, plus the purchases, minus $50,000, has to equal $380,000. [buy2] That's $130,000. And that's why $80,000 was wrong. It's what's left after the old equipment went out. [ad] Check the other account, too. It starts at $90,000. [dep] Add $45,000 of depreciation, [old] take out $30,000 for what was sold, [adend] and you get $105,000. It ties. [cash] Now the sale. [bv] The old equipment was carried at $50,000 minus $30,000, so $20,000. [cash2] Sun Bear got $26,000 for it, [gain] so there's a gain of $6,000. Remember that number. [p1] Investing shows $130,000 going out, [p2] and all $26,000 coming in, on two separate lines. [net] That's $104,000 used.

## The note and the stock (debt)

```screen
strip 2
# The note went up by $10,000, but that is two events
[left 50]
tacct Note payable
- @beg right Start | 120,000
- @bor right Borrowed | 40,000
- @rep left Repaid | @rep2! [g:30,000]
- @endb right (total) End | 130,000
[right]
tacct Common stock and APIC
- @cs right Start | 150,000
- @iss right Sold | 20,000
- @csend right (total) End | 170,000
[full]
text @gross Do not net them: borrowing and repaying go on **separate lines**
```

Now financing. [beg] The note goes from $120,000 [endb] to $130,000. It looks like Sun Bear borrowed $10,000. [bor] But we know it borrowed $40,000. [rep] So it must have paid some back, and you can solve for how much. [rep2] $30,000. [gross] The statement shows both. In general, cash flows are reported gross, so don't net them into one line. [cs] The stock is simpler. [iss] It went up by $20,000, [csend] and all of it came in as cash.

## Dividends (divs)

```screen
strip 2
# Dividends take two accounts
[left 50]
tacct Retained earnings
- @beg right Start | 50,000
- @ni right Income | 80,000
- @dec left Declared | @dec2! 25,000
- @endb right (total) End | 105,000
[right]
tacct Dividends payable
- @dbeg right Start | 5,000
- @ddec right Declared | 25,000
- @paid left Paid | @paid2! [g:20,000]
- @dend right (total) End | 10,000
--- @fin
strip done 2 @tot +$10,000
# Four lines in financing
statement Financing activities
- @x1 Borrowed on the note | $40,000
- @x2 Repaid on the note | (30,000)
- @x3 Common stock issued | 20,000
- @x4 Dividends paid | (20,000)
- @tot (total) Net cash provided | $10,000
```

Dividends are the one that takes two steps. [beg] Retained earnings started at $50,000, [ni] and net income added $80,000. [endb] But it only got to $105,000. [dec] So something took it down. [dec2] $25,000 of dividends. Can we put that on the statement? Not yet. That's what was declared, and the statement wants what was paid. [dbeg] So go to dividends payable. Sun Bear owed $5,000 from last year, [ddec] and it declared $25,000 more. [dend] At the end, it still owed $10,000. [paid] So it paid [paid2] $20,000. That's our number. [fin] Now financing is done. [x1] $40,000 borrowed, [x2] $30,000 repaid, [x3] $20,000 from new stock, [x4] and $20,000 of dividends paid. [tot] That's $10,000 coming in.

## Operating (oper)

```screen
strip 3
strip done 3 @tot +$120,000
# Everything left over is operating
bridge h=320 max=135 $
- @ni (start) Net income | 80
- @dep gray Depre- // ciation | +45
- @gain dark Gain | -6
- @ar dark Receiv- // ables up | -12
- @inv gray Inventory // down | +6
- @ap gray Payables // up | +7
- @tot (total) Operating | 120
small @ni In thousands of dollars
text @miss Not here: dividends payable, which is **financing**
```

Operating is what you practiced in the last video, so this goes fast. [ni] Start with net income of $80,000. [dep] Add back $45,000 of depreciation. [gain] Take out the $6,000 gain, because all $26,000 of that sale is already in investing. [ar] Receivables went up by $12,000, so subtract. [inv] Inventory went down by $6,000, so add. [ap] Accounts payable went up by $7,000, so add. [tot] That's $120,000 of cash from operations. Did you notice what's missing? [miss] Dividends payable went up, too. But dividends are financing, and we've already used that account.

## The statement (stmt)

```screen
strip 4
strip done 4 @net +$26,000
# It has to land on the change in cash
[left 51]
statement Operating
- @o Net income | $80,000
- Depreciation | 45,000
- Gain on equipment | (6,000)
- Increase in receivables | (12,000)
- Decrease in inventory | 6,000
- Increase in payables | 7,000
- @o2 (total) From operating | $120,000
[right]
statement Total change
- @o2 From operating | $120,000
- @i Used in investing | (104,000)
- @f From financing | 10,000
- @net (total) Increase in cash | $26,000
- @c1 Cash, January 1 | 40,000
- @c2 (double) Cash, December 31 | $66,000
--- @check
strip 4
# Every change has been used
table tight In thousands | Change | What it was
- @k1 Receivables, inventory, payables | | Operating
- @k2 Equipment | 80 | Bought 130, sold 50
- @k3 Accumulated depreciation | (15) | Expense 45, sold 30
- @k4 Note payable | 10 | Borrowed 40, repaid 30
- @k5 Common stock and APIC | 20 | Sold for cash
- @k6 Retained earnings | 55 | Earned 80, declared 25
- @k7 Dividends payable | 5 | Declared 25, paid 20
- @k8 (total) Cash | 26 | 120 - 104 + 10
```

Put the three sections together. [o] Operations [o2] brought in $120,000. [i] Investing used $104,000. [f] Financing brought in $10,000. [net] The three of them add up to $26,000. [c1] Add the $40,000 that Sun Bear started with, [c2] and you get $66,000, which is exactly what the balance sheet says. That's your check. [check] And if it doesn't tie? Go back to your list of changes, and find the one you haven't explained. [k1] The working capital accounts went to operating. [k2] Equipment was a purchase and a sale. [k3] Its depreciation was the expense and the sale. [k4] The note was borrowing and repaying. [k5] The stock was new shares. [k6] Retained earnings was income and dividends declared. [k7] And dividends payable turned declared into paid. [k8] Every account is used up, and what's left is cash.

## The whole thing on one screen (recap)

```screen
# From two balance sheets to one statement
recap
- @r1 Equipment bought | @r1b Solve the T account
- @r2 Equipment sold | @r2b All the cash, in investing
- @r3 Notes and bonds | @r3b Borrowed and repaid, separately
- @r4 Dividends paid | @r4b Retained earnings, then payable
- @r5 Operating | @r5b Start with net income
- @r6 The check | @r6b It equals the change in cash
```

Here it is on one screen. [r1] For equipment you bought, [r1b] solve the T account. Don't just take the change. [r2] For equipment you sold, [r2b] put all of the cash in investing. [r3] For debt, [r3b] show what was borrowed and what was repaid. [r4] For dividends, [r4b] get the amount declared from retained earnings, then the amount paid from dividends payable. [r5] For operating, [r5b] start with net income. [r6] And at the end, [r6b] it has to equal the change in cash.

## Your turn (question)

Now you try one. This question is from the book. Polar Inc. sold some equipment, and you want the gain or the loss. One number is missing, so start by drawing the T account that it's hiding in. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# First, the depreciation that went out with the sale
tacct Accumulated depreciation
- @beg right Start | 960,000
- @dep right Expense | 180,000
- @old left Sold | @old2! [g:150,000]
- @adend right (total) End | 990,000
eq @calc $960,000 + $180,000 - $990,000 | @old2 **= $150,000**
--- @sale
# Polar: a gain of $15,000
[left 54]
table The equipment |
- @cost Cost | $200,000
- @ad Accumulated depreciation | (150,000)
- @bv (total) Carrying amount | $50,000
- @cash Sold for | 65,000
- @gain (double) Gain | $15,000
[right]
answers
- @w1 Loss of $135,000 ;; Uses the cost
- @w2 Loss of $105,000 ;; Uses the change in the account
- @ok Gain of $15,000
- @w3 Gain of $45,000 ;; Uses this year's expense
```

The missing number is the depreciation on the equipment that was sold. So draw accumulated depreciation. [beg] It starts at $960,000, [dep] and this year's expense adds $180,000. [adend] But it ends at only $990,000. [old] So something came out. [calc] Add the first two, take away the ending balance, [old2] and that's $150,000. [sale] Now the sale. [cost] The equipment cost $200,000. [ad] Take off the $150,000, [bv] and it was carried at $50,000. [cash] Polar sold it for $65,000, [gain] so there's a gain of [ok] $15,000. Now the wrong answers. [w1] A loss of $135,000 compares the cash with the full cost, as if the equipment had never been depreciated. [w2] A loss of $105,000 takes off $30,000. That's how much the account changed, not what came out of it. It's the same mistake as saying that Sun Bear spent $80,000. [w3] And a gain of $45,000 takes off the $180,000 of expense. But that's this year's depreciation on everything Polar owns.

## Where to go next (outro)

That's a full statement of cash flows. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this exact skill. [next] In the next video, we'll do the operating section the other way, with the direct method, and see what has to be disclosed along with it. [date] See you there.
