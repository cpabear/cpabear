---
number: 4.4
title: Pro forma statements // and the money still missing
subtitle: Growth has to be paid for
bear: watering-can
question: MCQ-BAR-00198
---

## A good year, and a hole in it (hook)

```screen
# Where will $210,000 come from?
[left 50]
image plan 1:1 w=440
[right]
table Next year's plan | Amount
- @a Growth in sales | 25%
- @b Net income | $150,000
- (hl@c2) @c Money still missing | $210,000
```

Sun Bear Gardens grows trees and sells them. Business is good. [a] Next year, sales should go up by 25%, [b] and it'll make $150,000. So you'd think the last thing it needs is money. [c] But if you put next year's balance sheet together, it doesn't balance. It's $210,000 short. [c2] That isn't a mistake in the spreadsheet. It's money that somebody has to come up with, or the plan can't happen. [title] In this video, we'll build next year's statements before the year starts, find that hole, and see what makes it bigger or smaller.

## Start with the income statement (income)

```screen
# Sales first, and then everything else
statement Sun Bear Gardens ;; Pro forma income statement | Year 1 | Year 2
- @a Sales | $2,000,000 | @a2 $2,500,000
- @b All costs, 94% of sales | 1,880,000 | @b2 2,350,000
- (total) @c Net income | $120,000 | @c2 $150,000
note @d It pays 40% of that as dividends, $60,000 ;; @d2 So $90,000 stays in the company
```

These are called pro forma statements. They're what the financial statements will look like, if everything in the plan happens. You build them in the same order as a budget. [a] Start with sales. Year 1 was $2,000,000, [a2] and with 25% more, Year 2 is $2,500,000. [b] Then the costs. If you know which ones are fixed and which ones are variable, use that. Here, we'll keep it simple. All of the costs together, with interest and tax, are 94% of sales. [c] [b2] [c2] So Year 2's net income is 6%, or $150,000. [d] And Sun Bear pays 40% of its income as dividends. That's $60,000. [d2] The other $90,000 stays. Remember that number. It's the only money in the plan that the company makes for itself.

## This year's balance sheet (one)

```screen
# In Year 1, the two sides match
svg h=600
<g data-at="a" data-fx="fade"><rect x="520" y="338" width="280" height="189" fill="var(--track)" /><rect x="520" y="338" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="446" text-anchor="end">Greenhouses<tspan dx="14" class="ax">$800,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="242" width="280" height="93" fill="var(--line)" /><rect x="520" y="242" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="302" text-anchor="end">Inventory<tspan dx="14" class="ax">$400,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="194" width="280" height="45" fill="var(--track)" /><rect x="520" y="194" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="230" text-anchor="end">Receivables<tspan dx="14" class="ax">$200,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="146" width="280" height="45" fill="var(--line)" /><rect x="520" y="146" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="182" text-anchor="end">Cash<tspan dx="14" class="ax">$200,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="880" y="458" width="280" height="69" fill="var(--track)" /><rect x="880" y="458" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1186" y="506">Stock<tspan dx="14" class="ax">$300,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="880" y="362" width="280" height="93" fill="var(--line)" /><rect x="880" y="362" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1186" y="422">Retained earnings<tspan dx="14" class="ax">$400,000</tspan></text>
<g data-at="n" data-fx="fade"><rect x="880" y="242" width="280" height="117" fill="var(--track)" /><rect x="880" y="242" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="n" data-fx="fade" x="1186" y="314">Bank loan<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="p" data-fx="fade"><rect x="880" y="146" width="280" height="93" fill="var(--line)" /><rect x="880" y="146" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="p" data-fx="fade" x="1186" y="206">Payables<tspan dx="14" class="ax">$400,000</tspan></text>
<path d="M500 531H1180" stroke="var(--text)" stroke-width="3" /><text data-at="a" x="660" y="586" text-anchor="middle" font-weight="500">Assets</text><text data-at="s" x="1020" y="586" text-anchor="middle" font-weight="500">Who pays for them</text>
```

Now the balance sheet. Here's Year 1. [a] On the left is everything it owns: $1,600,000. That's the greenhouses, the trees in inventory, what customers owe it, and some cash. [s] On the right is who paid for all that. The owners did, with their stock and with the earnings they left in. [n] The bank did, with a loan. [p] And the suppliers did, because Sun Bear hasn't paid them yet. The two sides match. They always do. So what happens to each piece when sales go up by 25%?

## Next year, they don't match (two)

```screen
# In Year 2, there's a gap at the top
svg h=600
<g data-at="a" data-fx="fade"><rect x="520" y="290" width="280" height="237" fill="var(--track)" /><rect x="520" y="290" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="422" text-anchor="end">Greenhouses<tspan dx="14" class="ax">$1,000,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="170" width="280" height="117" fill="var(--line)" /><rect x="520" y="170" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="242" text-anchor="end">Inventory<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="110" width="280" height="57" fill="var(--track)" /><rect x="520" y="110" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="152" text-anchor="end">Receivables<tspan dx="14" class="ax">$250,000</tspan></text>
<g data-at="a" data-fx="fade"><rect x="520" y="50" width="280" height="57" fill="var(--line)" /><rect x="520" y="50" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="a" data-fx="fade" x="494" y="92" text-anchor="end">Cash<tspan dx="14" class="ax">$250,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="880" y="458" width="280" height="69" fill="var(--track)" /><rect x="880" y="458" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1186" y="506">Stock<tspan dx="14" class="ax">$300,000</tspan></text>
<g data-at="r" data-fx="fade"><rect x="880" y="340" width="280" height="115" fill="var(--line)" /><rect x="880" y="340" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="r" data-fx="fade" x="1186" y="411">Retained earnings<tspan dx="14" class="ax">$490,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="880" y="220" width="280" height="117" fill="var(--track)" /><rect x="880" y="220" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1186" y="292">Bank loan<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="p" data-fx="fade"><rect x="880" y="100" width="280" height="117" fill="var(--line)" /><rect x="880" y="100" width="280" height="5" fill="var(--quiet)" /></g>
<text data-at="p" data-fx="fade" x="1186" y="172">Payables<tspan dx="14" class="ax">$500,000</tspan></text>
<bar x="880" y="50" width="280" height="46" class="hatch" data-at="gap" data-fx="fade" />
<g data-at="new" data-fx="fade"><rect x="880" y="50" width="280" height="47" fill="var(--tint)" /><rect x="880" y="50" width="280" height="5" fill="var(--green)" /></g>
<text data-at="new" data-fx="fade" x="1186" y="87" font-weight="500">New money<tspan dx="14" class="ax">$210,000</tspan></text>
<path d="M500 531H1180" stroke="var(--text)" stroke-width="3" /><text data-at="a" x="660" y="586" text-anchor="middle" font-weight="500">Assets</text><text data-at="s" x="1020" y="586" text-anchor="middle" font-weight="500">Who pays for them</text>
```

[a] The left side grows with sales. More trees need more room, and the greenhouses are full already. So every asset goes up by 25%, and now it's $2,000,000. [p] On the right, payables grow by themselves. If you buy more, you owe your suppliers more, without asking anybody. They're called spontaneous liabilities. [r] Retained earnings go up by the $90,000 that we kept. [s] But the bank loan and the stock don't move. Nobody has decided to change them. [gap] So the right side only gets to $1,790,000, and there's your gap. [new] $210,000. Sun Bear has to borrow it, or sell stock. Either way, it's called external financing needed.

## The same thing in one line (efn)

```screen
# Growth in assets, less what pays for itself
[left 68]
bridge h=430 $
- @a (start) More assets | 400,000
- @b gray Payables grow | -100,000
- @c gray Income it keeps | -90,000
- @d (total) Still needed | 210,000
text @e Use the **increase**, not the whole balance
[right]
image city-safety-hub 1:1 w=380
```

You don't have to draw both sides on the exam. Just look at what changes. [a] Assets run at 80% of sales, and sales go up by $500,000. So assets go up by $400,000. [b] Payables run at 20%, so they bring in $100,000. [c] The company keeps $90,000 of its income. [d] What's left is $210,000. [e] Watch out for two things here. For assets and payables, use the increase in sales. But for the income, use all of next year's sales, because the whole year's profit is new money. And take out the dividends first.

## What moves the number? (move)

```screen
# Which decision closes the gap?
[left 68]
columns h=470 $
- @a gray The plan | 210,000
- @b2 gray No dividend | 150,000
- @c2 green Room in the greenhouses | 10,000
- @d2 gray Customers pay later | 272,500
[right]
image working-capital-pipes 1:1 w=380
```

So how could Sun Bear make that number smaller? [a] We're at $210,000. It could skip the dividend, and keep the other $60,000. [b2] Now it's $150,000. And what if the greenhouses weren't full? Then they wouldn't have to grow, and that's $200,000 it doesn't have to spend. [c2] It'd need only $10,000. So look for the words "full capacity" in a question. They change the answer more than anything else. It can go the other way, too. Say customers take longer to pay, and receivables end up at $312,500 instead of $250,000. [d2] Then it needs another $62,500. That's money sitting with the customers.

## What does each account go with? (turn)

```screen
# Inventory goes with cost, not with sales
table Year 2 | Driven by | Turnover | Balance
- @a Receivables | @a1 Credit sales, $2,500,000 | @a2 ÷ 10 | @a3 $250,000
- (hl@h) @b Inventory | @b1 Cost of goods sold, $1,500,000 | @b2 ÷ 3 | @b3 $500,000
- @c Payables | @c1 Purchases | |
note @d Or use days ;; @d2 The amount for one day, times the number of days
```

Taking everything as a percentage of sales is quick, but it's rough. There's a better way for the accounts that move every day. You've used turnover ratios to look back. Now turn them around. [a] Receivables come [a1] from credit sales. If Sun Bear collects 10 times a year, [a2] divide by 10, [a3] and you get $250,000. [b] Inventory comes [b1] from the cost of goods sold. [h] This is the one that people miss. The trees are on the books at what they cost, not at what they'll sell for. [b2] They turn 3 times a year, [b3] so that's $500,000. [c] And payables come [c1] from purchases. [d] If a question gives you days, it's the same idea. [d2] Find the amount for one day, and multiply.

## Your turn: two balances (try)

```screen
# What should Cub project?
[left 62]
table tight Cub Co., next year | Amount
- @t1 Credit sales | $2,920,000
- @t2 Cost of goods sold | $1,460,000
- @t3 Collects from customers in | 45 days
- @t4 Holds its inventory for | 50 days
[right]
countdown Use a 365-day year
image eoq-order-cycle 1:1 w=290
--- @go
# One day, times the number of days
table Cub Co. | One day | Days | Balance
- @g1 Receivables | $8,000 | 45 | @g2 $360,000
- @g3 Inventory | $4,000 | 50 | @g4 $200,000
```

You do one with days. [t1] Cub Co. expects credit sales of $2,920,000 next year, [t2] and a cost of goods sold of $1,460,000. [t3] It collects from its customers in 45 days, [t4] and it holds its inventory for 50. What should it project for receivables, and for inventory? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] Divide the sales by 365, and that's $8,000 a day. [g2] 45 days of it is $360,000. [g3] For inventory, use the cost. It's $4,000 a day, [g4] and 50 days of that is $200,000. If you got $400,000, you used the sales.

## Does the plan make sense? (test)

```screen
# Test the plan before you believe it
table Ask | Sun Bear
- @a Is the growth reasonable? | @a2 25%, and its industry grows 5%
- @b Do the costs fit with inflation? | @b2 Compare with the price index
- @c Will it keep its promises to the bank? | @c2 Debt to equity goes from 1.29 to 1.53
--- @m
# How good were the last forecasts?
table Sales | Forecast | Actual | Miss
- @m1 First quarter | $480,000 | $450,000 | -$30,000
- @m1+0.3 Second quarter | $620,000 | $590,000 | -$30,000
- @m1+0.6 Third quarter | $500,000 | $515,000 | $15,000
eq @m2 Without the signs, the average miss is | **$25,000**
eq @m3 With the signs, it's -$15,000, | **so they run too high**
```

And then somebody has to ask if any of this makes sense. [a] Sun Bear says 25%. [a2] If the industry's growing at 5%, there had better be a reason, like a big new customer. [b] Are the costs going up about as fast as prices are? [b2] There's an index for that. [c] And run the ratios on the new statements, just like you would on the old ones. Say Sun Bear borrows the whole $210,000. [c2] Its debt to equity goes from 1.29 to 1.53. If the bank's limit is 1.5, then the loan that fixes the plan breaks the promise. So maybe it sells some stock instead. [m] It also helps to look at how good the old forecasts were. [m1] Here are three of them. [m2] Take away the signs, and average the misses. That's $25,000. It's called the mean absolute deviation, or {MAD|mad}, and it tells you how far off they usually are. [m3] Now leave the signs in, and it's minus $15,000. That's called bias. So they don't just miss. They lean one way. Somebody's an optimist.

## Inventory for Kodiak (question)

Here's one from the book. You've got sales, a gross margin, a number of days, and a turnover. You only need three of those. So before you calculate anything, ask what inventory goes with. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# From sales to cost, and then the turnover
[left 54]
table Kodiak | Amount
- @a Sales | $5,475,000
- @b Cost of goods sold, 60% | $3,285,000
- (total) @c Divided by 5 | $657,000
[right]
answers
- @x1 $438,000 ;; Uses the 40% margin
- @x2 $600,000 ;; That's receivables
- @ok $657,000
- @x3 $1,095,000 ;; Uses sales
```

[a] Sales are $5,475,000. [b] The gross margin is 40%, so the cost is the other 60%, $3,285,000. [c] It turns 5 times a year, so divide by 5. $657,000, [ok] and that's the answer. [x1] $438,000 takes 40% of sales, and calls that the cost. The 40% is the profit. [x2] $600,000 is a good number, but it's receivables. That's where the 40 days goes. [x3] And $1,095,000 divides the sales by 5. It never got from sales to cost.

## Where to go next (outro)

So when a plan says that sales will grow, ask who's going to pay for it. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll test the plan's profit. We'll see how a company can sell every bike it planned to and make nothing at all, and when it pays to replace people with a machine. [date] See you there.
