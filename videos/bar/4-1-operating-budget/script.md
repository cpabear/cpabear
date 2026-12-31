---
number: 4.1
title: From a sales forecast // to a purchase order
subtitle: Start at the end, and work backward
bear: knitting
question: MCQ-BAR-00203
---

## An easy order (hook)

```screen
# How much wool should Koala buy?
[left 50]
image budget-blueprint-desk 1:1 w=440
[right]
table Koala's wool, October | Pounds
- @a 1,000 blankets × 3 pounds | 3,000
- (hl@b2) @b What it should buy | 3,600
```

Koala Inc. makes wool blankets. It thinks it'll sell 1,000 of them in October, and each one takes 3 pounds of wool. So how much wool should it buy? [a] 1,000 times 3 is 3,000 pounds. That's an easy order to write. But if Koala sends it, it'll come up short. [b] It should buy 3,600. So where do the other 600 pounds come from? [b2] They come from things that nobody will buy in October. [title] In this video, we'll start with a sales forecast and work backward, one step at a time, until we get to that purchase order.

## Everything hangs from sales (map)

```screen
# Every budget hangs from the sales forecast
tree
- @s Sales
  - @p Production
    - @m Materials
    - @l Labor
    - @o Overhead
  - @x Selling and admin
note @c Together, they feed the cash budget ;; And then the budgeted financial statements
```

In FAR, somebody handed you a budget, and you compared the results with it. Now you're the one who has to build it. The whole set is called the master budget, and it has an order. [s] It starts with sales: how many units, and at what price. [p] Sales tell you how many to make. [m] What you make tells you how much material to buy, [l] how many hours of labor you need, [o] and how much overhead to expect. [x] Selling and admin costs come right from sales. All of that is the operating budget. [c] Then it feeds the cash budget, and at the very end, the budgeted statements. So if the sales forecast is wrong, everything under it is wrong, too. That's why you can't start anywhere else.

## How many to make (make)

```screen
# Koala needs 1,300, and it has 200
[left 66]
stack @n max=1300 What October needs
- @n1 gray 1000 1,000 ;; Blankets to sell
- @n2 gray 300 300 ;; On the shelf at the end
stack @h max=1300 Where they come from
- @h1 gray 200 200 ;; On hand
- @h2 green 1100 1,100 ;; Blankets to make
note @pol 20% of next month's sales on the shelf ;; @pol2 October 1,000, November 1,500
[right]
image plan 1:1 w=380
```

Let's start with the blankets. Koala doesn't want to run out in the first week of a month. So it has a policy. [pol] It ends every month with 20% of the next month's sales on the shelf. [pol2] The forecast is 1,000 for October, and 1,500 for November. [n] So what does October need? [n1] The 1,000 blankets it'll sell. [n2] And 300 to leave on the shelf, which is 20% of November. That's 1,300. [h] Now, where do they come from? [h1] Some of them are here already. September ended with 20% of October's sales, so there's 200 on hand. [h2] Koala has to make the rest, 1,100. The two bars are always the same length. What you need is what you have, plus what you make. If you can draw this, you never have to memorize which one to add and which one to subtract.

## The next month (next)

```screen
# One month's ending is the next one's beginning
[left 70]
table Blankets | October | November
- @a Sales | 1,000 | @a2 1,500
- @b Plus the ending stock | 300 | @b2 400
- @c Less the beginning stock | 200 | @c2 300
- (total) @d To make | 1,100 | @d2 1,600
note @w December's forecast is 2,000 ;; You need a month further out at every step
[right]
image trend 1:1 w=360
```

Here's the same thing as a schedule, the way you'd see it on the exam. [a] Sales, [b] plus what you want at the end, [c] less what you had at the start. [d] 1,100. And we need November, too. You'll see why in a minute. [a2] It sells 1,500. [w] The forecast for December is 2,000, [b2] so November has to end with 400. [c2] And it starts with 300, because that's what October left behind. [d2] So it makes 1,600. Look at the 300. It's in both months, once as the end, and once as the beginning. If a question gives you a policy, you get both numbers from it. A lot of people use the ending one and forget that the shelf wasn't empty at the start.

## Now do it again, in pounds (wool)

```screen
# The same two bars, in pounds
[left 66]
stack @n max=4260 What October needs
- @n1 gray 3300 3,300 ;; For 1,100 blankets
- @n2 gray 960 960 ;; For the end
stack @h max=4260 Where it comes from
- @h1 gray 660 660 ;; On hand
- @h2 green 3600 3,600 ;; Pounds to buy
note @pol 20% of next month's wool on hand ;; @pol2 November makes 1,600 blankets, or 4,800 pounds
[right]
image calendar 1:1 w=380
```

Now the wool, and it's the same picture in pounds. [n] What does October need? [n1] It's making 1,100 blankets, at 3 pounds each, so 3,300 pounds. That's the first mistake in the easy order. The weavers use wool for every blanket they make, and not just for the ones that sell. [pol] Koala also keeps some wool in reserve, 20% of what the next month will use. [pol2] That's why we needed November. It makes 1,600 blankets, so it'll use 4,800 pounds. [n2] 20% of that is 960. [h] So it needs 4,260 pounds in all. [h1] It has 660, which is 20% of October's 3,300. [h2] And it buys the rest. 3,600 pounds. There's the purchase order.

## Put dollars on it (cost)

```screen
# Which units go with which budget?
[left 70]
table October | Working | Cost
- @a Wool purchases | 3,600 pounds × $8 | $28,800
- @b Direct labor | 1,100 × 0.5 hours × $20 | $11,000
- @s Sales revenue | 1,000 × $150 | $150,000
note @tr Labor goes with the blankets it makes ;; @tr2 At 1,000 blankets, you'd be $1,000 short
[right]
image dashboard-inspector 1:1 w=360
```

Then you put dollars on it. [a] Wool costs $8 a pound, so the order is for $28,800. [b] Labor is easier. You can't keep hours on a shelf, so there's no ending stock to plan for. It's half an hour a blanket, at $20 an hour. [tr] But which blankets? It's the 1,100 that Koala makes, not the 1,000 that it sells. [tr2] Use 1,000, and you're $1,000 short on payroll. Only two things here go by the units sold: [s] sales revenue, at $150 a blanket, and selling costs like commissions. Overhead goes with production, and it's split into its variable part and its fixed part. That way, somebody can make a flexible budget out of it later.

## What if November changes? (ripple)

```screen
# November's forecast moves October's order
[left 70]
table If November is | 1,500 | 1,650
- @a October's production | 1,100 | @a2 1,130
- @b November's production | 1,600 | @b2 1,720
- (hl@d) @c October's wool to buy | 3,600 | @c2 3,762
[right]
image eoq-order-cycle 1:1 w=360
```

Here's what makes this hard to do in your head. Say the sales team calls, and they've raised the November forecast by 10%, to 1,650. Nothing about October's sales has changed. Does the October order change? [a] October has to leave more blankets on the shelf, 330 instead of 300. [a2] So it makes 30 more. [b] November makes more, too, [b2] so it uses more wool, and October has to leave more wool behind. [c] You put both of those together, [c2] and the order goes up by 162 pounds. [d] That's this month's order, because of next month's sales. So a budget gets everybody working from the same forecast. The sales team, the weavers, and the person who buys the wool can't each have their own.

## Your turn (try)

```screen
# Sales are going down this time
[left 58]
table tight Koala's wool socks | Plan
- @t1 January sales | 2,000 pairs
- @t1b February sales | 1,600 pairs
- @t2 On the shelf | 25% of next month
- @t3 Labor for a pair | 0.2 hours, at $20
[right]
countdown Pairs to make, and labor
image factory 1:1 w=290
--- @go
# So it makes fewer than it sells
[left 68]
table January | Pairs
- @g1 Sales | 2,000
- @g2 Plus the end: 25% of 1,600 | 400
- @g3 Less the start: 25% of 2,000 | 500
- (total) @g4 To make | 1,900
eq @g5 1,900 × 0.2 hours × $20 | @g6 **= $7,600**
[right]
image scale 1:1 w=380
```

You try one. Koala makes wool socks, too, [t1] and it plans to sell 2,000 pairs in January, [t1b] and 1,600 in February. [t2] For socks, the policy is 25% of the next month's sales. [t3] A pair takes 0.2 hours, at $20 an hour. How many pairs should it make in January, and what will the labor cost? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] It sells 2,000. [g2] It has to end with 25% of February, which is 400. [g3] And it started with 25% of January, which is 500. [g4] So it makes 1,900. That's fewer than it sells, because it needs less on the shelf than it used to. When sales are growing, you make more than you sell. When they're falling, you make less. That's a good way to check your answer. [g5] And the labor goes with the 1,900. [g6] $7,600.

## Units for Polar (question)

Here's one from the book. You're looking for units, and you've been given one number that you don't need. Before you work it out, look at the two months. Should the answer be more than April's sales, or less? [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sales are growing, so it makes more
[left 54]
table Polar, April | Units
- @a Sales | 8,000
- @b Plus 25% of 10,000 | 2,500
- @c Less 25% of 8,000 | 2,000
- (total) @d To produce | 8,500
[right]
answers
- @x1 7,500 ;; It's backward
- @x2 8,000 ;; Forgets the shelf
- @ok 8,500
- @x3 10,500 ;; Forgets what's on hand
```

[a] April sells 8,000. [b] It has to end with 25% of May, and that's 2,500. [c] It started with 25% of April, so there's 2,000 on hand already. [d] That leaves 8,500 to make, [ok] and there's the answer. [x1] 7,500 is backward. It adds what's on hand, and subtracts what you want at the end. You could've crossed it out before you started, because sales are growing, so Polar has to make more than it sells. [x2] 8,000 just makes what it sells. [x3] And 10,500 adds the ending stock, but it forgets that the shelf wasn't empty. The $40 price is for the sales budget. You don't need it here.

## Where to go next (outro)

So for any budget like this, draw the two bars. What do you need, and where does it come from? [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll turn these plans into cash, month by month. We'll look at a company whose sales are growing fast, and it needs a loan because of it. [date] See you there.
