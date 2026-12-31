---
number: 1.1
title: Two years side by side: // what changed, and why
subtitle: "It went up" is not a reason
bear: chart
question: MCQ-BAR-00003
---

## Five minutes (hook)

```screen
# What would you talk about first?
[left 62]
statement Panda Industries ;; Income statement | Year 1 | Year 2
- @s1 Sales | $1,000,000 | $1,200,000
- @s1 Cost of goods sold | 600,000 | 750,000
- @s1 Wages | 200,000 | 212,000
- (hl@ship) @s1 Shipping | 40,000 | 64,000
- (hl@sup) @s1 Office supplies | 2,000 | 4,000
- (double) @s1 Operating income | $158,000 | $170,000
[right]
big @five 5 minutes ;; To explain the year to the board
image factory-machine 1:1 w=290
```

You work for Panda Industries, which makes backpacks. [s1] Here are its last two years. [five] The board is about to meet, and you have five minutes to explain what happened. Almost every line moved. [sup] Office supplies doubled. [ship] Shipping went up 60%. But sales and profit went up, too, so maybe there's nothing to explain. What do you talk about first? If you go down the page and read out every change, you'll use up your five minutes, and nobody will know anything new. [title] In this video, we'll fill in what changed, pick out the lines that need a reason, find the reason, and write it in a sentence.

## Fill in the change (change)

```screen
# Two new columns: how much, and how fast
table tight | Year 1 | Year 2 | Change | Percent
- @r1 Sales | $1,000,000 | $1,200,000 | @r1a $200,000 | @r1b 20.0%
- @r2 Cost of goods sold | 600,000 | 750,000 | @r2+0.8 150,000 | @r2+1.2 25.0%
- @r3 Gross profit | 400,000 | 450,000 | @r3+0.8 50,000 | @r3+1.2 12.5%
- @r4 Wages | 200,000 | 212,000 | @r4+0.5 12,000 | @r4+0.8 6.0%
- (hl@fast) @r5 Shipping | 40,000 | 64,000 | @r5+0.5 24,000 | @r5+0.8 60.0%
- (hl@fast2) @r6 Office supplies | 2,000 | 4,000 | @r6+0.5 2,000 | @r6+0.8 100.0%
- (total) @r7 Operating income | $158,000 | $170,000 | @r7+0.8 $12,000 | @r7+1.2 7.6%
text @base Always divide by ==@base2 the earlier year==
```

In FAR, you got these numbers onto the statement. In BAR, you read them. Comparing the same line across two years is called horizontal analysis, and it takes two columns. [r1] Start with sales. $1.2 million this year, and $1 million last year. [r1a] So the change is $200,000. [base] For the percentage, divide by the earlier year, always. [base2] That's $1 million, [r1b] so sales grew 20%. If you divide by this year's sales, you get 16.7%, and that's a wrong answer that the exam likes to offer. Now the rest. [r2] Cost of goods sold is up 25%. [r3] Gross profit is up 12.5%. [r4] Wages, 6%. [r5] Shipping, 60%. [r6] Office supplies, 100%. [r7] And operating income, 7.6%. If you only look at the last column, [fast2] office supplies jumps out at you, [fast] and then shipping. Is that where you'd look?

## Which lines need a reason (which)

```screen
# Pick the lines that are big both ways
svg h=640
<path class="gr" d="M330 290H1680M960 0V560" />
<text x="0" y="110" font-weight="500">Big</text><text x="0" y="154" class="ax">in dollars</text>
<text x="0" y="410" font-weight="500">Small</text><text x="0" y="454" class="ax">in dollars</text>
<text x="380" y="620" font-weight="500">Small <tspan class="ax" font-weight="400">in percent</tspan></text>
<text x="1010" y="620" font-weight="500">Big <tspan class="ax" font-weight="400">in percent</tspan></text>
<g data-at="wage" data-fx="fade"><circle cx="394" cy="100" r="14" fill="var(--quiet)" /><text x="426" y="113" font-weight="500">Wages</text><text x="426" y="157" class="ax">+$12,000, or 6%</text></g>
<g data-at="sup" data-fx="fade"><circle cx="1024" cy="400" r="14" fill="var(--quiet)" /><text x="1056" y="413" font-weight="500">Office supplies</text><text x="1056" y="457" class="ax">+$2,000, or 100%</text></g>
<g data-at="ship" data-fx="fade"><circle cx="1024" cy="60" r="14" fill="var(--green)" /><text x="1056" y="73" font-weight="500">Shipping</text><text x="1056" y="117" class="ax">+$24,000, or 60%</text></g>
<g data-at="rev" data-fx="fade"><circle cx="1024" cy="196" r="14" fill="var(--green)" /><text x="1056" y="209" font-weight="500">Sales, and their cost</text><text x="1056" y="253" class="ax">+$200,000 and +$150,000</text></g>
```

You can't explain every line, so you need a filter. Ask two questions of each one. Is the change big in dollars? And is it big as a percentage? A line needs a reason when the answer to both is yes. [sup] Office supplies doubled, but that's only $2,000. Nobody on the board should spend a minute on it. [wage] Wages are the other way around. $12,000 is real money, but it's only 6%. That's about what you'd expect when a company grows and people get raises. [ship] Now shipping. $24,000, and 60%. That's big both ways. [rev] So are sales, and the cost of what was sold. Each company decides how big is big. But if you only use one of the two tests, you'll either chase pennies, or miss something. So we have three lines to explain.

## Share of each sale (share)

```screen
# Profit grew, but each sale keeps less
stack max=100 Year 1: where each $100 of sales went
- @c1 gray 60 $60.00 ;; Cost of goods
- @w1 gray 24.2 $24.20 ;; Everything else
- @o1 green 15.8 $15.80 ;; Operating income
stack @y2 max=100 Year 2
- @c2 gray 62.5 $62.50 ;; Cost of goods
- @w2 gray 23.33 $23.33 ;; Everything else
- @o2 green 14.17 $14.17 ;; Operating income
text @gm Gross margin: 40% to ==@gm2 37.5%==
```

Before you look for the reason, do one more thing. Panda is a bigger company this year, so every line should be bigger. To take the size out, turn each line into a share of the same year's sales. That's called vertical analysis, or a common-size statement. [c1] In Year 1, out of every $100 of sales, $60 went to making the backpacks, [w1] $24.20 went to wages, shipping, and supplies, [o1] and Panda kept $15.80. [y2] Now do Year 2. [c2] The backpacks take $62.50. [w2] Everything else takes a little less, because wages didn't grow as fast as sales. [o2] And Panda keeps $14.17. [gm] So gross profit went up in dollars, but the gross margin went down, [gm2] from 40% to 37.5%. That's the part the board needs to hear. Sales grew, and each sale is worth less. Why?

## Go and find out (cause)

```screen
# One new customer moved all three lines
[left 44]
image open-dock 1:1 w=440
[right]
table tight | Old customers | New chain
- @old Backpacks | 100,000 | @new 25,000
- @price Price | $10 | @price2 $8
- @cost Unit cost | $6 | @cost2 $6
- @del Delivery | Weekly | @del2 Next day
--- @linked
# So judge the three changes together
[left 68]
bridge h=420 $
- @b1 (start) Sales to the chain | 200,000
- @b2 Cost of the backpacks | -150,000
- @b3 More shipping | -24,000
- @b4 (total) green What it added | 26,000
[right]
image city-safety-hub 1:1 w=380
```

The numbers can't tell you why. They tell you where to go and ask. So you ask for sales by customer. [old] The old customers bought 100,000 backpacks, the same as last year. [new] But there's a new one, a chain of stores, and it bought 25,000. [price] Everybody else pays $10. [price2] The chain pays $8. [cost] And look at the cost. [cost2] It's still $6 for each backpack. So when somebody says that costs went up 25%, that isn't what went wrong. Panda made more backpacks, and sold some of them for less. [del] And the old customers get a delivery once a week. [del2] The chain wants it the next day. That's your shipping. So one customer moved all three lines. [linked] And when changes have the same cause, look at them together. [b1] The chain brought in $200,000. [b2] The backpacks cost 150. [b3] The fast delivery cost 24. [b4] That leaves $26,000. So the higher shipping bill wasn't waste. It bought a customer who's worth more than it costs.

## Say it in a sentence (say)

```screen
# A direction is not a reason
[left 64]
list
- (x@bad+0.6) @bad Shipping went up 60%.
- (v@good+0.6) @good Shipping rose $24,000, or 60%, ==@because because the new chain wants next-day delivery==.
countdown Write one for cost of goods sold
[right]
image workshop 1:1 w=380
--- @mine
# Did you blame the cost, or the volume?
[left 64]
list
- (x@no+0.6) @no Cost of goods sold rose 25%, because our costs went up.
- (v@yes+0.6) @yes Cost of goods sold rose $150,000, or 25%, ==@yes2 because we sold 25,000 more backpacks==.
text @plus The margin fell ==@plus2 because the chain pays $8, not $10==.
[right]
image factory 1:1 w=400
```

Now write it down. [bad] "Shipping went up 60%." That isn't a reason. The board can see that. [good] "Shipping rose $24,000, or 60%, [because] because the new chain wants next-day delivery." That has the direction, the size, and a cause that you checked. And make sure that the cause would really push the number that way. Now you try. [stop] Stop the video here, and write one sentence about cost of goods sold. [pause 8] [mine] [no] Did you say that costs went up? Each backpack still costs $6. [yes] It rose $150,000, [yes2] because Panda sold 25,000 more backpacks. [plus] And the margin fell for a different reason, [plus2] the $8 price. And now the board has something to decide: keep that price, or ask for a better one?

## Four steps (recap)

```screen
# From two columns to one good sentence
recap
- @r1 What changed? | @r1b Divide by the earlier year
- @r2 Which lines matter? | @r2b Big in dollars and in percent
- @r3 What is its share? | @r3b Divide by the same year's sales
- @r4 Why? | @r4b One cause can move several lines
```

So here's the routine. [r1] What changed? [r1b] Divide by the earlier year. [r2] Which lines matter? [r2b] The ones that are big in dollars and in percent. [r3] What share of sales is it? [r3b] For that one, divide by the same year's sales. [r4] And why? [r4b] Go and ask, and look for one cause that moves more than one line.

## One from the book (question)

Now try one from the book. Polar gives you its sales and its cost of goods sold for Year 1, and then how fast each of them grew. You're asked for the gross margin in Year 2. There's one growth rate in there that you don't need. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Grow each line first, then take the share
[left 60]
table tight | Year 1 | Growth | Year 2
- @q1 Revenue | $800,000 | 25% | @q1b $1,000,000
- @q2 Cost of goods | 480,000 | 20% | @q2b 576,000
- (total) @q3 Gross profit | $320,000 | | @q3b $424,000
eq @q4 $424,000 | @q4+0.3 ÷ $1,000,000 | @q5 **= 42.4%**
[right]
answers
- @ok 42.4%
- @x1 45.0% ;; Added the gap in growth to the old margin
- @x2 53.0% ;; Divided by last year's revenue
- @x3 57.6% ;; The cost's share, not the profit's
```

Two of the lines grew, so work out each one. [q1] Revenue was $800,000. Add 25%, [q1b] and it's $1 million. [q2] The cost was 480. Add 20%, [q2b] and it's 576. [q3] So gross profit [q3b] is $424,000. [q4] Now take its share of the same year's revenue, [q5] and that's 42.4%. [ok] The growth in operating expenses doesn't matter here, because gross profit comes before them. [x1] 45% takes the old 40% margin and adds the gap between the two growth rates. But those rates are on two different amounts, so you can't add them to a margin. [x2] 53% divides this year's profit by last year's revenue. [x3] And 57.6% is the share that went to costs, not the share that was left.

## Where to go next (outro)

So the change is only where you start looking. The reason is what people need from you. [links] The full chapter is free on cpabear.com, along with practice questions, and a simulation where you explain a year's results against last year and the budget. [next] In the next video, we'll put two companies side by side instead of two years, and find out that they were never counting the same way. [date] See you there.
