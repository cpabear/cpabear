---
number: 3.5
title: Sales variances: price, // volume, mix, and market share
subtitle: Sold more, made less
bear: pie
question: MCQ-BAR-00161
---

## A record season (hook)

```screen
# Sold 20% more, and made less
[left 50]
image shop 4:3 ;; A busy winter sports shop: customers line up with snowshoes under their arms, and a wall of skis behind them is still full
[right]
table Polar, January | Budget | Actual
- @u Units sold | 1,000 | 1,200
- @m Contribution margin | $40,000 | $37,200
```

Polar Inc. sells two things, snowshoes and skis. [u] In January, it planned to sell 1,000 units, and it sold 1,200. That's a record, and the sales team is throwing a party. [m] But the plan was to make $40,000 of contribution margin, and it made $37,200. So it sold 20% more, and it's $2,800 short. How do you do that? [title] In this video, we'll take that $2,800 apart, piece by piece, until we know what happened. And one of the pieces will spoil the party.

## What was planned, and what sold (plan)

```screen
# More snowshoes, and fewer skis
table  | Planned | Sold | Planned price | Planned margin
- @s Snowshoes | 600 | @s2 960 | $80 | $30
- @k Skis | 400 | @k2 240 | $200 | $55
- (total) @t Total | 1,000 | @t2 1,200 | |
note @p Snowshoes went for $75, not $80 ;; Skis and all the costs were on budget
```

When we made the flexible budget, sales split in two: the price, and the volume. That's still where we start. Here's the plan. [s] 600 pairs of snowshoes at $80, and each one leaves $30 after its variable costs. That's the margin. [k] And 400 pairs of skis at $200, with a margin of $55. [t] That's 1,000 units. Now here's what sold. [s2] 960 snowshoes, [k2] but only 240 skis. [t2] And 1,200 all together. [p] Polar also had a sale on snowshoes, so they went for $75. Everything else was on budget. That's all we need.

## Price, and then volume (price)

```screen
# Price first, on what really sold
table Price variance | Sold | Change in price | Variance
- @a Snowshoes | 960 | $5 less | $4,800 U
table Volume variance | Change in units | Planned margin | Variance
- @b Snowshoes | 360 more | $30 | $10,800 F
- @c Skis | 160 fewer | $55 | 8,800 U
- (total) @d Together | | | $2,000 F
```

Take the price first. [a] Every pair of snowshoes that went out the door brought in $5 less. And 960 went out the door. So that's $4,800, unfavorable. Use the units that sold, not the 600 in the plan. Nobody gave a discount on snowshoes that stayed on the shelf. Now the volume. [b] 360 more snowshoes than planned, at the planned margin of $30, is $10,800, favorable. [c] 160 fewer skis, at $55, is $8,800, unfavorable. [d] Together, $2,000, favorable. Why the planned margin, and not the $25 that Polar really made on snowshoes? Because we've already counted that $5. If you use the real margin, you count the price cut twice. And read the question closely here. Now and then, it wants the volume variance in revenue. Then you use the planned price instead.

## The mix moved (mix)

```screen
# 240 buyers took snowshoes, not skis
stack @m1 max=1200 1,200 units, at the planned mix
- @m1 gray 720 720 ;; Snowshoes, 60%
- @m1+0.4 green 480 480 ;; Skis, 40%
stack @m2 max=1200 1,200 units, as they sold
- @m2 gray 960 960 ;; Snowshoes, 80%
- @m2+0.4 green 240 240 ;; Skis, 20%
text @m3 Mix variance: 240 × $25 less = **$6,000 U**
```

So volume helped by $2,000. But for 200 more units, that's not much. Something is eating it. Look at what people bought. [m1] The plan was 60% snowshoes and 40% skis. If 1,200 units had sold in that mix, 480 of them would be skis. [m2] But only 240 were. So 240 sales moved from skis to snowshoes. And each time that happens, what does Polar lose? It gets $30 when it could've had $55. That's $25. [m3] 240 times $25 is $6,000, unfavorable, and it's called the sales mix variance. Notice that it goes by margin, not by price. A favorable mix doesn't mean that you sold more expensive things. It means you sold more of the things that earn more.

## The total grew (qty)

```screen
# 200 more units, at the average margin
eq @a $40,000 ÷ 1,000 units | @b **= $40 a unit**
eq @c 200 more units × $40 | @d **= $8,000 F**
table The volume variance | Variance
- @e Mix | $6,000 U
- @f Quantity | 8,000 F
- (total) @g Volume | $2,000 F
```

Now the other half. Forget which ones they were. Polar sold 200 more units than it planned. What's one more unit worth? [a] The plan was $40,000 on 1,000 units, [b] so it's $40, on average, at the planned mix. [c] 200 of those [d] is $8,000, favorable. That's the sales quantity variance. [e] So the mix took $6,000, [f] the quantity added $8,000, [g] and there's our $2,000. If a question asks why a sales team hit its number of units and still came up short, the answer is nearly always the mix.

## Was it Polar, or was it the snow? (market)

```screen
# The market grew more than Polar did
bridge h=430
- @a (start) Planned units | 1,000
- @b green Bigger market | +500
- @c gray Lost share | -300
- @d (total) Units sold | 1,200
[left 50]
note @e Planned: 10% of 10,000 ;; @e2 Sold: 8% of 15,000
[right]
note @f Market size: 500 × $40 = $20,000 F ;; @f2 Market share: 300 × $40 = $12,000 U
```

So is the sales team right to celebrate those 200 units? That depends on what everybody else did. [a] Polar's plan was 1,000 units. [e] It thought the whole market would buy 10,000, and that it would get 10%. Then it snowed, more than anybody could remember, and the market bought 15,000. [b] If Polar had just kept its 10%, it would've sold 1,500. That's 500 more, [f] and at $40, it's $20,000, favorable. It's called the market size variance. Polar didn't do that. The snow did. [c] But Polar didn't sell 1,500. [d] It sold 1,200, [e2] and that's only 8% of the market. So it's 300 units short of what it should've had. [f2] At $40, that's $12,000, unfavorable, and it's called the market share variance. In a record winter, Polar lost ground to its competitors. So much for the party.

## The whole tree (tree)

```screen
# One miss, in four pieces
tree
- @a Missed the plan ;; $2,800 U
  - @p Price ;; $4,800 U
  - @v Volume ;; $2,000 F
    - @m Mix ;; $6,000 U
    - @q Quantity ;; $8,000 F
      - @z Market size ;; $20,000 F
      - @h Market share ;; $12,000 U
```

Here's the whole thing, from the top. [a] Polar missed its plan by $2,800. [p] The sale on snowshoes cost $4,800. [v] The volume gave back $2,000. [m] But inside the volume, people moved to the product that earns less, [q] and that hid how much the total had grown. [z] And inside that, the market did all of the growing, [h] while Polar lost some of its share. Every branch adds up to the one above it. So if a question gives you all of them except one, you can work it out. And look at which ones the managers can do something about. They can't do anything about the snow. But they set the price, they decide what to put in the window, and they can fight for their share.

## Your turn: February (try)

```screen
# A good month, or a bad one?
[left 60]
table tight Polar, February | Budget | Actual
- @t1 Units, whole market | 5,000 | 6,000
- @t2 Polar's share | 10% | 9%
- @t3 Polar's units | 500 | 540
- @t4 Average margin, planned | $40 |
[right]
countdown Market size and share
--- @go
# 40 more units, and still losing ground
table February | Units | Variance
- @g1 Market size: 10% of 1,000 more | 100 more | $4,000 F
- @g2 Market share: 540, not 600 | 60 fewer | 2,400 U
- (total) @g3 Sales quantity | 40 more | $1,600 F
```

You try the next month. [t1] The whole market was supposed to buy 5,000 units, and it bought 6,000. [t2] Polar planned on 10% of it, and it got 9%. [t3] So it sold 540 units, when it had planned on 500. [t4] The planned average margin is still $40. How much was market size, and how much was market share? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] The market bought 1,000 more, and Polar's planned share of that is 100. At $40, that's $4,000, favorable. [g2] 10% of the real market would've been 600 units. It sold 540, so it's 60 short. $2,400, unfavorable. [g3] Together, that's 40 units, and $1,600. It's ahead of the plan, and it's falling behind its competitors, again.

## The way to work it (recap)

```screen
# Which units, and which dollars?
table  | Units | Dollars
- @r1 Price | Sold | The change in price
- @r2 Volume | Sold, less planned | Planned margin
- @r3 Mix | Sold, less the planned mix of it | Planned margin
- @r4 Quantity | Total sold, less total planned | Average planned margin
- @r5 Market size and share | Split the quantity | Average planned margin
```

So for each one, ask two things. Which units, and which dollars? [r1] Price goes by the units that sold, and the change in price. [r2] Volume is the change in units, at the planned margin. [r3] Mix compares what sold with the same total, in the planned mix. [r4] Quantity is the change in the total, at the average margin. [r5] And market size and share split that one again.

## Two variances for Moon Bear (question)

Here's one from the book. It's one product this time, so there's no mix. You need the price variance, and then the volume variance, in contribution margin. Watch which units go with which one. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Sold units for price, planned margin for volume
[left 55]
table Moon Bear | Units | Dollars | Variance
- @a Price | 11,000 sold | $3 more | $33,000 F
- @b Volume | 1,000 fewer | $30 | $30,000 U
note @c The extra $1 of cost is neither ;; It's a cost variance
[right]
answers
- @ok $33,000 F; $30,000 U
- @x1 $33,000 F; $32,000 U ;; Uses the actual margin
- @x2 $33,000 F; $80,000 U ;; That's the revenue version
- @x3 $36,000 F; $30,000 U ;; Uses the planned units
```

[a] The price is $3 higher, on the 11,000 tents that sold. $33,000, favorable. [b] It sold 1,000 fewer than planned, and each one was supposed to earn $80 less $50, or $30. So that's $30,000, unfavorable, [ok] and there's the answer. [x1] If you got $32,000, you used the margin that it really made. That brings the price and the cost back in. [x2] $80,000 is the lost revenue, but the question asks about contribution margin. [x3] And $36,000 gives the higher price to tents that nobody bought. [c] What about the variable cost, that went up by $1? It's real, but it's a cost variance. It isn't in either of these.

## Where to go next (outro)

So the next time a sales team throws a party, ask how big the market got. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] That's the end of variances. In the next video, we go back to where the plan comes from. We'll start with a sales forecast, and end with a purchase order. [date] See you there.
