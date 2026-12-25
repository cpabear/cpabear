---
number: 2.2
title: Breakeven and target profit // on one chart
subtitle: One margin, and everything it has to pay for
bear: flag
question: MCQ-BAR-00067
---

## Double the profit (hook)

```screen
# Koala wants to double its profit
[left 48]
image hammocks 4:3 ;; A koala in a small workshop hangs a striped hammock in the window, with a stack of folded hammocks and an open account book on the bench
[right]
table  | This year | Next year
- @p Profit | $20,000 | $40,000
- @h Hammocks sold | 2,500 | @q ?
```

Koala Inc. makes hammocks. [h] This year it sold 2,500 of them, [p] and it made a profit of $20,000. Next year, it wants to make $40,000. [q] So how many hammocks does it have to sell? Twice the profit, twice the hammocks? That would be 5,000, and it's much too high. Koala needs only 500 more. That's 20% more hammocks, for 100% more profit. [title] In this video, we'll put it all on one chart, and you'll see why the last few sales do so much of the work.

## What one hammock leaves behind (margin)

```screen
# One hammock sells for $100, and $40 is left
stack max=100 The price of one hammock
- @v1 gray 50 $50 ;; Cloth, rope, and labor
- @v2 gray 10 $10 ;; Commission
- @cm green 40 $40 ;; Contribution margin
[left 50]
note @ratio As a ratio ;; $40 ÷ $100 = 40%
[right]
note @fixed Still to pay: $80,000 a year ;; Fixed costs, for the shop and the office
```

In the last video, we split costs into fixed and variable. Now we'll use that split. Koala sells a hammock for $100. What does it cost to sell one more? [v1] There's $50 for the cloth, the rope, and the labor. [v2] And there's a $10 commission for the salesperson. Watch out for that one. It isn't a cost of making the hammock, but it goes up with every sale, so it's a variable cost, too. [cm] That leaves $40. It's called the contribution margin, because it's what each hammock contributes. [ratio] You can also say it as a ratio. 40 cents of every dollar of sales. [fixed] And what does it contribute to? First, the fixed costs. Koala has $80,000 of those, for the shop and the office, and they come every year, even if it doesn't sell a single hammock.

## Where the lines cross (chart)

```screen
# Profit begins where sales cross total cost
chart h=720 x=0..3500 y=0..400000:100000 $ xt="0 0, 2000 2 thousand hammocks" right=330
- @fix line gray 0,80000 3500,80000 ;; Fixed costs
- @tot line dark 0,80000 3500,290000 ;; Total costs
- @sal line green 0,0 3500,350000 ;; Sales
- @be dot dark 2000,200000 at=1290,245000 ;; Breakeven
```

Now let's draw it. Hammocks go along the bottom, and dollars go up the side. [fix] The fixed costs are a flat line at $80,000. [tot] Put the variable costs on top of them, and you get total costs. Look at where that line starts. Before Koala sells anything, it's already $80,000 behind. [sal] Sales start at zero, but they climb faster, by $100 for every hammock. The costs climb by only $60. So the gap gets smaller by $40 each time. That's the contribution margin at work. [be] And here, the lines cross. Koala has covered everything, and it's made nothing. That's the breakeven point.

## Breakeven without the chart (even)

```screen
# How many $40s does it take to pay $80,000?
[left 50]
cap @u In units
eq @u1 $80,000 ÷ $40
eq @u2 **= 2,000 hammocks**
[right]
cap @d In sales dollars
eq @d1 $80,000 ÷ 40%
eq @d2 **= $200,000**
[full]
note @chk They are the same point ;; 2,000 hammocks × $100 = $200,000
```

You won't get to draw it on the exam, but you don't need to. Each hammock brings in $40, and there's $80,000 to pay. How many 40s does that take? [u] [u1] Divide, [u2] and it's 2,000 hammocks. [d] Some questions want sales dollars. [d1] Then divide by the ratio, 40%, [d2] and it's $200,000. [chk] That's the same point, since 2,000 hammocks at $100 is $200,000. So read the last line of the question first. If it says units, use the dollars per unit. If it says sales, use the ratio.

## The target goes on top (target)

```screen
# A target is one more thing to pay for
stack @s1 max=120 What the margins have to cover
- @f gray 80 $80,000 ;; Fixed costs
- @t green 40 $40,000 ;; Target profit
eq @c1 $120,000 ÷ $40 | @c2 **= 3,000 hammocks**
--- @back
# After breakeven, each $40 is profit
chart h=700 x=0..3500 y=0..400000:100000 $ xt="0 0, 2000 2 thousand, 3000 3 thousand" right=330
- @gap area green 2000,200000 3500,350000 3500,290000
- @back line dark 0,80000 3500,290000 ;; Total costs
- @back line green 0,0 3500,350000 ;; Sales
- @now dot dark 2500,250000 at=1700,292000 ;; $20,000 profit
- @goal dot green 3000,300000 at=2200,350000 ;; $40,000 profit
```

So what about the $40,000 that Koala wants? [s1] Treat it like one more bill. [f] The margins have to cover $80,000 of fixed costs, [t] and then $40,000 of profit. [c1] That's $120,000. Divide by $40, [c2] and it's 3,000 hammocks. That's all there is to a target profit. Add it to the fixed costs, on top. [back] Now go back to the chart. [gap] To the right of the crossing, the fixed costs are already paid, so the whole $40 from each hammock is profit. [now] This year, Koala sold 2,500, so only the last 500 made any money. 500 times $40 is $20,000. [goal] Sell 500 more, and that part doubles. That's how 20% more sales can double the profit.

## How far could sales fall? (safety)

```screen
# The margin of safety is the room to fall
stack @s1 max=250 This year's sales, $250,000
- @a gray 200 $200,000 ;; Breakeven
- @b green 50 $50,000 ;; Margin of safety
eq @p $50,000 ÷ $250,000 | @p2 **= 20% of sales**
```

The chart works in the other direction, too. How far could sales fall before Koala starts to lose money? [s1] This year, it sold $250,000 of hammocks. [a] It needs $200,000 to break even. [b] So it has $50,000 to spare, and that's the margin of safety. [p] As a percentage, you divide by the sales you have, not by breakeven, [p2] and it's 20%. Don't mix up the margin of safety with profit. The profit is $20,000. The margin of safety is how much sales could drop.

## Two statements, one profit (format)

```screen
# Which statement tells you what happens next?
[left 50]
statement Traditional | Amount
- @t1 Sales | $250,000
- @t2 Cost of goods sold | (175,000)
- (total) @t3 Gross margin | $75,000
- @t4 Selling and office | (55,000)
- (double) @t5 Income | $20,000
[right]
statement Contribution | Amount
- @c1 Sales | $250,000
- @c2 Variable costs | (150,000)
- (total) (hl@use) @c3 Contribution margin | $100,000
- @c4 Fixed costs | (80,000)
- (double) @c5 Income | $20,000
[full]
text @use $50,000 more sales × 40% = **$20,000 more income**
```

A normal income statement won't show you any of this. [t1] Here's Koala's. [t2] Cost of goods sold has cloth in it, but it has the rent on the shop in it, too. [t3] So the gross margin mixes fixed costs with variable ones. [t4] And the line under it has the office and the commissions together. [t5] It's right, but it can't tell you what happens if sales change. [c1] The contribution format sorts the same costs another way. [c2] All of the variable costs come off first, commissions included. [c3] That leaves the contribution margin. [c4] Then all of the fixed costs, [c5] and the income is the same $20,000. [use] But now you can look ahead. If sales go up by $50,000, take 40% of that. Income goes up by $20,000. If you'd used the gross margin, which is 30%, you'd have said $15,000, and you'd have been wrong.

## Your turn (try)

```screen
# Koala moves to a bigger shop
[left 58]
table tight  | Now | Bigger shop
- @a Contribution margin | $40 | $40
- @b Fixed costs | $80,000 | $100,000
- @c Breakeven | 2,000 | @c2! 2,500
- @d For a $40,000 profit | 3,000 | @d2! 3,500
[right]
countdown Find the two new numbers
```

Now you try one. Koala is thinking about a bigger shop. [a] The price and the variable costs stay the same, so each hammock still brings in $40. [b] But the fixed costs go up by $20,000. [c] What's the new breakeven point? [d] And how many hammocks would it take now to make $40,000? [stop] Stop the video here, and work it out. [pause 8] The fixed costs are now $100,000. [c2] Divide by $40, and breakeven is 2,500 hammocks. That's exactly what Koala sold this year, so in the bigger shop, it would've made nothing. [d2] For the $40,000, it's $140,000 divided by $40. 3,500. The bigger rent costs $20,000, and every $20,000 takes 500 more hammocks.

## The rules of the chart (recap)

```screen
# Everything goes over the contribution margin
recap
- @r1 Contribution margin | @r1b Price - all variable costs
- @r2 Breakeven | @r2b Fixed costs ÷ margin
- @r3 Target profit | @r3b (Fixed costs + target) ÷ margin
- @r4 Margin of safety | @r4b Sales - breakeven sales
note @r5 The lines stay straight only if ;; The price, unit cost, and mix of products stay the same
```

Here's all of it. [r1] The contribution margin [r1b] is the price, minus every variable cost, even the ones that have nothing to do with making it. [r2] For breakeven, [r2b] divide the fixed costs by it. [r3] For a target profit, [r3b] add the target to the fixed costs first. [r4] And the margin of safety [r4b] is the sales you have, minus the sales you need. [r5] All of this counts on straight lines. If the question changes the price, or a cost, or the mix of products, the crossing moves.

## One from the book (question)

Here's one from the book. Bear Co. sells camping lanterns, and it has a target. You'll see a number in there that you don't need, so decide what goes on top, and what goes on the bottom, before you pick anything up. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# The target goes on top, and the margin goes below
[left 54]
table  | Bear Co.
- @a Price - variable cost | $18
- @b Fixed costs | $216,000
- @c Target income | 54,000
- (total) @d To cover | $270,000
- (total) @e Lanterns, at $18 each | 15,000
[right]
answers
- @x1 6,000 ;; Divides by the price
- @x2 10,000 ;; Divides by the variable cost
- @x3 12,000 ;; Breakeven only
- @ok 15,000
```

Start with the margin. $45, minus $27, [a] is $18 a lantern. [b] The fixed costs are $216,000, [c] and the target is $54,000. [d] So the margins have to cover $270,000. [e] Divide by $18, [ok] and it's 15,000 lanterns. [x1] If you got 6,000, you divided by the whole price, and Bear doesn't get to keep the whole price. [x2] 10,000 divides by the variable cost. [x3] And 12,000 is a real number. It's breakeven. But the question asked for a profit, so the target has to go in, too. What about the 16,000 lanterns in the budget? You didn't need them. They're for the margin of safety, and nobody asked for it.

## Where to go next (outro)

So the next time somebody wants to double a profit, find out how far past breakeven they are. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we'll go inside a workshop that has to put a price on a boat before it knows what the year will cost. [date] See you there.
