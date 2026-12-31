---
number: 4.5
title: Two ways breakeven moves: // the mix and the machine
subtitle: The same sales, and a very different profit
bear: bicycle
question: MCQ-BAR-00233
---

## Every bike sold (hook)

```screen
# Sold every bike, and made nothing
[left 50]
image bike-fair 1:1 w=440
[right]
table Kodiak Bikes | Plan | Actual
- @a Bikes sold | 1,200 | 1,200
- (hl@b2) @b Profit | $36,000 | $0
```

Kodiak Bikes planned to sell 1,200 bikes this year. [a] And it sold exactly 1,200. It didn't cut a price, and it didn't go over on any cost. [b] It was supposed to make $36,000. It made nothing. Not one dollar. [b2] Now the owner wants to know who took the money, and nobody did. [title] In this video, we'll see how breakeven can move while you're not looking. It can happen because of what you sell. And it can happen because of how you make it.

## An average that depends on the mix (avg)

```screen
# You need the mix to get one margin
[left 70]
table A bike | Kids' | Road
- @a Price | $160 | $480
- @b Variable cost | 100 | 300
- (total) @c Contribution margin | $60 | $180
eq @d Half of $60 + half of $180 | @e **= $120 a bike**
eq @f $108,000 fixed ÷ $120 | @g **= 900 bikes to break even**
[right]
image city-safety-hub 1:1 w=360
```

When we did breakeven, Koala had one hammock and one margin. Kodiak has two bikes. [a] A kids' bike sells for $160, and a road bike for $480. [b] Take out the variable costs, [c] and the kids' bike leaves $60, and the road bike leaves $180. The fixed costs are $108,000. So how many bikes does it take to break even? You can't say, until somebody tells you the mix. The plan was half and half. [d] So take half of $60, and half of $180. [e] The average bike brings in $120. [f] Divide that into the fixed costs, [g] and it's 900 bikes, 450 of each. Kodiak planned on 1,200, so there was plenty of room.

## The mix shifts (shift)

```screen
# The same 1,200 bikes, at a lower average
svg h=580
<text data-at="p" x="0" y="44" font-weight="500">The plan: half and half</text>
<icon name="bicycle" x="62" y="72" size="130" class="gray" data-at="p+0.00" data-fx="fade" /><icon name="bicycle" x="252" y="72" size="130" class="gray" data-at="p+0.15" data-fx="fade" /><icon name="bicycle" x="442" y="72" size="130" class="green" data-at="p+0.30" data-fx="fade" /><icon name="bicycle" x="632" y="72" size="130" class="green" data-at="p+0.45" data-fx="fade" />
<text data-at="pa" x="860" y="128">Average margin $120</text><text data-at="pb" x="860" y="174" class="ax">Breakeven 900 bikes</text>
<wave y="270" data-at="q" />
<text data-at="q" x="0" y="384" font-weight="500">What sold: three to one</text>
<icon name="bicycle" x="62" y="412" size="130" class="gray" data-at="q+0.00" data-fx="fade" /><icon name="bicycle" x="252" y="412" size="130" class="gray" data-at="q+0.15" data-fx="fade" /><icon name="bicycle" x="442" y="412" size="130" class="gray" data-at="q+0.30" data-fx="fade" /><icon name="bicycle" x="632" y="412" size="130" class="green" data-at="q+0.45" data-fx="fade" />
<text data-at="qa" x="860" y="468">Average margin $90</text><text data-at="qb" x="860" y="514" font-weight="500">Breakeven 1,200 bikes</text>
```

But that's not what people bought. [p] In the plan, two out of every four bikes were road bikes. Those are the green ones. [pa] The average was $120, [pb] and breakeven was 900. [q] What really sold was three kids' bikes for every road bike. So now the average is three quarters of $60, plus one quarter of $180. [qa] That's only $90. [qb] Divide $108,000 by that, and breakeven is 1,200 bikes. And how many did it sell? 1,200. So it broke even, and that's all it did. In the video on sales variances, this was the mix variance. That's what you call it afterward. In a plan, you want to see it coming. So don't ask only how many you'll sell. Ask how many of which.

## Or count in bundles (bundle)

```screen
# A bundle is the mix in whole numbers
table One bundle | Kids' | Road | Together
- @a Bikes | 3 | 1 | 4
- @b Contribution margin | $180 | $180 | @b2 $360
- @s Sales | $480 | $480 | @s2 $960
eq @c $108,000 ÷ $360 = 300 bundles, | @d **or 1,200 bikes**
eq @e $108,000 ÷ 37.5% | @f **= $288,000 of sales**
```

Sometimes the question gives you the mix as a ratio, like 3 to 1. Then it's easier to think in bundles. [a] One bundle is 3 kids' bikes and 1 road bike. [b] That's 3 times $60, plus $180, [b2] so $360. [c] It takes 300 bundles to cover the fixed costs. But don't stop there. Nobody buys a bundle. There are 4 bikes in each one, [d] so it's 1,200 bikes, 900 kids' and 300 road. And if you want breakeven in dollars, [s] a bundle sells for [s2] $960. $360 out of $960 is 37.5%. [e] So divide the fixed costs by that, [f] and it's $288,000.

## Your turn: helmets and lights (try)

```screen
# How many of each to break even?
[left 60]
table tight Kodiak's extras | Helmet | Light
- @t1 Contribution margin | $30 | $10
- @t2 The mix | 2 | 3
- @t3 Fixed costs | $27,000 |
[right]
countdown Helmets, and lights
image workshop 1:1 w=290
--- @go
# 300 bundles, and then unpack them
[left 70]
table Breakeven | Working | Units
- @g1 One bundle | 2 × $30 + 3 × $10 | $90
- @g2 Bundles | $27,000 ÷ $90 | 300
- @g3 Helmets | 300 × 2 | 600
- @g4 Lights | 300 × 3 | 900
[right]
image factory 1:1 w=360
```

You try one. Kodiak has a corner of the shop for extras. [t1] A helmet has a margin of $30, and a light has $10. [t2] It sells 2 helmets for every 3 lights. [t3] The corner has fixed costs of $27,000. How many helmets, and how many lights, does it take to break even? [stop] Stop the video here, and work it out. [pause 8] [go] [g1] A bundle is 2 helmets and 3 lights, and that's $90. [g2] $27,000 divided by $90 is 300 bundles. [g3] Now unpack them. 600 helmets, [g4] and 900 lights. If you used a plain average of the two margins, $20, you got 1,350 things to sell. That forgets that most of them are lights.

## Now, the machine (lines)

```screen
# Two ways to make a bike, and one crossing
svg h=580
<path d="M210 500H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="513" text-anchor="end">-$80,000</text>
<path d="M210 422H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="435" text-anchor="end">-$40,000</text>
<path d="M210 343H1410" stroke="var(--quiet)" stroke-width="4" /><text class="ax" x="190" y="356" text-anchor="end">$0</text>
<path d="M210 265H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="278" text-anchor="end">$40,000</text>
<path d="M210 187H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="200" text-anchor="end">$80,000</text>
<path d="M210 108H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="121" text-anchor="end">$120,000</text>
<path d="M210 30H1410" stroke="var(--line)" stroke-width="2" /><text class="ax" x="190" y="43" text-anchor="end">$160,000</text>
<text class="ax" x="210" y="562" text-anchor="middle">600 bikes</text>
<text class="ax" x="510" y="562" text-anchor="middle">900</text>
<text class="ax" x="810" y="562" text-anchor="middle">1,200</text>
<text class="ax" x="1110" y="562" text-anchor="middle">1,500</text>
<text class="ax" x="1410" y="562" text-anchor="middle">1,800</text>
<path data-at="l" data-fx="draw" data-d="1.6" pathLength="1000" style="stroke-dasharray:1000 1000" d="M210 414L1410 132" fill="none" stroke="var(--road)" stroke-width="8" stroke-linecap="round" /><text data-at="l+1" data-fx="fade" x="1436" y="145" font-weight="500">People</text>
<path data-at="m" data-fx="draw" data-d="1.6" pathLength="1000" style="stroke-dasharray:1000 1000" d="M210 484L1410 61" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" /><text data-at="m+1" data-fx="fade" x="1436" y="74" font-weight="500">Machine</text>
<g data-at="be" data-fx="fade"><circle cx="510" cy="343" r="11" fill="var(--road)" stroke="#ffffff" stroke-width="4" /><circle cx="610" cy="343" r="11" fill="var(--green)" stroke="#ffffff" stroke-width="4" /></g>
<g data-at="x" data-fx="fade"><circle cx="810" cy="273" r="13" fill="var(--text)" stroke="#ffffff" stroke-width="4" /><text x="790" y="223" text-anchor="end">Both make $36,000</text></g>
```

So that was the mix. Here's the other way that breakeven moves. Somebody offers Kodiak a machine that does part of the assembly. It'd save $60 of labor on every bike, but the fixed costs would go from $108,000 to $180,000. Let's go back to the planned mix. [l] With people, each bike brings in $120, and this is the profit. [m] With the machine, each one brings in $180. It starts out lower, because there's more to cover, but it climbs faster. [be] So it breaks even later, at 1,000 bikes instead of 900. [x] And somewhere, the lines have to cross. That's the indifference point. To the left of it, Kodiak makes more with people. To the right, it makes more with the machine.

## Where do they cross? (cross)

```screen
# Extra fixed costs, over the extra margin
[left 70]
eq @a $72,000 more fixed ÷ $60 more a bike | @b **= 1,200 bikes**
table Profit at | People | Machine
- @c 1,000 bikes | $12,000 | $0
- (hl@d2) @d 1,200 bikes | $36,000 | $36,000
- @e 1,500 bikes | $72,000 | $90,000
[right]
image factory-machine 1:1 w=360
```

You don't need the chart to find it. [a] The machine costs $72,000 more a year, and it brings in $60 more on each bike. So how many bikes does it take to pay for itself? [b] 1,200. [c] At 1,000 bikes, you're better off with people. [d] At 1,200, it doesn't matter. [d2] You make $36,000 either way. [e] At 1,500, the machine's ahead by $18,000. And Kodiak's plan is 1,200. So the profit can't decide this one. Something else has to.

## The risk isn't the same (dol)

```screen
# The same profit, and more to lose
table At 1,200 bikes | People | Machine
- @a Contribution margin | $144,000 | $216,000
- @b Profit | $36,000 | $36,000
- (hl@c2) @c Operating leverage | 4 | 6
- @d If sales drop by 10% | @d2 Profit drops 40% | @d3 Profit drops 60%
note @e Or start from the margin of safety ;; @e2 25% to spare: 1 ÷ 25% = 4
```

What decides it is what happens if you're wrong. [a] Take the contribution margin [b] and divide it by the profit. [c] That's 4 with people, and 6 with the machine. [c2] It's called the degree of operating leverage, and it's a multiplier. [d] Say that sales drop by 10%. [d2] With people, profit drops by 4 times that, so 40%. [d3] With the machine, it's 60%. It works on the way up, too, so the machine is better if sales are growing. [e] There's a shortcut, and the exam loves it. Breakeven with people is 900, so Kodiak has 300 bikes to spare out of 1,200. That's 25%. [e2] 1 divided by 25% is 4. The closer you are to breakeven, the bigger that number gets. So it isn't a fact about the company. It's only true at one level of sales.

## Four things to keep straight (recap)

```screen
# What moves, and how you find it
recap
- @r1 Average margin | @r1b Each margin × its share of the mix
- @r2 Bundles | @r2b Unpack them at the end
- @r3 Indifference point | @r3b Extra fixed costs ÷ extra margin
- @r4 Operating leverage | @r4b Contribution margin ÷ profit
```

Here's what to keep. [r1] With more than one product, [r1b] weight each margin by its share of the mix. [r2] If you use bundles, [r2b] unpack them at the end. [r3] When two plans have different fixed costs, [r3b] divide the difference by the difference in margins. [r4] And operating leverage [r4b] is the contribution margin over the profit, or 1 over the margin of safety percentage.

## Sales fall short at Polar (question)

Here's one from the book. It gives you budgeted sales and breakeven sales, and it never gives you the profit. You don't need it. Start with the room that Polar has to spare. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# 20% to spare means a multiplier of 5
[left 54]
table Polar | Amount
- @a Room to spare | $400,000
- @b Out of $2,000,000 | 20%
- @c 1 ÷ 20% | 5
- (total) @d 5 × 8% | 40%
[right]
answers
- @x1 1.6% ;; Multiplies by the 20%
- @x2 8.0% ;; Forgets the fixed costs
- @x3 10.0% ;; Divides by 80%
- @ok 40.0%
```

[a] Polar has $400,000 between its budget and breakeven. [b] Out of $2,000,000, that's 20%. [c] 1 divided by 20% is 5. So whatever happens to sales, profit moves 5 times as far. [d] Sales fall 8%, and profit falls 40%. [ok] There's the answer. [x1] 1.6% multiplies by the 20% when you should divide by it. [x2] 8% says that profit moves right along with sales, and that's only true if there aren't any fixed costs. [x3] And 10% uses the 80% that it takes to break even, not the 20% that's left. The 35% margin ratio is in there, too, but you don't need it.

## Where to go next (outro)

So when two plans make the same profit, ask which one you'd want in a bad year. [links] The full chapter is free on cpabear.com, along with its practice questions. [next] We've been saying, what if sales drop by 10%? In the next video, we'll do that to every number in a plan, one at a time, and find the one that could sink it. [date] See you there.
