---
number: 4.5
title: Two ways breakeven moves: // the mix and the machine
subtitle: The same sales, and a very different profit
bear: bicycle
voice: Reece
spoken: shine
links: Planning Techniques: the chapter, its practice questions, and a simulation
---

## Every bike sold (hook)

```screen
# __@ti1* Breakeven__ is where profit starts
[left 40]
image bike-shop 1:1 w=480
[right]
list plain
- @b1 Below it, there is __@b1b=yellow a loss__
- @b2 Above it, there is __@b2b a profit__
- @mv But it __@mv2* can move__
--- @kod
# Kodiak Bikes sold every bike, and __@ti2=yellow made nothing__
[left 42]
image bike-fair 1:1 w=480
[right]
table Kodiak Bikes | Plan | Actual
- @a Bikes sold | 1,200 | @a2 ((@a3 1,200))
- (total) @p Profit | @p1 $36,000 | @p2 ((@p3=black $0))
text @who Who took the __@who2=yellow $36,000__?
```

[ti1] Breakeven is the point where a company covers all of its costs, and has nothing left over. [b1] Sell less than that, and [b1b] you lose money. [b2] Sell more, and [b2b] you make some. [mv] But that point [mv2] can move while you're not looking. [kod] Kodiak Bikes planned to sell [a] 1,200 bikes this year, [a2] and it sold [a3] exactly 1,200. It didn't cut a price, and it didn't go over on any cost. [p] It was supposed to make [p1] $36,000. [p2] It made [p3] [ti2] nothing. [who] So who took [who2] the money? Nobody did. [title] In this video, we'll see how [avg] two products share one breakeven point, and how [shift] it moves when people buy the cheaper one. We'll count [bundle] in bundles, [dollars] in sales dollars, and [target] add a target and the tax. Then we'll bring in [lines] a machine, find [cross] the point where it beats people, and see [dol] how much riskier it is.

## Two bikes, one breakeven (avg)

```screen
# Kodiak Bikes has __@ti1 two margins__
[left 42]
image bike-line 1:1 w=480
[right]
table One bike | Kids' bike | Road bike
- @a Price | @a1 $160 | @a2 $480
- @b Variable cost | @b1 (100) | @b2 (300)
- (total) @c Contribution margin | @c1 ((@c1b $60)) | @c2 ((@c2b $180))
text @cm It pays for __@cm2 the fixed costs__ first
--- @mix
# You need __@ti2* the sales mix__ first
table The plan: half and half | Kids' bike | Road bike | Average bike
- @m2 Share of the bikes | 50% | 50% |
- @m3 Contribution margin | $60 | $180 | @m4 ((@m5 $120))
eq @m6 $108,000 of fixed costs ÷ $120 = | @m7 ((@m7b 900 bikes))
--- @chk
# 450 of each bike __@ti3 pays for everything__
stack max=108000 Fixed costs: $108,000
- @k1 gray 27000 __@k1b $27,000__ ;; 450 kids' bikes
- @k2 green 81000 __@k2b $81,000__ ;; 450 road bikes
text @k3 The plan was 1,200, so there was __@k4 plenty of room__
```

When we did breakeven, Koala Inc. had one hammock, and one margin. Kodiak has [ti1] two. [a] A kids' bike sells for [a1] $160, and a road bike for [a2] $480. [b] Take out the variable costs, which go up with every bike, [b1] $100 [b2] and $300. [c] What's left is the contribution margin. It's [c1] [c1b] $60 for the kids' bike, and [c2] [c2b] $180 for the road bike. [cm] That money pays for [cm2] the fixed costs first, like the rent, and the rest is profit. [mix] So how many bikes does it take to break even? You can't say yet. You need [ti2] the sales mix, which is how many of each one it sells. [m2] The plan was half and half. [m3] So take half of $60, and half of $180. [m4] The average bike brings in [m5] $120. [m6] Divide that into the fixed costs, $108,000, [m7] and it's [m7b] 900 bikes. [chk] Let's check it. 900 bikes is 450 of each. [k1] The kids' bikes bring in [k1b] $27,000, [k2] and the road bikes bring in [k2b] $81,000. Together, that [ti3] pays for the $108,000, with nothing left. [k3] And Kodiak planned on 1,200, so there was [k4] plenty of room.

## The mix shifts (shift)

```screen
# The same number of bikes, and __@ti1=yellow a lower average__
svg h=560
<text data-at="p" x="0" y="44" font-weight="500">The plan: half and half</text>
<icon name="bicycle" x="62" y="72" size="130" class="gray" data-at="p+0.00" data-fx="fade" /><icon name="bicycle" x="252" y="72" size="130" class="gray" data-at="p+0.15" data-fx="fade" /><icon name="bicycle" x="442" y="72" size="130" class="green" data-at="pg" data-fx="fade" /><icon name="bicycle" x="632" y="72" size="130" class="green" data-at="pg+0.15" data-fx="fade" />
<text data-at="pa" x="860" y="152">Average margin: $120</text>
<wave y="270" data-at="q" />
<text data-at="q" x="0" y="364" font-weight="500">What sold: 3 kids' bikes to 1 road bike</text>
<icon name="bicycle" x="62" y="392" size="130" class="gray" data-at="q1" data-fx="fade" /><icon name="bicycle" x="252" y="392" size="130" class="gray" data-at="q1+0.15" data-fx="fade" /><icon name="bicycle" x="442" y="392" size="130" class="gray" data-at="q1+0.30" data-fx="fade" /><icon name="bicycle" x="632" y="392" size="130" class="green" data-at="q2" data-fx="fade" />
<text data-at="r" x="860" y="440">¾ of $60, and ¼ of $180</text><text data-at="r1" x="860" y="504" font-weight="500" hl="r2">Average margin: $90</text>
--- @bem
# __@ti2 Breakeven__ moved up to meet the sales
columns h=440
- @x1 gray Breakeven // in the plan | 900
- @x2 green Breakeven with // what sold | 1,200
- @x3 gray What Kodiak Bikes // sold | 1,200
--- @lost
# Where did __@ti3* the $36,000__ go?
[left 40]
image bike-buyer 1:1 w=480
[right]
table @l0 300 people change their minds | Margin
- @l1 The road bike in the plan | $180
- @l2 The kids' bike in its place | (60)
- (total) @l3 Lost each time | ((@l3b=black $120))
eq @l4 300 bikes × $120 = | @l5 ((@l5b $36,000))
--- @vr
# In a variance report, this is __@ti4* the mix variance__
buckets h=250
- @va ![statement-detective] Afterward
  - @va1 The mix variance // says __@va2 what went wrong__
- @vb ![bike-website] In the plan
  - @vb1 Ask __@vr2 how many of each__ // you will sell
```

But that's not what people bought. [p] In the plan, two out of every four bikes were road bikes. [pg] Those are the green ones. [pa] The average margin was $120. [q] What really sold was [q1] three kids' bikes [q2] for every road bike. People liked the cheaper one. So the average [ti1] went down. [r] It's three quarters of $60, plus one quarter of $180, [r1] and that's only [r2] $90. [bem] Now divide $108,000 by $90. [x1] Breakeven isn't 900 bikes anymore. [x2] It's [ti2] 1,200. [x3] And how many did Kodiak sell? 1,200. So it broke even, and that's all it did. [lost] So where did [ti3] the $36,000 go? In the plan, 600 people took the road bike. [l0] But 300 of them bought the kids' bike. [l1] Each time, Kodiak gave up $180 [l2] and got $60. [l3] So it lost [l3b] $120. [l4] 300 times $120 is [l5] [l5b] $36,000. That's the whole profit. [vr] In the video on sales variances, this was [ti4] the mix variance. [va] That's what you call it afterward, [va1] when it tells you [va2] what went wrong. [vb] In a plan, you want to see it coming. So don't only ask how many bikes you'll sell. [vb1] Ask [vr2] how many of each.

## Or count in bundles (bundle)

```screen
# A bundle is __@ti1* the mix in whole numbers__
table One bundle | How many | Margin on one | Margin
- @b1 Kids' bikes | __@b1b 3__ | @b3 $60 | @b3b $180
- @b2 Road bikes | __@b2b 1__ | @b4 $180 | @b4b $180
- (total) @b5 The bundle | 4 | | ((@b6 $360))
eq @c $108,000 ÷ $360 = | @c1 ((@c2 300 bundles))
--- @un
# Now __@ti2 unpack the bundles__
cards h=230
- @u1 ![bike-design] Kids' bikes ;; 300 × 3 = __@u1b 900__
- @u2 ![bike-lift] Road bikes ;; 300 × 1 = __@u2b 300__
- @u3 ![bike-shop] Together ;; __@u3b* 1,200 bikes__
text @u4 300 is not the answer, because __@u4b=yellow nobody buys a bundle__
```

Sometimes you get the mix as a ratio, like 3 to 1. Then it's easier to think in bundles. A bundle is just [ti1] the mix, in whole numbers. [b1] So one bundle is [b1b] 3 kids' bikes [b2] and [b2b] 1 road bike. [b3] 3 times $60 [b3b] is $180. [b4] The road bike [b4b] is another $180. [b5] So a bundle brings in [b6] $360. [c] Divide that into the fixed costs, [c1] and it takes [c2] 300 bundles to break even. [un] But don't stop there. You still have to [ti2] unpack them. [u1] There are 3 kids' bikes in each one, so that's [u1b] 900. [u2] There's 1 road bike in each one, so [u2b] 300. [u3] And that's the same [u3b] 1,200 bikes that we got before. [u4] If you forget this step, your answer is 300, and [u4b] nobody buys a bundle.

## Breakeven in sales dollars (dollars)

```screen
# Some things __@ti1 keep more__ of their price
[left 40]
image product-test 1:1 w=480
[right]
table Kodiak's extras | Helmet | Light
- @h1 Price | $60 | @g1 $50
- @h2 Contribution margin | $30 | @g2 $10
- @h3 It keeps | ((@h3b 50%)) | @g3 ((@g3b=black 20%))
- @m The mix | __@m1 2__ | __@m2 3__
--- @bd
# The bundle keeps __@ti2 one third__ of its price
stack max=270 One bundle sells for __@d1* $270__
- @d2 green 90 $90 ;; __@ti2b* One third__, its margin
- @d3 gray 180 $180 ;; Variable costs
text @d4 That is its __@d4b* contribution margin ratio__
eq @e1 $27,000 of fixed costs ÷ one third = | @e2 ((@e3 $81,000 of sales))
--- @av
# A plain average is __@ti3=yellow too low__
columns h=380 $
- @v2 dark With a plain average, // __@v2b=yellow 35%__ | 77,143
- @v3 green With the bundle, // one third | 81,000
text @v4 Lights are __@v5 more than half__ of the sales
```

What if you need breakeven in sales dollars? Kodiak also sells extras, in a corner of the shop. [h1] A helmet sells for $60, [h2] and its margin is $30. [h3] So it [ti1] keeps [h3b] half of its price. [g1] A light sells for $50, [g2] and its margin is $10. [g3] It keeps only [g3b] 20%. [m] And Kodiak sells [m1] 2 helmets for every [m2] 3 lights. [bd] So make a bundle. 2 helmets and 3 lights sell for [d1] $270. [d2] Their margin is $90. [d3] The other $180 is variable costs. So the bundle keeps $90 out of $270, which is [ti2] [ti2b] one third. [d4] That's called [d4b] the contribution margin ratio. [e1] The corner has $27,000 of fixed costs. Divide that by one third, [e2] and it takes [e3] $81,000 of sales to break even. [av] What if you just take the average of 50% and 20%? [v2] That's [v2b] 35%, and you get about $77,000. [v3] The right answer is $81,000, so that's [ti3] too low. [v4] Lights keep less, and they're [v5] more than half of the sales.

## A target, and the tax (target)

```screen
# The tax comes out __@ti1 before you keep anything__
[left 32]
image income-tax-withheld 1:1 w=400
[right]
text @t0 The owner wants to keep __@t0b $54,000__
stack @t1 max=72000 Profit before tax: __@t4* $72,000__
- @t1 (hatch) 18000 __@t1b $18,000__ ;; Tax, 25%
- @t2 green 54000 __@t2b $54,000__ ;; What the owner keeps, 75%
eq @t3 $54,000 ÷ 75% = | @t3b ((@t3c $72,000))
--- @nd
# The bikes have to __@ti2 pay for both__
table Kodiak Bikes | The planned mix
- @n1 Fixed costs | $108,000
- @n2 Profit before tax | 72,000
- (total) @n3 To cover | $180,000
eq @n4 $180,000 ÷ $120 = | @n5 ((@n5b 1,500 bikes))
text @n6 With $54,000, you would be __@n7=yellow 150 bikes short__
```

Nobody opens a shop to break even. [t0] Say the owner wants to keep [t0b] $54,000, after a 25% tax. You can't add that to the fixed costs yet, because [ti1] the tax comes out first. [t1] If it takes [t1b] 25%, [t2] you keep [t2b] 75%. [t3] So divide $54,000 by 75%, [t3b] and that's [t3c] $72,000. [t4] That's what Kodiak has to make before tax. [nd] Now you can add it. [n1] The bikes have to cover the fixed costs, [n2] and the $72,000, [ti2] both of them. [n3] That's $180,000. [n4] With the planned mix, an average bike brings in $120, [n5] so it takes [n5b] 1,500 bikes. [n6] If you forget the tax and add $54,000, [n7] you're 150 bikes short.

## Now, the machine (lines)

```screen
# Should Kodiak Bikes __@ti1 buy a machine__?
[left 40]
image automate-question 1:1 w=480
[right]
table In a year | People | Machine
- @a Fixed costs | @a1 $108,000 | @a2 ((@a3=black $180,000))
- @b Average margin | @b1 $120 | @b2 ((@b3 $180))
- (total) @c Breakeven, in bikes | @c1 900 | @c2 1,000
--- @ch
# The machine starts lower, and __@ti2 climbs faster__
chart h=440 x=600..1800 y=-80000..160000:80000 $ xt="600 Fewer bikes, 1800 More bikes" right=150
- hline gray 0
- @l line dark 600,-36000 1800,108000 ;; People
- @m line green 600,-72000 1800,144000 ;; Machine
- @m1 dot gray 900,0 at=690,24000 ;; 900 bikes
- @m2 dot green 1000,0 at=1040,-26000 ;; 1,000 bikes
- @x (ring) dot dark 1200,36000 at=880,84000 ;; Indifference point
text @x2 At that point, both make __@x3 the same profit__
```

So that was the mix. The machine is the other way that breakeven moves. [ti1] Somebody offers Kodiak a machine that does part of the work. [a] The fixed costs would go [a1] from $108,000 [a2] to [a3] $180,000. [b] But it saves $60 of labor on every bike. So the average margin goes [b1] from $120 [b2] to [b3] $180. [c] And breakeven goes up, [c1] from 900 bikes [c2] to 1,000. [ch] Here's the profit at every number of bikes. [l] This is the line with people. [m] And this is the one with the machine. It starts out lower, because there's more to pay for. [m1] People break even at 900, [m2] and the machine at 1,000. But the machine's line [ti2] climbs faster, because it makes more on every bike. [x] So somewhere, they have to cross. That's called the indifference point, [x2] because you make [x3] the same profit either way.

## Where do they cross? (cross)

```screen
# How many bikes __@ti1 pay for the difference__?
bridge h=360 $
- @a (start) Fixed costs // with people | 108,000
- @a1 The difference | 72,000
- @a2 (total) Fixed costs // with the machine | 180,000
eq @b $72,000 more cost ÷ $60 more margin = | @c1 ((@c2 1,200 bikes))
--- @tab
# __@ti2* Below 1,200 bikes__, people make more
table Profit at | People | Machine
- @d 1,000 bikes | ((@d2 $12,000)) | $0
- @e 1,200 bikes | $36,000 | __@e2=yellow $36,000__
- @f 1,500 bikes | $72,000 | ((@f2 $90,000))
text @g The plan is 1,200, so __@g2=yellow profit cannot decide__
```

You don't need a chart to find it. [a] The fixed costs go from $108,000 [a2] to $180,000, [a1] so the machine costs $72,000 more a year. [b] And it brings in $60 more on every bike. So how many bikes does it take [ti1] to pay for the difference? [c1] $72,000 divided by $60 [c2] is 1,200. [tab] Let's see if that's right. [d] At 1,000 bikes, people make [d2] $12,000, and the machine makes nothing. [e] At 1,200, it's $36,000 [e2] either way. [f] At 1,500, people make $72,000, and the machine makes [f2] $90,000. So [ti2] below 1,200 you want people, and above it you want the machine. [g] But Kodiak's plan is exactly 1,200. So [g2] the profit can't decide this one.

## The risk isn't the same (dol)

```screen
# What happens __@ti1 if the plan is wrong__?
table At 1,200 bikes | People | Machine
- @a Contribution margin | $144,000 | $216,000
- @b Profit | ÷ $36,000 | ÷ $36,000
- (total) @c Degree of operating leverage | @c1 ((@c1b 4)) | @c2 ((@c2b=black 6))
text @cc It says __@cc2* how hard profit moves__ when sales move
--- @drop
# Sales drop 10%, and the machine __@ti2=yellow loses more__
columns h=360 $
- @d0 gray The plan // for both | 36,000
- @d1 green People // __@d1b 40% less__ | 21,600
- @d2 dark Machine // __@d2b=yellow 60% less__ | 14,400
text @up If sales grow 10%, the machine's profit __@up2 grows 60%__
--- @ms
# The shortcut is __@ti3* the margin of safety__
stack max=1200 The plan with people: 1,200 bikes
- @s1 gray 900 900 ;; Breakeven
- @s2 green 300 300 ;; __@s2b 25%__ to spare
eq @s4 1 ÷ 25% = | @s5 ((@s5b 4))
--- @mvd
# Leverage is highest __@ti4=yellow close to breakeven__
columns h=420
- @v2 dark 1,000 bikes | 10
- @v0 green 1,200 bikes | 4
- @v1 gray 1,500 bikes | 2.5
```

So look at [ti1] what happens if the plan is wrong. [a] Take the contribution margin, [b] and divide it by the profit. [c] With people, [c1] [c1b] it's 4. With the machine, [c2] [c2b] it's 6. That's called the degree of operating leverage. [cc] It tells you [cc2] how hard profit moves when sales move. [drop] Say that sales drop by 10%. [d0] Both plans started at $36,000. [d1] With people, profit drops 4 times as much as sales, [d1b] so 40%. [d2] With the machine, it drops 6 times as much, [d2b] and that's 60%. So with the machine, you have [ti2] more to lose. [up] But it works on the way up, too. If sales grow by 10%, the machine's profit [up2] grows by 60%. [ms] There's a shortcut to that number. [s1] With people, breakeven is 900 bikes. [s2] So Kodiak has 300 to spare, out of 1,200, [s2b] and that's 25%. It's called [ti3] the margin of safety. [s4] Now divide 1 by 25%, [s5] and you get [s5b] 4 again. [mvd] But that 4 isn't a fact about the company. [v0] It's only true at 1,200 bikes. [v1] At 1,500, it's 2.5. [v2] At 1,000, it's 10. That's because you're [ti4] so close to breakeven that a few bikes change everything.

## So which one would you pick? (pick)

```screen
# It depends on __@ti1 how sure you are__
buckets h=250
- @p1 ![bike-line] People
  - @p1a Sales __@p1b go up and down__
  - @p1c It loses less in a bad year
- @p2 ![cooler-assembly-line] Machine
  - @p2a Sales __@p2b will surely grow__
  - @p2c It makes more on every extra bike
text @p3 Is the machine worth its price? __@p4 That takes net present value__
```

So would you buy the machine? It depends on [ti1] how sure you are about the sales. [p1] Stay with people [p1a] if sales [p1b] go up and down a lot, [p1c] because you'll lose less in a bad year. [p2] Buy the machine [p2a] if you're sure that [p2b] they'll grow, [p2c] because it makes more on every extra bike. [p3] And there's one thing that none of this tells you, and it's whether the machine is worth its price. [p4] For that, you need net present value, and we'll get to it soon.

## Five things to keep straight (recap)

```screen
# What moves breakeven, and how do you find it?
recap
- @r1 The mix | @r1b __@r1c* Weight each margin__ by its share
- @r2 Bundles | @r2b __@r2c* Unpack them__ at the end
- @r3 A target after tax | @r3b __@r3c* Divide first__, by what you keep
- @r4 Indifference point | @r4b __@r4c* Extra fixed costs__ ÷ extra margin
- @r5 Operating leverage | @r5b __@r5c Contribution margin__ ÷ profit
```

Here's what to keep. [r1] With more than one product, [r1b] [r1c] weight each margin by its share of the mix. [r2] If you count in bundles, [r2b] [r2c] unpack them at the end. [r3] If a target is after tax, [r3b] [r3c] divide it by the part that you keep, before you do anything else. [r4] To find where two plans make the same profit, [r4b] [r4c] divide the extra fixed costs by the extra margin. [r5] And operating leverage is [r5b] [r5c] the contribution margin divided by the profit.

## Where to go next (outro)

[links] So when two plans make the same profit, ask which one you'd want in a bad year. [next] In the next video, we'll be wrong on purpose. We'll take every number in a plan, change them one at a time, and find the one that could sink it.
