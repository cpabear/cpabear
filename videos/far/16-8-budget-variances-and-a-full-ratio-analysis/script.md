---
number: 16.8
title: Budget variances, and a full ratio analysis
subtitle: Sales beat the plan, so why did income miss it?
bear: graduate
links: Financial Ratio Analysis: the chapter, practice questions, and a simulation
---

## Good news, bad news (hook)

```screen
# Sales beat the budget, and income missed it
table Grizzly Inc., Year 2 | Budget | Actual
- @a Sales revenue | $1,000,000 | @b $1,100,000
- @c Operating income | $150,000 | @d $130,000
big @q Where did the money go?
```

It's January, and Grizzly's board has two numbers in front of it. [a] The company planned to sell $1,000,000 of goods, [b] and it sold $1,100,000. Everybody's happy. [c] It also planned to earn $150,000 from operations. [d] It earned $130,000. [q] So Grizzly sold more than it planned, and made less. The board wants to know why, and you're the one who has to explain it. [title] In this video, we'll follow the money from the budget to the actual results. Then we'll use the ratios from the last two videos to find out what happened.

## Does it help income? (rule)

```screen
# Ask one thing: does it raise income?
text @v A variance is the difference between budget and actual.
table | Favorable (F) | Unfavorable (U)
- @f Income is | Higher than planned | @u Lower than planned
- @r Revenue | @r1 Above budget | @r2 Below budget
- @c Cost or expense | @c1 Below budget | @c2 Above budget
--- @go
# Only two of these lines helped
table | Budget | Actual | Variance
- @s Sales revenue | $1,000,000 | $1,100,000 | @s1 $100,000 F
- @g Cost of goods sold | 600,000 | 715,000 | @g1 115,000 U
- @ad Advertising | 60,000 | 40,000 | @ad1 20,000 F
- @o Other expenses | 190,000 | 215,000 | @o1 25,000 U
- (double) @t Operating income | $150,000 | $130,000 | @t1 $20,000 U
```

[v] The difference between the budget and the actual amount is a variance. And it has a direction. [f] It's favorable if it makes income higher than planned, [u] and unfavorable if it makes income lower. [r] So for revenue, [r1] more is favorable, [r2] and less is unfavorable. [c] For a cost, turn it around. [c1] Spending less is favorable, [c2] and spending more is unfavorable. Don't look at whether the number is bigger. Ask what it does to income. [go] Now try it on Grizzly. [s] Sales are $100,000 over the budget. [s1] That's favorable. [g] Cost of goods sold is $115,000 over. It's a cost, [g1] so that's unfavorable. [ad] Advertising came in $20,000 under. [ad1] Favorable. [o] Other expenses ran $25,000 over, [o1] unfavorable. [t] Put them together, and operating income [t1] is $20,000 worse than the plan.

## Walk from the budget to the result (walk)

```screen
# The extra sales were gone in one step
bridge h=520 $
- @b (start) Budget | 150,000
- @s Sales | +100,000
- @g Cost of goods | -115,000
- @a Advertising | +20,000
- @o Other | -25,000
- @t (total) Actual | 130,000
```

Here's the same thing as a picture. [b] Start with the plan, $150,000. [s] The extra sales should take income up to $250,000. [g] But cost of goods sold takes back all of it, and $15,000 more. [a] Lower advertising gives a little back. [o] Other expenses take it away again. [t] And you land on $130,000. Now you can see where to look first. The biggest step down is cost of goods sold. The others are small beside it.

## Some of it came with the sales (volume)

```screen
# Selling more should cost more
stack @all max=115 Cost of goods sold over budget: $115,000
- @vol gray 60 $60,000 ;; Comes with the extra sales
- @rest green 55 $55,000 ;; Still to explain
eq @plan Budgeted cost: | @plan2 $600,000 ÷ $1,000,000 = 60% of sales
eq @v1 Cost of the extra sales: | @v1 $100,000 × 60% | @v2 = $60,000
--- @m
# Each sale earned less than planned
table | Budget | Actual
- @m1 Net sales | $1,000,000 | $1,100,000
- @m2 Gross profit | $400,000 | $385,000
- (hl@m3) @m3 Gross profit margin | 40% | 35%
text @why Lower prices, or higher costs? Go and ask.
```

[all] So was somebody careless with $115,000? Not so fast. If you sell more, you use up more goods. [plan] The budget had $600,000 of cost for $1,000,000 of sales. [plan2] That's 60 cents for each dollar of sales. [v1] So on an extra $100,000 of sales, [v2] you'd expect another $60,000 of cost. [vol] Nobody did anything wrong there. [rest] That leaves $55,000 that the extra sales don't explain. This is the part that matters. [m] And one ratio shows you what it is. [m1] Compare the sales [m2] with the gross profit. Grizzly sold more, and it kept less. [m3] The gross profit margin fell from 40% to 35%. [why] Either prices went down, or goods cost more. These numbers can't tell you which one. You have to go and ask.

## Read them with care (care)

```screen
# Favorable doesn't mean good
list
- @a Advertising, $20,000 F ;; @a1 Saving money, or losing next year's customers?
- @b All expenses together, $5,000 U ;; @b1 A $20,000 F is hiding a $25,000 U.
- @c The budget itself ;; @c1 If the plan wasn't realistic, neither is the variance.
note @d A variance tells you where to look ;; @d1 It doesn't tell you why.
```

Before you write anything down, there are three traps. [a] Advertising has a favorable variance. Is that good? It raised this year's income, so the label is right. [a1] But if Grizzly stopped advertising, it may lose customers later. Favorable is about income, not about good management. [b] Next, look at the two expense lines together. They're only $5,000 over, and that sounds fine. [b1] But one variance is hiding the other. When you add them up, you lose the problem. [c] And last, look at the budget. [c1] If nobody could've met it, the variances don't mean much. [d] So a variance tells you where to look. [d1] It doesn't tell you why. For that, you need more evidence.

## Can it pay its bills? (bills)

```screen
# More in inventory, less to pay bills with
table | Year 1 | Year 2 | 
- @a Current ratio | 2.00 | @a1 $306,000 ÷ $170,000 | @a2 1.80
- @b Quick ratio | 1.11 | @b1 $140,000 ÷ $170,000 | @b2 0.82
- @c Inventory turnover | 6.0 | @c1 $715,000 ÷ $143,000 | @c2 5.0
- @d Days in inventory | 61 | @d1 365 ÷ 5.0 | @d2 73
```

So let's do a full ratio analysis, and compare this year with last year. Start with liquidity. [a] The current ratio was 2.00. [a1] Now it's $306,000 of current assets over $170,000 of current liabilities, [a2] and that's 1.80. A little lower, but it looks all right. [b] The quick ratio isn't all right. [b1] Take out the inventory and the prepaids, [b2] and it went from 1.11 to 0.82. It's below one now. So what is Grizzly holding? [c] Inventory. It used to turn over six times a year. [c1] This year, it's cost of goods sold over average inventory, [c2] and that's five. [d] In days, [d1] goods used to wait 61 days, [d2] and now they wait 73. Grizzly is selling more, and still, more goods are sitting in the warehouse.

## Why did the return fall? (returns)

```screen
# Two of the three levers didn't move
table | Year 1 | Year 2
- @a Return on equity | 25% | @a1 20%
- (hl@b) @b Net profit margin | 10% | @b1 8%
- @c Total asset turnover | 1.25 | @c1 1.25
- @d Equity multiplier | 2.0 | @d1 2.0
- @e Times interest earned | 9.3 | @e1 6.5
```

Now the owners. [a] Return on equity fell from 25% [a1] to 20%. You know how to take that apart. [b] Net profit margin went from 10% [b1] to 8%. [c] Asset turnover was 1.25, [c1] and it still is. [d] The equity multiplier was 2.0, [d1] and it still is. So it isn't the assets, and it isn't the debt. The whole drop comes from the margin. That's the same thing the variances told us. [e] One more. Times interest earned went from 9.3 [e1] to 6.5. Grizzly can still pay its interest, but it has less room than it had.

## What you tell the board (board)

```screen
# Four numbers, one story
doc Notes for the board ;; Grizzly Inc., Year 2
- @a Sales beat the budget | $100,000 F
- @b But each sale earned less | Margin 40% to 35%
- @c Goods are selling more slowly | 61 to 73 days
- @d Cash is tighter | Quick ratio 0.82
- (hl@e) @e To find out: did prices fall, or did costs rise? |
```

So what do you tell the board? You don't read them a list of ratios. You tell them one story. [a] We sold more than we planned. [b] But we made less on each sale, and that cost more than the extra sales brought in. [c] Goods are taking longer to sell, [d] so more of our money is in inventory, and less of it is ready to pay the bills. [e] And here's what we still have to find out. Did we cut our prices, or did our costs go up? That's a real answer. It says what happened, how you know, and what to ask next.

## The whole thing on one screen (recap)

```screen
# From a variance to an answer
recap
- @r1 Favorable | @r1 It raises income
- @r2 Unfavorable | @r2 It lowers income
- @r3 Cost over budget | @r3 Did sales go up too?
- @r4 Expenses that net out | @r4 Look at each line
- @r5 Ratios | @r5 Compare them with last year
- @r6 Return on equity | @r6 Find the lever that moved
```

Here's the whole thing. [r1] A variance is favorable if it raises income, [r2] and unfavorable if it lowers it. [r3] When a cost runs over, check whether sales went up too. [r4] Don't let one line hide another. [r5] A ratio says more when you compare it with last year's. [r6] And when the return on equity changes, find the lever that moved.

## Your turn (question)

Now you try one from the book. Bear Co. also sold more than it planned. You need two variances. For each one, ask what it does to income. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Over budget on a cost is unfavorable
[left 52]
table | Variance
- @w1 Sales, $840,000 - $800,000 | $40,000 F
- @w2 Cost, $520,000 - $480,000 | 40,000 U
- @w3 Expenses, $200,000 - $190,000 | 10,000 F
- (double) @ok Income, ==@chk $130,000 - $120,000== | $10,000 F
[right]
answers
- @x1 $40,000 favorable; $10,000 favorable ;; A cost overrun lowers income
- @x2 $40,000 favorable; $90,000 favorable ;; Adds all three
- @x3 $40,000 unfavorable; $10,000 unfavorable ;; Spending less raises income
- @ok $40,000 unfavorable; $10,000 favorable
```

[w1] Sales came in $40,000 over the budget. That's favorable. [w2] Cost of goods sold is $40,000 over, too. But it's a cost, so that's unfavorable. The first two cancel each other. [w3] Operating expenses came in $10,000 under, and that's favorable. [ok] So operating income is $10,000 better than the plan. [chk] You can check it. The budget was $120,000, and the actual was $130,000. [x1] The first choice calls the cost overrun favorable. [x2] The second does too, and then adds everything up. [x3] And the third treats lower expenses as bad news, but spending less raises income.

## The end of the series (outro)

And that's the last video in the FAR series. [links] The full chapter is free on cpabear.com, with its practice questions, and a simulation where you do this same analysis for another company. [date] If there's a topic you're still not sure about, go back to its video, and then do its questions. Good luck on the exam.
