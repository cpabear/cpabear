---
number: 8.3
title: Ratios that point to trouble, // at the start and at the end
subtitle: Three ratios, and the direction that each one moves
bear: chart
question: MCQ-AUD-00525
links: Analytical Procedures: the chapter, practice questions, and simulations
---

## A very good year (hook)

```screen
# Sales went up by 20%. Where do you look first?
[left 44]
image party 4:3 ;; The staff of a winter coat company at a small party among racks of coats, while an auditor in the corner studies a single sheet of paper
[right]
table tight  | Year 1 | Year 2
- @sal Sales | $3,650,000 | $4,380,000
- @rec Receivables | 300,000 | 684,000
```

Polar Inc. makes winter coats, and it's just had its best year ever. [sal] Sales are up by 20%. The staff is having a party, and you're the auditor in the corner, with one sheet of paper. [rec] Sales went up by a fifth, but what customers owe has more than doubled. You haven't tested anything yet, and you already know where to spend the next three weeks. [title] In this video, you'll learn to read three ratios, which way each one moves when something's wrong, and why you look at them again at the very end.

## Twice, every time (twice)

```screen
# Every audit looks at the whole picture twice
timeline 0..10 pad=200
- @plan 0.6 Planning ;; Where could it be wrong?
- @over 9.4 Overall review ;; Does it all make sense?
- @work span gray 1.8..8.2 The testing
note @req Required both times ;; In between, analytical procedures are optional
```

In the last video, we used analytical procedures as evidence, in the middle of the audit. That's optional. But there are two times when they're required. [plan] The first is when you plan. You take the big numbers for the year, and you ask, where could this be wrong? [work] Then you do your testing. [over] And near the end, you step back and ask, now that I know this company, does it all make sense? [req] The numbers at the start aren't exact, and they don't have to be. They only need to point you in the right direction.

## How long do customers take to pay? (days)

```screen
# Ratio 1: days' sales in receivables
table tight Polar Inc. | Year 1 | Year 2
- @s Credit sales | $3,650,000 | $4,380,000
- @d Sales in a day (÷ 365) | $10,000 | $12,000
- @r Receivables, at year-end | $300,000 | $684,000
- (total) @y1 Days' sales in receivables | 30 days | @y2! 57 days
[left 50]
countdown How many days in Year 2?
[right]
note @mean! Nearly twice as long ;; With the same customers, and the same terms
```

You learned the formulas in FAR. Here, we'll use them to look for trouble. The first one is days' sales in receivables. How long does it take for customers to pay? [s] Take the credit sales, [d] and divide by 365, to see what Polar sells in a day. In Year 1, that's $10,000. [r] Then, how many days are sitting in receivables? [y1] $300,000 is 30 days' worth. Now you do Year 2. [stop] Stop the video here, and work it out. [pause 8] [y2] $684,000, at $12,000 a day, is 57 days. [mean] The customers are the same, and they still have 30 days to pay. So either they've stopped paying on time, or some of those receivables aren't real.

## Too much profit (margin)

```screen
# Ratio 2: gross margin
stack max=100 Year 1: out of each $100 of sales
- @c1 60 $60 ;; Cost of the coats
- @m1 gray 40 $40 ;; Gross profit
stack max=100 Year 2: out of each $100 of sales
- @c2 55 $55 ;; Cost of the coats
- @m2 green 45 $45 ;; Gross profit
note @fake A sale with no coat behind it ;; It adds revenue, but it adds no cost
```

The second ratio is gross margin. [c1] In Year 1, out of every $100 of sales, $60 went to the cost of the coats, [m1] and $40 was left. That's 40%. [c2] In Year 2, [m2] it's 45%. That sounds like good news. But Polar didn't raise its prices, and wool didn't get any cheaper. So how do you make more money on the same coat? You could sell better. Or you could record a sale when nothing was shipped. [fake] That adds to revenue, and there's no coat, so it doesn't add any cost.

## The one that stayed put (turn)

```screen
# Ratio 3: inventory turnover did not move
table tight Polar Inc. | Year 1 | Year 2
- @t1 Cost of goods sold | $2,190,000 | $2,409,000
- @t2 Average inventory | 365,000 | 401,500
- (total) @t3 Inventory turnover | 6 times | 6 times
note @clear So the problem is probably not in the warehouse ;; It is in sales and receivables
```

The third one is inventory turnover. How many times did Polar sell through its stock? [t1] Take the cost of goods sold, [t2] and divide it by the average inventory. [t3] It's 6 times, in both years. That's helpful, too. A ratio that doesn't move can clear a part of the company. [clear] If somebody had overstated the inventory, this would've gone down. So don't start in the warehouse. Go to sales, and to receivables.

## Which way does it push? (push)

```screen
# Ask which way each mistake would push it
table If this happened | Days in receivables | Inventory turnover
- @p1 Fake credit sales | @p1a Up | Same
- @p2 Customers who will never pay | @p2a Up | Same
- @p3 Old stock not written down | Same | @p3a Down
- @p4 Stock counted twice | Same | @p4a Down
```

This is the part to practice. The exam won't ask you if a ratio is bad. It'll ask you what could have caused it. So take one mistake at a time, and ask which way it would push. [p1] Fake credit sales. Nobody's ever going to pay those, so they sit in receivables, [p1a] and the days go up. [p2] It's the same with real customers who can't pay. [p2a] Up. [p3] Now think of old coats that nobody wants, still on the books at full cost. That's too much inventory for what you're selling, [p3a] so turnover goes down. [p4] And if somebody counted a shelf twice, [p4a] it goes down, too. In both of those, there's extra inventory in the bottom of the fraction, and nothing extra in the top.

## Look at revenue by month (months)

```screen
# The year looked good, and December looked too good
columns h=400 $
- @jul September | 340,000
- @jul October | 330,000
- @jul November | 330,000
- @dec green December | 750,000
--- @cap
# Could it even have made that many coats?
stack max=21900 What Polar can make in a year
- @make 21000 21,000 coats
stack max=21900 What its sales add up to, at $200 a coat
- @sold 21000 21,900 coats
- @sold (hatch) 900
note @jan Then look at January ;; A lot of returns may mean that December's sales were not final
```

With revenue, you have to go further. You already presume that there's a risk of fraud in it, so your planning has to include analytical procedures on revenue. [jul] So look at it by month. Most months are around $330,000. [dec] Then December comes in at $750,000. You'd never see that in the total for the year. [cap] Here's another good one. [make] Polar's factory can make 21,000 coats a year. [sold] But at $200 each, its sales add up to 21,900. It doesn't buy coats from anybody, and its stock didn't go down. So where did those coats come from? [jan] And look at January. If a lot of coats come back, maybe there was a side agreement that let the customers return them.

## From a clue to a test (plan)

```screen
# A ratio is a clue, and then you go and test
svg h=480
<trail y="200" stops="k1 200, k2 627, k3 1053, k4 1480" />
<g data-at="k1"><icon name="search" x="200" y="108" size="52" /><text x="200" y="272" text-anchor="middle" font-weight="500">The clue</text><text x="200" y="322" text-anchor="middle" class="ax sm">57 days, and a<tspan x="200" dy="42">big December</tspan></text></g>
<g data-at="k2"><icon name="bell" x="627" y="108" size="52" /><text x="627" y="272" text-anchor="middle" font-weight="500">The risk</text><text x="627" y="322" text-anchor="middle" class="ax sm">Are the sales<tspan x="627" dy="42">real?</tspan></text></g>
<g data-at="k3"><icon name="mail" x="1053" y="108" size="52" /><text x="1053" y="272" text-anchor="middle" font-weight="500">The tests</text><text x="1053" y="322" text-anchor="middle" class="ax sm">Confirmations, and<tspan x="1053" dy="42">shipping papers</tspan></text></g>
<g data-at="k4"><icon name="receipt-text" x="1480" y="108" size="52" /><text x="1480" y="272" text-anchor="middle" font-weight="500">The finding</text><text x="1480" y="322" text-anchor="middle" class="ax sm">$365,000 of sales<tspan x="1480" dy="42">never shipped</tspan></text></g>
```

Does any of this prove that something's wrong? No. [k1] A ratio is a clue. [k2] It tells you which risk to worry about. Here, it's whether the sales happened, and whether the receivables exist. [k3] And then you go and test that. You confirm the receivables with the customers. You look for the shipping papers behind the December sales. [k4] At Polar, $365,000 of them don't have any. Nothing was ever shipped. So Polar takes them out of sales, and out of receivables.

## Now do it all again (again)

```screen
# The same ratios, with audited numbers
table  | Year 1 | Year 2, before | Year 2, audited
- @a1 Sales | $3,650,000 | $4,380,000 | @b1 $4,015,000
- @a2 Days' sales in receivables | 30 | 57 | @b2 29
- @a3 Gross margin | 40% | 45% | @b3 40%
--- @odd
# What if something still looks strange?
note @war Warranty cost was 2% of sales, and now it is 1% ;; Nobody on the team has looked at it
flow
- @f1 Did anything you tested explain it? | @f1y Yes > You can go on
- @f2 (end) A new risk, so do more work before you sign
```

Three weeks go by, and you're nearly done. Now you do the overall review. It's the same ratios, but this time, the numbers have been audited. [a1] [b1] Sales are $4,015,000. [a2] [b2] Customers are paying in 29 days. [a3] [b3] And the gross margin is back to 40%. That's a company that makes sense. [odd] But what if something still looks strange? [war] Say that Polar's warranty cost used to be 2% of sales, and now it's 1%. [f1] Did anything that you tested explain that? [f1y] If so, fine. [f2] If not, you've just found a risk that nobody saw. You don't sign the report. You go back, change your risk assessment, and do more work. And ask yourself if it could be fraud. That's what this last look is for.

## Read it, and then test it (recap)

```screen
# Three ratios, and which way to look
recap
- @r1 Days in receivables go up | Are the sales real? Will they pay?
- @r2 Inventory turnover goes down | Is the stock real? Can it be sold?
- @r3 Gross margin moves by itself | What changed in sales or in cost?
- @r4 At the start, and at the end | Required, both times
```

So here's what to remember. [r1] If the days in receivables go up, ask if the sales are real, and if the customers will pay. [r2] If inventory turnover goes down, ask if the stock is really there, and if anybody wants it. [r3] If the gross margin moves and nothing in the business did, find out why. [r4] And you look at the start, and at the end, in every audit.

## One from the book (question)

Here's one from the book. Bear Co.'s inventory turnover went down, and you have to say which mistake would do that. Take the choices one at a time, and ask which way each one pushes. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one makes the turnover fall?
[left 42]
table tight Turnover | Times
- @y1 Year 1 | 8
- @y2 Year 2 | 5
text @form Cost of goods sold ÷ ==@bot average inventory==
[right]
answers
- @ok Obsolete goods kept at cost... ;; Too much inventory
- @x1 Damaged goods written off twice... ;; Pushes it up
- @x2 Freight-out costs recorded in... ;; Pushes it up
- @x3 Sales recorded at the wrong... ;; Not in this ratio
```

[y1] The turnover went from 8 times [y2] to 5. [form] It's the cost of goods sold, divided by the average inventory. Sales were flat, [bot] so something made the inventory too big. [ok] That's obsolete goods that should have been written down, and weren't. [x1] What if damaged goods got written off twice? Then inventory's too small, and the cost is too high. That pushes it up. [x2] Freight-out in the cost of goods sold makes the top number bigger. That's up, too. [x3] And the wrong selling prices change sales. Sales isn't anywhere in this ratio, so nothing would happen.

## Where to go next (outro)

So don't ask if a ratio is good or bad. Ask what could have pushed it. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll ask somebody outside the company if a balance is real, and make sure that nobody gets in the way. [date] See you there.
