---
number: 3.1
title: The flexible budget: // too few sold, // or too much spent?
subtitle: The column that is missing from the report
bear: lantern
question: MCQ-BAR-00128
---

## Under budget, and proud of it (hook)

```screen
# The plant is $3,600 under budget
[left 50]
image bonus 4:3 ;; A plant manager in a small lantern factory holds out a one-page report with a proud smile, half-empty shelves of camping lanterns behind them
[right]
table Lanterns, June | Variable costs
- @b Budget | $30,000
- @a Actual | $26,400
- (total) @d Under budget | $3,600
```

Kodiak Inc. makes camping lanterns. [b] In June, the plant had $30,000 in the budget for its variable costs, [a] and it spent $26,400. [d] That's $3,600 under. So the plant manager brings this report to your desk, and asks about a bonus. The numbers are right. But the plant didn't save $3,600. It spent $2,400 too much, and you can prove it. [title] In this video, we'll add the one column that's missing from the report. Then we'll use it to find out why Kodiak missed its profit. Did it sell too few, or did it spend too much?

## Was it a fair budget? (fair)

```screen
# The budget was for 1,000 lanterns
table Kodiak, June | Budget | Actual
- (hl@why) @u Lanterns made and sold | 1,000 | @u2 800
- @p Price | $50 | @p2 $51
- @v Variable cost of each one | $30 | @v2 $33
- @f Fixed costs for the month | $12,000 | @f2 $12,500
note @st A static budget stays at the planned volume ;; Whatever really happens
```

In FAR, you compared actual results with the budget, and you marked each line favorable or unfavorable. Now we'll ask a question first. Was it a fair budget to compare with? Here's the plan for June. [u] Make and sell 1,000 lanterns, [p] at $50 each. [v] Each one should cost $30 for things like materials and labor. [f] And the fixed costs, like rent, are $12,000 for the month. So what happened? [u2] Kodiak sold 800. [p2] It got $51 for each one, [v2] each one cost $33, [f2] and fixed costs were $12,500. [why] Now look at the first line. The $30,000 in the manager's report was for 1,000 lanterns. The plant made 800. Of course it spent less. [st] A budget that stays at the planned volume is called a static budget. And next to one of those, you can look careful just by making less.

## Make the budget again (flex)

```screen
# Make the budget again, for 800
table  | Each | Static, 1,000 | Flexible, 800
- @r Revenue | $50 | $50,000 | @r2 $40,000
- @v Variable costs | 30 | 30,000 | @v2 24,000
- (total) @cm Contribution margin | $20 | $20,000 | @cm2 $16,000
- (hl@trap) @f Fixed costs | | 12,000 | @f2 12,000
- (total) @oi Operating income | | $8,000 | @oi2 $4,000
```

So let's be fair. We'll make the budget again, as if we'd known all along that it would be 800. That's a flexible budget. Everything in it still comes from the plan. The only thing that changes is the volume. [r] The planned price was $50, [r2] so 800 lanterns should bring in $40,000. [v] They should cost $30 each, [v2] so that's $24,000. [cm] Contribution margin, [cm2] $16,000. [f] And the fixed costs? 800 is 80% of the plan, so it's tempting to take 80% of $12,000. [f2] Don't. They stay at $12,000. [trap] The rent doesn't care how many lanterns you make, at least not within the range that you planned for. If you shrink the fixed costs, you'll get one of the wrong answers on the exam. [oi] So with 800 lanterns, and everything else going to plan, [oi2] Kodiak should've made $4,000.

## Back to the bonus (cols)

```screen
# Variable costs should have been $24,000
svg h=640
<g data-at="c1"><column x="60" y="100" width="300" height="405" class="gray" /><text x="210" y="78" text-anchor="middle" font-weight="500">$30,000</text><text x="210" y="564" text-anchor="middle">Static budget</text><text x="210" y="610" text-anchor="middle" class="ax">For 1,000</text></g>
<g data-at="c2"><column x="690" y="181" width="300" height="324" class="gray" /><text x="840" y="159" text-anchor="middle" font-weight="500">$24,000</text><text x="840" y="564" text-anchor="middle">Flexible budget</text><text x="840" y="610" text-anchor="middle" class="ax">For 800</text></g>
<g data-at="c3"><column x="1320" y="181" width="300" height="324" class="gray" /><column x="1320" y="149" width="300" height="32" class="green" /><text x="1470" y="127" text-anchor="middle" font-weight="500">$26,400</text><text x="1470" y="564" text-anchor="middle">Actual</text><text x="1470" y="610" text-anchor="middle" class="ax">For 800</text></g>
<path d="M20 506H1660" stroke="var(--text)" stroke-width="3" />
<g data-at="g1" data-fx="fade"><text x="525" y="300" text-anchor="middle" font-weight="500">$6,000 F</text><text x="525" y="346" text-anchor="middle" class="ax">Fewer made</text></g>
<g data-at="g2" data-fx="fade"><text x="1155" y="300" text-anchor="middle" font-weight="500">$2,400 U</text><text x="1155" y="346" text-anchor="middle" class="ax">Spent more</text></g>
```

Now we can answer the plant manager. [c1] The budget said $30,000. [c2] But for 800 lanterns, it should've been $24,000. [c3] And the plant spent $26,400. So there are two gaps here, and the report only showed them mixed together. [g1] The first gap is $6,000. It looks like a saving, but it's only there because Kodiak made fewer lanterns. Nobody saved anything. [g2] The second gap is what the plant really did. It spent $2,400 more than 800 lanterns should cost. That's $3 too much on every one. So there's no bonus. And if you take the two gaps together, $6,000 less, and $2,400 more, you're back at the $3,600 in the report.

## The whole month (month)

```screen
# One gap for the volume, and one for everything else
table June | Static | Volume | Flexible | Performance | Actual
- @r Revenue | $50,000 | @r1 $10,000 U | $40,000 | @r2 $800 F | $40,800
- @v Variable costs | 30,000 | @v1 6,000 F | 24,000 | @v2 2,400 U | 26,400
- (total) @c Contribution | $20,000 | @c1 $4,000 U | $16,000 | @c2 $1,600 U | $14,400
- @f Fixed costs | 12,000 | @f1 0 | 12,000 | @f2 500 U | 12,500
- (total) @o Operating income | $8,000 | @o1 $4,000 U | $4,000 | @o2 $2,100 U | $1,900
[left 50]
note @n1 Sales volume variance ;; Static to flexible
[right]
note @n2 Flexible budget variance ;; Flexible to actual
```

Let's do that for every line. The gaps have names. [n1] From the static budget to the flexible one, it's the sales volume variance. [n2] From the flexible budget to the actual results, it's the flexible budget variance. [r] Take revenue. [r1] Selling 200 fewer lanterns costs $10,000 of it. [r2] But the extra dollar on the price brings back $800. [v] You've seen the next line. [v1] Favorable for volume, [v2] unfavorable for performance. [c] So the lower volume [c1] cost Kodiak $4,000 of contribution margin. There's a quick way to get that. It's the 200 lanterns it didn't sell, times the $20 that each one was supposed to earn. [c2] And performance took another $1,600. [f] And on fixed costs, [f1] there's no volume variance at all, because they didn't move. [f2] Kodiak just spent $500 more. [o] So operating income was supposed to be $8,000, and it was $1,900. [o1] $4,000 of that is volume, [o2] and $2,100 is performance.

## From the plan to the result (walk)

```screen
# Most of the miss was too few sold
bridge h=470 $
- @b (start) Static budget | 8,000
- @vol green Volume | -4,000
- @p gray Price | +800
- @vc gray Variable costs | -2,400
- @fc gray Fixed costs | -500
- @t (total) Actual | 1,900
```

So was it too few sold, or too much spent? Here's the whole walk. [b] Kodiak planned to make $8,000. [vol] Too few sold takes away half of it, right at the start. That's the biggest step, so that's the first conversation, and it isn't with the plant. [p] The better price gives back $800. [vc] Then the plant takes $2,400, [fc] and fixed costs take $500. [t] And you're at $1,900. So the answer is both. But it's about two thirds volume, and one third everything else.

## The map for this unit (map)

```screen
# Two branches, and every variance hangs on one
tree
- @s Static budget variance ;; $6,100 U
  - @v Sales volume variance ;; How many units, and which ones?
  - @f Flexible budget variance ;; How good were the prices and the spending?
    - @f1 Sales price
    - @f2 Costs: price paid, and quantity used
```

This is also the map for the next four videos. [s] The whole miss is called the static budget variance. Here, it's $6,100. [v] One branch is volume. Later, we'll split that by how many units a company sold, and which ones. [f] The other branch is performance. [f1] Part of it is the price that you charged. [f2] The rest is costs, and each cost splits again, into the price you paid, and the quantity you used. So when a question asks for a variance, find its branch first. Then you know which two columns to compare. There's one variance that isn't on this map, and we'll get to it when we do overhead.

## Your turn: a busy month (try)

```screen
# July looks bad. How bad is it?
[left 56]
table tight Kodiak, July | 
- @a Lanterns planned | 1,000
- @b Lanterns made | 1,100
- @c Variable cost, budget | $30 each
- @d Fixed costs, budget | $12,000
- @e Total cost, actual | $45,400
text @f The report says $3,400 over budget
[right]
countdown How much is the plant's?
--- @go
# Only $400 is the plant's
table tight What 1,100 lanterns should cost | Cost
- @g1 1,100 × $30 | $33,000
- @g2 Fixed costs | 12,000
- (total) @g3 Flexible budget | $45,000
stack @s max=3400 Over the static budget: $3,400
- @s1 gray 3000 $3,000 ;; 100 more lanterns
- @s2 green 400 $400 ;; Overspent
```

Now you try one. In July, it goes the other way. [a] Kodiak plans 1,000 lanterns again, [b] and it makes 1,100. [c] The budget is still $30 a lantern, [d] plus $12,000 of fixed costs. [e] The plant spends $45,400 in total. [f] And the report says it's $3,400 over budget. How much of that is really the plant's? [stop] Stop the video here, and work it out. [pause 8] [go] Start with the flexible budget. [g1] 1,100 lanterns at $30 is $33,000. [g2] Fixed costs stay at $12,000. [g3] So July should've cost $45,000. The plant spent $45,400. [s] So out of the $3,400, [s1] $3,000 is just the cost of 100 more lanterns, [s2] and only $400 is overspending. June looked good, and it wasn't. July looks bad, and it's nearly perfect.

## The way to work it (recap)

```screen
# Three columns, two gaps
recap
- @r1 Static budget | @r1b Planned units, planned prices
- @r2 Flexible budget | @r2b Actual units, planned prices
- @r3 Fixed costs | @r3b The same in both
- @r4 Sales volume variance | @r4b Static to flexible
- @r5 Flexible budget variance | @r5b Flexible to actual
```

Here's the whole thing on one screen. [r1] The static budget [r1b] has the planned units, at planned prices. [r2] The flexible budget [r2b] has the actual units, still at planned prices. [r3] Fixed costs [r3b] are the same in both. [r4] The gap between the two budgets [r4b] is the sales volume variance. [r5] And the gap from the flexible budget to what really happened [r5b] is the flexible budget variance.

## Sun Bear's year (question)

Here's one from the book. Sun Bear sold more than it planned, but for less money, and it spent more. All four answers are numbers that you can get from these facts, so decide which two columns you need before you start. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Two columns, and neither one is the original plan
[left 58]
table Sun Bear | Flexible | Actual
- @a Margin, each | $10 | @a2 $8.50
- @b Margin, 22,000 | $220,000 | @b2 $187,000
- @c Fixed costs | 120,000 | @c2 125,000
- (total) @d Income | $100,000 | @d2 $62,000
[right]
answers
- @x1 $18,000 unfavorable ;; Starts from the static budget
- @x2 $20,000 favorable ;; The sales volume variance
- @x3 $33,000 unfavorable ;; Leaves out the fixed costs
- @ok $38,000 unfavorable
```

It's the flexible budget variance, so we need the flexible budget and the actual results, both for 22,000 units. [a] In the plan, each unit earns $25 less $15, or $10. [b] So 22,000 units should give a contribution margin of $220,000. [c] Take off the planned fixed costs, $120,000, [d] and you get $100,000. [a2] In real life, each unit earned $24 less $15.50, or $8.50. [b2] That's $187,000. [c2] Less $125,000, [d2] and it's $62,000. [ok] So the variance is $38,000, unfavorable. [x1] $18,000 compares with the static budget, so it mixes in the extra sales. [x2] $20,000 is those extra sales, 2,000 units at $10. That's the other gap. [x3] And $33,000 has the price and the variable costs, but it forgets that fixed costs went over, too.

## Where to go next (outro)

So the next time somebody is proud of being under budget, ask them which budget. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] In the next video, we'll take the costs, and split each one into the price that was paid and the quantity that was used. All you'll need is a rectangle. [date] See you there.
