---
number: 16.13
title: Actual against plan: // find the reason
subtitle: A coffee company misses its budget, and we check why
bear: trophy
voice: Reece
spoken: shine
links: Financial Ratio Analysis: the chapter, practice questions, and a simulation
---

## A gap, and a reason (hook)

```screen
# Panda Roastery Co. __@a0 missed its budget__
[left 42]
image roastery 4:3 w=540
[right]
list plain
- @a1 It planned to earn __@a1b $100,000__
- @a2 It earned __@a2b=yellow $80,000__
- @a3 The gap, $20,000, is called __@a3b* a variance__
--- @b
# A variance says where, and __@b0 not why__
[left 38]
image plan-against-log 1:1 w=480
[right]
list plain
- @b1 It compares what happened // __@b1b with the plan__
- @b2 It tells you __@b2b where to look__
- @b3 It doesn't tell you __@b3b=yellow* the reason__
--- @c
# The managers __@c0 have reasons__
[left 42]
image board 4:3 w=540
[right]
list plain
- @c1 "We bought __@c1b cheaper beans__."
- @c2 "We __@c2b raised the price__."
- @c3 "We __@c3b controlled our costs__."
- @c4 "__@c4b Delivery__ cost too much."
```

Panda Roastery roasts coffee, and sells it in bags. This year, it [a0] missed its budget. [a1] It planned to earn [a1b] $100,000. [a2] It earned [a2b] $80,000. [a3] That gap of $20,000 is called [a3b] a variance. [b] [b1] A variance compares what really happened [b1b] with the plan. [b2] So it tells you [b2b] where to look. [b3] But it [b0] doesn't tell you [b3b] the reason. [c] For that, you ask the managers, and they always [c0] have reasons. [c1] One says, we bought [c1b] cheaper beans. [c2] Another says, we [c2b] raised the price. [c3] A third says, we [c3b] controlled our costs. [c4] And the last one says that [c4b] delivery cost too much. Are they right? You can check each one against the numbers. [title] In this video, that's what we'll do. We'll start with [table] the budget and the result, and look at [bags] the number of bags. Then we'll check [beans] the beans, [price] the price, [ads] the advertising, [delivery] and the delivery. We'll put [reasons] all of the reasons together, and finish with [care] when not to trust a variance.

## The budget and the result (table)

```screen
# Ask what it did __@d0 to income__
table Actual, compared with the budget | Higher | Lower
- @d1 Sales | __@d1b Favorable__ | @d2 __@d2b=yellow Unfavorable__
- @d3 A cost | __@d3b=yellow Unfavorable__ | @d4 __@d4b Favorable__
text @d5 Favorable means __@d5b* more income than planned__
--- @e
# Sales were close, and __@e0 costs were not__
table Panda Roastery Co., Year 2 | Budget | Actual | Variance
- @e1 Sales | $1,000,000 | $990,000 | __@e1b=yellow $10,000 U__
- @e2 Cost of goods sold | 600,000 | 585,000 | __@e2b 15,000 F__
- @e3 Operating expenses | 300,000 | 325,000 | __@e3b=yellow 25,000 U__
- (total) @e4 Operating income | $100,000 | $80,000 | ((@e4b=black $20,000 U))
small @e5 F: favorable; U: unfavorable
--- @ee
# The problem seems to be __@ee0 below gross profit__
columns h=360 lines=1
- @ee1 Gross margin, // budget | ((@ee1b=black 40%))
- @ee2 green Gross margin, // actual | ((@ee2b 41%))
- @ee3 Operating margin, // budget | ((@ee3b=black 10%))
- @ee4 green Operating margin, // actual | ((@ee4b 8%))
--- @f
# One line __@f0 hides three__
table Operating expenses | Budget | Actual | Variance
- @f1 Advertising | $80,000 | $50,000 | __@f1b $30,000 F__
- @f2 Delivery | 100,000 | 135,000 | __@f2b=yellow 35,000 U__
- @f3 Wages, and other costs | 120,000 | 140,000 | __@f3b=yellow 20,000 U__
- (total) @f4 Total | $300,000 | $325,000 | ((@f4b=black $25,000 U))
```

First, the two words that go with a variance. Ask what it did [d0] to income. [d1] If sales are higher than the budget, income is higher, so that's [d1b] favorable. [d2] If they're lower, it's [d2b] unfavorable. [d3] For a cost, it's the other way around. Higher is [d3b] unfavorable, [d4] and lower is [d4b] favorable. [d5] So favorable only means [d5b] more income than planned. [e] Here's the year. [e1] Sales were [e1b] $10,000 under the budget. That's only 1%. [e2] The cost of goods sold was lower, too, so that's [e2b] $15,000 favorable. [e0] [e3] But operating expenses were [e3b] $25,000 too high. [e4] Together, that's [e4b] the $20,000. [e5] On the slide, F is favorable, and U is unfavorable. [ee] The margins say the same thing. Divide each profit by the sales. [ee1] The gross margin was planned at [ee1b] 40%, [ee2] and it came to about [ee2b] 41%. That's fine. [ee3] But the operating margin went from [ee3b] 10% [ee4] down to about [ee4b] 8%. So the problem seems to be [ee0] below gross profit, in the operating expenses. [f] Now open that line, because [f0] it hides three. [f1] Advertising was [f1b] $30,000 lower. [f2] Delivery was [f2b] $35,000 higher, [f3] and wages and other costs were [f3b] $20,000 higher. [f4] You only see [f4b] $25,000 when you add them up.

## Count the bags (bags)

```screen
# It sold __@g0 fewer bags__ than it planned
[left 38]
image beans 1:1 w=480
[right]
table Panda Roastery Co. | Budget | Actual
- @g1 Bags sold | 50,000 | __@g1b=yellow 45,000__
- @g2 Price of one bag | $20 | __@g2b $22__
- @g3 Beans for one bag | $12 | __@g3b=yellow $13__
- @g4 Delivery of one bag | $2 | __@g4b=yellow $3__
--- @h
# Compare the costs for __@h0 the same bags__
buckets h=210
- @h1 ![plan] The budget is for 50,000 bags
  - @h2 Fewer bags cost less, // even if __@h2b=yellow nobody saves anything__
- @h3 ![magnifier] The company sold 45,000
  - @h4 So ask what 45,000 bags // __@h4b* should have cost__
--- @y
# A flexible budget uses __@y0 the real number__ of bags
table What the beans should cost, at $12 | Bags | Beans
- @y1 The first budget | 50,000 | $600,000
- @y2 The flexible budget | 45,000 | ((@y2b $540,000))
text @y3 Compare the flexible budget // with __@y3b* what the company really paid__
--- @z
# Not every cost __@z0 changes with the bags__
buckets h=210
- @z1 ![beans] Variable costs
  - @z2 Each bag __@z2b adds more__
  - @z3 The beans, and the delivery
- @z4 ![keys] Fixed costs
  - @z5 The same __@z5b* for any number of bags__
  - @z6 The rent, and the advertising budget
```

Dollars alone can't give you a reason. You also need to know [g1] how many bags the company sold. It planned 50,000, and [g0] it sold [g1b] 45,000. [g2] The price was [g2b] $22 a bag, and not $20. [g3] The beans cost [g3b] $13 a bag, and not $12. [g4] And delivery cost [g4b] $3 a bag, and not $2. [h] This matters a lot. [h1] The budget was made for 50,000 bags. [h2] When you sell fewer, the costs go down, even if [h2b] nobody saves anything. [h3] So for the 45,000 bags that were really sold, [h0] [h4] ask what they [h4b] should have cost. That's called a flexible budget. [y] For the beans, [y1] the first budget was $600,000, for 50,000 bags. [y2] The flexible budget uses [y0] the real number, so it's [y2b] $540,000, for 45,000. [y3] That's the number to compare with what the company [y3b] really paid. [z] But be careful, because not every cost [z0] changes with the bags. [z1] The ones that do are called variable costs. [z2] Each bag [z2b] adds more, [z3] like the beans and the delivery. [z4] The others are fixed costs. [z5] They stay the same [z5b] for any number of bags, [z6] like the rent, or the advertising budget. So a flexible budget only changes the variable ones.

## Were the beans cheaper? (beans)

```screen
# "We bought __@i0 cheaper beans__"
[left 38]
image statement-detective 1:1 w=480
[right]
list plain
- @i0b They cost __@i0c $15,000 less__ than the budget
- @i1 They should have cost $12 a bag: // 45,000 × $12 = __@i1b $540,000__
- @i2 They really cost $13 a bag: // 45,000 × $13 = __@i2b=yellow $585,000__
- @i3 So the beans cost __@i3b=yellow* $45,000 more__, not less
--- @j
# The good news came from __@j0=yellow fewer bags__
bridge h=420 $ min=510000 max=620000
- @j1 (start) Budget | 600000
- @j2 5,000 fewer // bags, at $12 | -60000
- @j3 Beans, $1 more // for each bag | +45000
- @j4 (total) Actual | ((@j4b=black 585000))
```

The first manager says [i0] the beans were cheaper, and it looks right. [i0b] The cost of goods sold was [i0c] $15,000 under the budget. So check it with the flexible budget. [i1] At $12 each, 45,000 bags should have cost [i1b] $540,000. [i2] But they cost $13 each, and that's [i2b] $585,000. [i3] So the beans cost [i3b] $45,000 more, and not less. [j] Then where does the favorable variance come from? [j1] Start with the budget, $600,000. [j2] The company sold 5,000 fewer bags, so it needed $60,000 less of beans. [j3] Each bag then cost a dollar more, and that took back $45,000. [j4] You end at [j4b] $585,000. So the good news came from [j0] selling less. This manager is wrong.

## Did the higher price help? (price)

```screen
# "We __@k0 raised the price__"
[left 38]
image hot-coffee 1:1 w=460
[right]
list plain
- @k1 5,000 fewer bags, at the old $20: // __@k1b=yellow $100,000 less__ in sales
- @k2 45,000 bags, each at $2 more: // __@k2b $90,000 more__ in sales
- @k3 Together: __@k3b* $10,000 less__
--- @l
# A small variance can hide __@l0 two big ones__
bridge h=420 $ min=870000 max=1020000
- @l1 (start) Budget | 1000000
- @l2 Fewer // bags | -100000
- @l3 Higher // price | +90000
- @l4 (total) Actual | ((@l4b=black 990000))
```

The second manager says that [k0] the higher price made up for most of the bags that they didn't sell. Split the sales variance in two, and check. [k1] They sold 5,000 fewer bags. At the old price of $20, that's [k1b] $100,000 less. [k2] And on the 45,000 bags that they did sell, they got $2 more for each. That's [k2b] $90,000 more. [k3] Together, it's [k3b] $10,000 less. So this manager is right. [l] But look at what was hiding here. [l1] The budget was a million dollars, [l4] and the actual sales were [l4b] $990,000. That's very close. [l2] But behind it, there's a drop of $100,000, [l3] and a gain of $90,000. [l0] Two big things happened, and one almost covered the other. So open up the small variances, too.

## Were the costs under control? (ads)

```screen
# "We __@m0 controlled our costs__"
[left 38]
image megaphone 1:1 w=460
[right]
list plain
- @m1 They cut advertising by __@m1b $30,000__
- @m2 That's favorable. Is it __@m2b=yellow good__?
- @m3 Less advertising could also mean // __@m3b* fewer customers__
- @m4 Ask about it: the numbers // __@m4b can't prove it__
--- @n
# The cut covered part of __@n0=yellow $55,000__
stack max=55 Over the budget: $55,000
- @n1 dark 35 $35,000 ;; Delivery
- @n2 gray 20 $20,000 ;; Wages, and other costs
stack max=55 What the total shows: $25,000
- @n3 green 30 $30,000 ;; Covered by the advertising cut
- @n4 dark 25 $25,000 ;; __@n4b=yellow What you see__
```

The third manager says [m0] costs were under control, [m1] because advertising was [m1b] $30,000 under the budget. [m2] That's a favorable variance. But is it [m2b] good? They just spent less. [m3] And with less advertising, you may get [m3b] fewer customers. [m4] The numbers [m4b] can't prove that this is why they sold fewer bags, but it's a fair question to ask. [n] Now look at the other costs. [n1] Delivery was $35,000 over the budget, [n2] and wages and other costs were $20,000 over. That's [n0] $55,000. [n3] The cut in advertising covered $30,000 of it, [n4] so the total only shows [n4b] $25,000. Those costs weren't under control at all. This manager is wrong, too.

## What about delivery? (delivery)

```screen
# "__@o0 Delivery__ cost too much"
[left 40]
image delivery-truck 4:3 w=520
[right]
list plain
- @o1 45,000 bags, at $2, // should have cost __@o1b $90,000__
- @o2 They really cost __@o2b=yellow $135,000__
- @o3 So it was __@o3b* $45,000 too much__, // and not only $35,000
--- @p
# Delivery cost __@p0=yellow 50% more__ for each bag
columns h=380 $ lines=1
- @p1 Budget, // $100,000 ÷ 50,000 | ((@p1b=black $2.00))
- @p2 green Actual, // $135,000 ÷ 45,000 | ((@p2b $3.00))
--- @pp
# A good reason __@pp0 fits the numbers__
table What they said | Was it right?
- @pp1 "We bought cheaper beans." | __@pp1b=yellow* No__, $1 more for each bag
- @pp2 "We raised the price." | __@pp2b* Yes__, it added $90,000
- @pp3 "We controlled our costs." | __@pp3b=yellow* No__, the cut covered $30,000
- @pp4 "Delivery cost too much." | __@pp4b* Yes__, $1 more for each bag
```

The last manager says that [o0] delivery cost too much. Use the same check. [o1] To deliver 45,000 bags at $2 each should have cost [o1b] $90,000. [o2] It cost [o2b] $135,000. [o3] So delivery was really [o3b] $45,000 too high, and not only the $35,000 in the table. [p] And for one bag, [p1] the plan was [p1b] $2. [p2] It came to [p2b] $3. That's [p0] 50% more. So this manager is right, and it's the first thing that I'd ask about. [pp] So now you know who was right. A good reason [pp0] fits the numbers. [pp1] Were the beans cheaper? [pp1b] No. They cost a dollar more for each bag. [pp2] Did the higher price help? [pp2b] Yes. It added $90,000. [pp3] Were the costs under control? [pp3b] No. The cut in advertising only covered some of it. [pp4] And did delivery cost too much? [pp4b] Yes.

## All of the reasons together (reasons)

```screen
# A bag that isn't sold __@x0 costs the company $6__
[left 38]
image packages 1:1 w=460
[right]
big @x1 In the budget, one bag
eq @x2 $20 | @x3 - $12 | @x4 - $2 | = ((@x5 $6))
list plain
- @x6 5,000 fewer bags × $6 // = __@x6b=yellow* $30,000 less income__
--- @q
# Sort the same $20,000 __@q0 by reason__
bridge h=430 $ min=0 max=170000
- @q1 (start) Budget | 100000
- @q2 Fewer // bags | -30000
- @q3 Higher // price | +90000
- @q4 Beans | -45000
- @q5 Delivery | -45000
- @q6 Ads | +30000
- @q7 Wages, // other | -20000
- @q8 (total) Actual | ((@q8b=black 80000))
--- @r
# Two costs ate up __@r0 the higher price__
stack max=90 The higher price brought in $90,000
- @r1 green 90 $90,000 ;; More for each bag
stack max=90 What ate it up: $90,000
- @r2 dark 45 $45,000 ;; The beans
- @r3 gray 45 $45,000 ;; The delivery
```

Before you add it all up, what did the lost bags cost? [x1] In the budget, [x2] one bag brings in $20. [x3] The beans take $12, [x4] and the delivery takes $2, [x5] so $6 is left. [x0] That's what the company loses when a bag isn't sold. [x6] For 5,000 bags, it's [x6b] $30,000. [q] Now sort the whole $20,000 [q0] by reason. [q1] Start with the $100,000 that was planned. [q2] Fewer bags take away $30,000. [q3] The higher price adds $90,000. [q4] The beans take away $45,000, [q5] and so does the delivery. [q6] The advertising cut adds $30,000, [q7] and wages and other costs take away $20,000. [q8] That's [q8b] $80,000. [r] So here's the story. [r1] The company got $90,000 more from [r0] its higher price. [r2] Then the beans took half of that, [r3] and the delivery took the other half. You can't see that in the first table.

## When not to trust a variance (care)

```screen
# A variance is only as good as __@s0 the budget__
[left 42]
image telescope 4:3 w=540
[right]
list plain
- @s1 An __@s1b easy__ budget makes // everybody look good
- @s2 A budget that is __@s2b=yellow too hard__ // makes everybody look bad
- @s3 One year __@s3b* isn't a trend__, // so look at a few years
--- @t
# Then go and __@t0 ask__
[left 38]
image dashboard-inspector 1:1 w=480
[right]
list plain
- @t1 Why do the beans cost __@t1b $13 a bag__?
- @t2 Why does delivery cost __@t2b $3 a bag__?
- @t3 Did customers leave because of // the price, __@t3b or the missing ads__?
- @t4 Ask the suppliers, the drivers, // and __@t4b* the customers__
```

One more thing. A variance is only as good as [s0] the budget behind it. [s1] If the budget was too [s1b] easy, everybody looks good. [s2] If it was [s2b] too hard, everybody looks bad, whatever they did. [s3] And one year [s3b] isn't a trend, so look at a few years together. [t] Then take your numbers, and go and [t0] ask. [t1] Why do the beans cost [t1b] $13 a bag? [t2] Why does delivery cost [t2b] $3? [t3] And did customers leave because of the price, [t3b] or because they didn't see any ads? The numbers told you what to ask. [t4] The answers come from the suppliers, the drivers, and [t4b] the customers.

## Find the reason (recap)

```screen
# From the gap __@rt to the reason__
recap
- @r1a :scale: Favorable | @r1c __@r1d* More income__ than planned
- @r2a :package: Fewer units | @r2c Compare costs for __@r2d* the same number__
- @r3a :split: Sales | @r3c Split __@r3d* the price from the number__
- @r4a :list: Totals | @r4c Open them, __@r4d* line by line__
- @r5a :megaphone: A cost that was cut | @r5c Favorable, but __@r5d* not always good__
- @r6a :search: A variance | @r6c Says where to look, __@r6d* not why__
```

Here's how you get from the gap [rt] to the reason. [r1a] Favorable means [r1c] [r1d] more income than planned. [r2a] When the company sells fewer units, [r2c] compare the costs for [r2d] the same number. [r3a] For sales, [r3c] split [r3d] the price from the number sold. [r4a] Open up the totals, [r4c] and look at them [r4d] line by line. [r5a] A cost that was cut is favorable, [r5c] but it's [r5d] not always good. [r6a] And a variance [r6c] says where to look, [r6d] not why.

## The end of FAR (outro)

[links] And that's the end of FAR. You've learned how a company writes things down, and how it turns them into statements. And now you can also read those statements, and ask the right questions. If a topic still feels hard, go back to its video, and take it slowly. [date] Thank you for studying with CPA Bear, and good luck on FAR.
