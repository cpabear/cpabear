---
number: 4.4
title: Pro forma statements // and the money still missing
subtitle: Growth has to be paid for
bear: watering-can
voice: Wren
spoken: shine
links: Budgeting, Forecasting, and Projection: the chapter, its practice questions, and a simulation
---

## A good year, and a hole in it (hook)

```screen
# __@ti1* Pro forma statements__ show a year before it happens
cards h=230
- @a ![report] Income statement ;; If the plan works
- @b ![tilted-scale] Balance sheet ;; If the plan works
- @c ![cash] Cash flows ;; If the plan works
--- @sun
# Where will __@ti2=yellow $210,000__ come from?
[left 42]
image tree 1:1 w=460
[right]
table Sun Bear Gardens, next year | Plan
- @g1 Growth in sales | ((@g2=black 25%))
- @n1 Net income | ((@n2=black $150,000))
- @m1 Money still missing | __@m2=yellow $210,000__
text @m3 It is not __@m4=yellow a mistake__
text @m5 But somebody __@m6* has to find it__
```

[ti1] Pro forma statements show you next year before it happens. [a] You write the income statement, [b] the balance sheet, [c] and the cash flows as if the whole plan came true. [sun] Take Sun Bear Gardens, which grows trees and sells them. Business is good. [g1] Next year, sales should go up by [g2] 25%, [n1] and it'll make [n2] $150,000. So you'd think the last thing it needs is money. [m1] But when you put next year's balance sheet together, it doesn't balance. It's [ti2] [m2] $210,000 short. [m3] That's not [m4] a mistake in the spreadsheet. [m5] It's money that [m6] somebody has to come up with, or the plan can't happen. [title] In this video, we'll build [income] the income statement, [one] then this year's balance sheet, [two] and then next year's. We'll find the hole, [efn] and get to it faster with a formula. Then we'll see [move] what makes it bigger or smaller, [turn] what each account goes with, [cash] and where the cash goes. Last, we'll check [test] if the plan makes any sense.

## Start with the income statement (income)

```screen
# __@ti1 Sales first__, and then everything else
statement Sun Bear Gardens ;; Pro forma income statement | Year 1 | Year 2
- @a Sales, up by 25% | $2,000,000 | @a2 ((@a3 $2,500,000))
- @b All costs, 94% of sales | (1,880,000) | @b2 (2,350,000)
- (double) @c Net income | $120,000 | @c2 ((@c3 $150,000))
--- @fix
# What if some of the costs __@ti9 are fixed__?
table Say $500,000 is fixed | Year 1 | Year 2
- @f1 Sales | $2,000,000 | $2,500,000
- @f2 Variable costs: 69% | (1,380,000) | @f2 (1,725,000)
- @f3 Fixed costs | (500,000) | @f3 __@f3b* (500,000)__
- (total) @f4 Net income | $120,000 | @f4 ((@f5 $275,000))
text @f6 Always ask __@f7* how each cost behaves__
--- @div
# Only part of it __@ti2 stays in the company__
stack max=150000 Year 2 net income: $150,000
- @d (hatch) 60000 __@d2 $60,000__ ;; Paid out as dividends: 40%
- @e green 90000 __@e2* $90,000__ ;; Kept: 60%
text @k It goes into __@k2 retained earnings__
```

You build these in the same order as a budget. So [ti1] sales come first. [a] Year 1 was $2,000,000, [a2] and with 25% more, Year 2 is [a3] $2,500,000. [b] Then come the costs. Here, we'll keep it simple, and say that they're 94% of sales. [b2] That's $2,350,000, [c] [c2] and it leaves [c3] $150,000. In a real plan, you'd split the costs first. [fix] Say $500,000 of them [ti9] are fixed, like the rent and the salaries. [f1] Sales go up by 25%, [f2] and so do the variable costs. [f3] But the fixed ones [f3b] don't move. [f4] So the same growth in sales would give it [f5] $275,000. [f6] So before you build a plan, ask [f7] how each cost behaves. But we'll keep it simple, and stay with $150,000. [div] Now, Sun Bear doesn't keep all of it. [d] It pays 40% of it to the stockholders, [d2] $60,000, as dividends. [e] [ti2] The other [e2] $90,000 stays. [k] On the balance sheet, that goes into [k2] retained earnings. Remember that number.

## This year's balance sheet (one)

```screen
# In Year 1, __@ti1 the two sides match__
svg h=620
<g data-at="a1" data-fx="fade"><rect x="500" y="308" width="240" height="189" fill="var(--track)" /><rect x="500" y="308" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a1" data-fx="fade" x="474" y="416" text-anchor="end">Greenhouses<tspan dx="14" class="ax">$800,000</tspan></text>
<g data-at="a2" data-fx="fade"><rect x="500" y="212" width="240" height="93" fill="var(--line)" /><rect x="500" y="212" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a2" data-fx="fade" x="474" y="272" text-anchor="end">Inventory<tspan dx="14" class="ax">$400,000</tspan></text>
<g data-at="a3" data-fx="fade"><rect x="500" y="164" width="240" height="45" fill="var(--track)" /><rect x="500" y="164" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a3" data-fx="fade" x="474" y="200" text-anchor="end">Receivables<tspan dx="14" class="ax">$200,000</tspan></text>
<g data-at="a4" data-fx="fade"><rect x="500" y="116" width="240" height="45" fill="var(--line)" /><rect x="500" y="116" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a4" data-fx="fade" x="474" y="152" text-anchor="end">Cash<tspan dx="14" class="ax">$200,000</tspan></text>
<g data-at="s1" data-fx="fade"><rect x="800" y="428" width="240" height="69" fill="var(--track)" /><rect x="800" y="428" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="s1" data-fx="fade" x="1066" y="476">Stock<tspan dx="14" class="ax">$300,000</tspan></text>
<g data-at="s2" data-fx="fade"><rect x="800" y="332" width="240" height="93" fill="var(--line)" /><rect x="800" y="332" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="s2" data-fx="fade" x="1066" y="392">Retained earnings<tspan dx="14" class="ax">$400,000</tspan></text>
<g data-at="n" data-fx="fade"><rect x="800" y="212" width="240" height="117" fill="var(--track)" /><rect x="800" y="212" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="n" data-fx="fade" x="1066" y="284">Bank loan<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="p" data-fx="fade"><rect x="800" y="116" width="240" height="93" fill="var(--line)" /><rect x="800" y="116" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="p" data-fx="fade" x="1066" y="176">Payables<tspan dx="14" class="ax">$400,000</tspan></text>
<path d="M470 501H1070" stroke="var(--text)" stroke-width="3" /><text x="620" y="552" text-anchor="middle" font-weight="500">Assets</text><text x="920" y="552" text-anchor="middle" font-weight="500">Who pays for them</text><text data-at="t" x="620" y="602" text-anchor="middle" hl="t+0.3">$1,600,000</text><text data-at="t2" x="920" y="602" text-anchor="middle" hl="t2+0.3">$1,600,000</text>
--- @gr
# What __@ti2 grows with sales__?
buckets h=180
- @x1 ![back-door-to-garden] Grows with sales
  - @x2 Assets: __@x3 80%__ of sales
  - @x6 Greenhouses, too: __@x7 they are full__
  - @x4 Payables: __@x5 20%__ of sales
  - @x8 They are __@x8+0.2 spontaneous__ liabilities
- @y1 ![bank] __@y2=yellow Stays the same__
  - @y3 The bank loan
  - @y4 Stock
```

Here's the balance sheet at the end of Year 1. On the left is everything it owns: [a1] greenhouses, [a2] trees in inventory, [a3] what customers owe it, [a4] and some cash. [t] That's $1,600,000. On the right is who paid for it. The owners did, [s1] with their stock, [s2] and with the earnings they left in. [n] The bank did, with a loan. [p] And the suppliers did, because Sun Bear hasn't paid them yet. [t2] It's the same $1,600,000, so [ti1] the two sides match. They always do, because somebody had to pay for everything that it owns. [gr] So what [ti2] grows when sales grow? [x1] [x2] Assets do. In Year 1, they were $1,600,000, which is [x3] 80% of sales. [x6] Here, that includes the greenhouses, because they're [x7] full. [x4] Payables grow, too, at [x5] 20%. If you buy more, you owe your suppliers more, and you don't have to ask anybody. That's why they're called [x8] spontaneous liabilities. [y1] But some things [y2] stay the same [y3] until somebody decides to change them: the bank loan, [y4] and the stock.

## Next year, they don't match (two)

```screen
# In Year 2, __@ti1=yellow there is a gap__ at the top
svg h=620
<g data-at="a1" data-fx="fade"><rect x="500" y="260" width="240" height="237" fill="var(--track)" /><rect x="500" y="260" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a1" data-fx="fade" x="474" y="392" text-anchor="end">Greenhouses<tspan dx="14" class="ax">$1,000,000</tspan></text>
<g data-at="a2" data-fx="fade"><rect x="500" y="140" width="240" height="117" fill="var(--line)" /><rect x="500" y="140" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a2" data-fx="fade" x="474" y="212" text-anchor="end">Inventory<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="a3" data-fx="fade"><rect x="500" y="80" width="240" height="57" fill="var(--track)" /><rect x="500" y="80" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a3" data-fx="fade" x="474" y="122" text-anchor="end">Receivables<tspan dx="14" class="ax">$250,000</tspan></text>
<g data-at="a4" data-fx="fade"><rect x="500" y="20" width="240" height="57" fill="var(--line)" /><rect x="500" y="20" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="a4" data-fx="fade" x="474" y="62" text-anchor="end">Cash<tspan dx="14" class="ax">$250,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="800" y="428" width="240" height="69" fill="var(--track)" /><rect x="800" y="428" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1066" y="476">Stock<tspan dx="14" class="ax">$300,000</tspan></text>
<g data-at="r" data-fx="fade"><rect x="800" y="310" width="240" height="115" fill="var(--line)" /><rect x="800" y="310" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="r" data-fx="fade" x="1066" y="381">Retained earnings<tspan dx="14" class="ax">$490,000</tspan></text>
<g data-at="s" data-fx="fade"><rect x="800" y="190" width="240" height="117" fill="var(--track)" /><rect x="800" y="190" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="s" data-fx="fade" x="1066" y="262">Bank loan<tspan dx="14" class="ax">$500,000</tspan></text>
<g data-at="p" data-fx="fade"><rect x="800" y="70" width="240" height="117" fill="var(--line)" /><rect x="800" y="70" width="240" height="5" fill="var(--quiet)" /></g>
<text data-at="p" data-fx="fade" x="1066" y="142">Payables<tspan dx="14" class="ax">$500,000</tspan></text>
<bar x="800" y="20" width="240" height="46" class="hatch" data-at="gap" data-fx="fade" />
<text data-at="gap" data-fx="fade" x="1066" y="57" font-weight="500" hl="gap2">Missing<tspan dx="14" class="ax">$210,000</tspan></text>
<path d="M470 501H1070" stroke="var(--text)" stroke-width="3" /><text x="620" y="552" text-anchor="middle" font-weight="500">Assets</text><text x="920" y="552" text-anchor="middle" font-weight="500">Who pays for them</text><text data-at="t" x="620" y="602" text-anchor="middle" hl="t+0.3">$2,000,000</text><text data-at="t2" x="920" y="602" text-anchor="middle" hl="t2+0.3">$1,790,000</text>
--- @nam
# It is called __@ti2* external financing needed__
[left 42]
image taxes-fill-the-gap 1:1 w=460
[right]
list plain
- @o1 Some of the money __@o1b comes from inside__
- @o2 The rest has to come __@o2b* from outside__:
- @o3 __@o3b borrow__, or __@o4 sell stock__
```

Now build Year 2. Every asset goes up by 25%: [a1] the greenhouses, [a2] the inventory, [a3] the receivables, [a4] and the cash. [t] So the left side is $2,000,000. On the right, [p] payables grow by 25%, too. [r] Retained earnings go up by the $90,000 that it kept. [s] And the loan and the stock don't move. [t2] So the right side only gets to $1,790,000, [gap] and [ti1] there's your gap. [gap2] $210,000. [nam] It has a name. It's called [ti2] external financing needed. [o1] Some of the money for growth [o1b] comes from inside the company. [o2] The rest has to come [o2b] from outside. [o3] Sun Bear can [o3b] borrow it, or it can [o4] sell stock. We'll come back to which one.

## The same thing in one line (efn)

```screen
# Growth in assets, less __@ti1 what pays for itself__
bridge h=430 $
- @a (start) More assets | 400,000
- @b gray Payables grow | -100,000
- @c gray Income it keeps | -90,000
- @d (total) Still needed | 210,000
--- @wat
# Two different __@ti2 sales figures__
table What you work out | Which sales | Amount
- @w1 More assets: 80% | @w1 The __@w1b increase__, $500,000 | @w2 $400,000
- @w3 More payables: 20% | @w3 The __@w3b increase__, $500,000 | @w4 $100,000
- @w5 Income it keeps: 6% × 60% | @w5 __@w5b=yellow All of next year__, $2,500,000 | @w6 $90,000
text @w7 The whole year's profit __@w8 is new money__
```

You don't have to draw both sides every time. Just look at what changes. [a] It needs $400,000 more in assets. [b] Payables bring in $100,000, [c] and the income that it keeps brings in $90,000. Those [ti1] pay for themselves. [d] What's left is $210,000. [wat] But be careful, because this uses [ti2] two different sales figures. [w1] Assets are 80% of sales, and you take that times [w1b] the increase, $500,000. [w2] That's the $400,000. [w3] Payables are 20% of [w3b] the increase, [w4] which is $100,000. [w5] But the income is 6% of [w5b] all of next year's sales. [w7] That's because the whole year's profit [w8] is new money. Then you keep 60% of it, after the dividends. [w6] That's the $90,000.

## What moves the number? (move)

```screen
# __@ti1 Which decision__ closes the gap?
columns h=440 $
- @a gray The plan // as it is | 210,000
- @b gray No dividend // __@b2 $60,000 less__ | 150,000
- @c green No new greenhouses // __@c2* $200,000 less__ | 10,000
- @d gray Growing by 10% // __@d2 in place of 25%__ | 40,800
--- @cap
# Is it at __@ti2* full capacity__?
[left 42]
image back-door-to-garden 1:1 w=480
[right]
list plain
- @f1 Full: buildings __@f1b grow with sales__
- @f2 Not full: they __@f2b* do not have to__
text @f3 Say that it uses 80% of them
eq @f4 $2,000,000 ÷ 80% = | @f5 ((@f6 $2,500,000))
```

So how could Sun Bear make that number smaller? [a] It starts at $210,000. [b] It could skip the dividend, and keep [b2] the other $60,000. Then it's $150,000. [c] And what if the greenhouses had room? Then it wouldn't have to build [c2] another $200,000 of them. It'd be short by only $10,000. [d] Or it could grow more slowly. At 10% [d2] in place of 25%, it needs only $40,800. So [ti1] which decision matters most? The greenhouses. [cap] That's why you look for the words [ti2] full capacity. [f1] At full capacity, the buildings [f1b] grow with sales. [f2] With room to spare, they [f2b] don't have to. So how much room is there? [f3] Say Sun Bear uses only 80% of its greenhouses now. [f4] Divide its sales by 80%, [f5] and it could sell [f6] $2,500,000 before it has to build. That's just enough for next year.

## What does each account go with? (turn)

```screen
# Each account goes __@ti0* with its own number__
table Year 2 | Goes with | Turnover | Balance
- @a Receivables | @a1 Credit sales, $2,500,000 | @a2 ÷ 10 | @a3 $250,000
- @b Inventory | @b1 __@b1b* Cost__ of goods sold, $1,500,000 | @b2 ÷ 3 | @b3 $500,000
text @b4 Inventory is on the books __@b5 at cost__
--- @pur
# Payables go __@ti3* with purchases__
stack max=1600000 What it buys in Year 2: __@c3* $1,600,000__
- @c1 gray 1500000 __@c1b $1,500,000__ ;; The goods it sells
- @c2 dark 100000 __@c2b $100,000__ ;; More inventory
eq @c4 $1,600,000 ÷ 3.2 = | @c5 ((@c6 $500,000))
--- @lat
# What if customers __@ti1=yellow pay later__?
[left 38]
image hourglass 1:1 w=440
[right]
table Receivables | Turnover | Balance
- @l1 As planned | 10 | $250,000
- @l2 A little slower | 8 | ((@l3=black $312,500))
- (total) @l4 More money needed | | ((@l5=yellow $62,500))
text @l6 It is sitting __@l7 with its customers__
--- @day
# In days: __@ti2 one day, times the number of days__
table Cub Co. | 365 days | One day | Days | Balance
- @g1 Receivables | $2,920,000 | @g2 $8,000 | @g3 45 | @g4 ((@g4b $360,000))
- @h1 Inventory | $1,460,000 | @h2 $4,000 | @h3 50 | @h4 ((@h4b $200,000))
text @h5 With sales in place of cost, inventory would be __@h6=yellow $400,000__
```

Taking everything as a percent of sales is quick, but it's rough. It's better to use [ti0] turnover ratios, because each account has its own. [a] Receivables come [a1] from credit sales. If Sun Bear collects 10 times a year, [a2] divide by 10, [a3] and it's $250,000. [b] Inventory comes [b1] from [b1b] the cost of goods sold. Why not sales? [b4] Because inventory is on the books [b5] at cost, and not at the price that you'll sell it for. [b2] It turns 3 times a year, [b3] so that's $500,000. [pur] Payables come [ti3] from purchases. [c1] Sun Bear has to buy the goods that it sells, [c1b] $1,500,000, [c2] and [c2b] $100,000 more, because its inventory is growing. [c3] So it buys $1,600,000. [c4] If it pays its suppliers 3.2 times a year, [c5] payables are [c6] $500,000. [lat] So what if customers [ti1] pay later? [l1] The plan says that it collects 10 times a year. [l2] If it's only 8 times, receivables are [l3] $312,500. [l4] That's another [l5] $62,500 that Sun Bear has to find. [l6] The money is sitting [l7] with its customers. [day] If you're given days, find [ti2] one day's amount first. [g1] Cub Co. expects credit sales of $2,920,000. [g2] Divide by 365, and that's $8,000 a day. [g3] It collects in 45 days, [g4] so receivables are [g4b] $360,000. [h1] Its cost of goods sold is $1,460,000, [h2] or $4,000 a day. [h3] It holds its inventory for 50 days, [h4] so that's [h4b] $200,000. [h5] If you used sales by mistake, you'd get [h6] $400,000.

## Where does the cash go? (cash)

```screen
# Most of the new money __@ti1 goes into growth__
statement Sun Bear Gardens ;; Pro forma cash flows | Year 2
- @a Net income | $150,000
- @b More receivables and inventory | (150,000)
- @c More payables | 100,000
- @d More greenhouses, net | (200,000)
- @e Dividends | (60,000)
- @f New money | 210,000
- (double) @g Increase in cash | ((@g2 $50,000))
--- @ck
# And cash __@ti2* matches the balance sheet__
bridge h=380 $
- @h (start) Cash in Year 1 | 200,000
- @h1 green More // cash | 50,000
- @h2 (total) Cash in Year 2 | 250,000
text @h3 So the three statements __@h4 agree__
```

Now you can write the cash flows from the same numbers. [a] Start with the income. [b] Receivables and inventory take $150,000, [c] and payables give back $100,000. [d] The greenhouses take $200,000, after depreciation. [e] The dividends take $60,000, [f] and the new money brings in $210,000. [g] So cash goes up by [g2] $50,000. Look at where the money went. Nearly all of it went [ti1] into growth. [ck] Now check it. [h] The balance sheet had $200,000 of cash in Year 1. [h1] Add the $50,000, [h2] and that's $250,000. It's [ti2] the same number that we put on Year 2's balance sheet, [h3] so the three statements [h4] agree. If they don't, something's missing.

## Does the plan make sense? (test)

```screen
# Test the plan __@ti1 before you believe it__
cards h=230
- @a ![dotted-trend] Is the growth reasonable? ;; @a2 Sun Bear Gardens: 25%. Its industry: 5%
- @b ![price-basket] Do the costs fit inflation? ;; @b2 Check the Consumer Price Index
text @a3 To grow that fast, it has to __@a4 take customers from others__
--- @cov
# Would a loan __@ti2=yellow break a promise__ to the bank?
[left 36]
image covenant-tripwire 1:1 w=420
[right]
table If it borrows $210,000 | Year 1 | Year 2
- @c1 Liabilities | $900,000 | @c1 $1,210,000
- @cq Equity | $700,000 | @cq $790,000
- (total) @c2 Debt to equity | 1.29 | @c3 ((@c4=yellow 1.53))
text @c5 The bank's limit is __@c5b 1.50__
--- @mix
# A little stock __@ti3* fixes it__
stack max=210000 New money: $210,000
- @m1 gray 200000 __@m1b $200,000__ ;; Borrow
- @m2 green 10000 __@m2b $10,000__ ;; Stock
eq @m3 $1,200,000 ÷ $800,000 = | @m4 ((@m5 1.50))
```

Last, ask if [ti1] any of this makes sense. [a] Is the growth reasonable? [a2] Sun Bear says 25%, but its industry is growing at 5%. [a3] So it has to [a4] take customers from somebody else. Is there a reason to believe that, like a big new contract? [b] And do the costs fit with inflation? [b2] Check them against the Consumer Price Index. [cov] Then run the ratios on the new statements. Say it borrows the whole $210,000. [c1] Add up all of the liabilities, [cq] and divide by the equity. [c2] Debt to equity goes from 1.29 [c3] to [c4] 1.53. [c5] If the bank's limit is [c5b] 1.50, then the loan that fixes the plan [ti2] breaks a promise to the bank. [mix] So how about a mix? [m1] It could borrow [m1b] $200,000, [m2] and sell [m2b] $10,000 of stock. [m3] Then debt is $1,200,000, equity is $800,000, [m4] and the ratio is exactly [m5] 1.50. [ti3] That works.

## The whole thing on one screen (recap)

```screen
# How do you find __@ti1 the missing money__?
recap
- @r1 :trending-up: Sales | @r1b They come __@r1c* first__
- @r2 :warehouse: Assets | @r2b __@r2c* Grow with sales__, if the company is full
- @r3 :truck: Payables | @r3b __@r3c* Grow by themselves__
- @r4 :piggy-bank: Income it keeps | @r4b __@r4c* After dividends__
- @r5 :hand-coins: What is left | @r5b __@r5c* Borrow it__, or sell stock
```

So here's how you find [ti1] the missing money. [r1] Start with sales, [r1b] [r1c] because everything follows them. [r2] Work out how much the assets [r2b] [r2c] have to grow. [r3] Take off the payables, [r3b] which [r3c] grow by themselves. [r4] Take off the income that it keeps, [r4b] [r4c] after dividends. [r5] And what's left, [r5b] it has to [r5c] borrow, or get by selling stock.

## Where to go next (outro)

[links] So when a plan says that sales will grow, ask who's going to pay for it. [next] In the next video, we'll test the plan's profit. We'll see how a company can sell every bike it planned to and make nothing at all, and when it pays to replace people with a machine.
