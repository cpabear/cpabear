---
number: 3.5
title: Sales variances: price, // volume, mix, and market share
subtitle: Sold more, made less
bear: pie
voice: Tegan
spoken: shine
---

## A record month (hook)

```screen
# Why did it __@ti1 miss its sales plan__?
cards h=230
- @a ![price-list] The price ;; Charged // __@a2 too little__?
- @b ![conveyor] The number ;; Sold // __@b2 too few__?
- @c ![sales-mix-bundle] The mix ;; Sold // __@c2 the wrong ones__?
- @d ![market-pie-growing] The market ;; Or did // __@d2* everybody__?
--- @po
# Polar Inc. sold __@ti2 20% more__, and made less
[left 42]
image ski-shop 1:1 w=500
[right]
table January | Plan | Actual
- @u Units sold | __@u1 1,000__ | __@u2 1,200__
- @m Margin | __@m1 $40,000__ | __@m2 $37,200__
- (total) @s Short by | | ((@s2=black $2,800))
--- @pt
# The sales team is __@ti3=yellow throwing a party__
[left 42]
image party 1:1 w=480
[right]
big @q How do you sell more, // and __@q2 make less__?
```

When a company misses its sales plan, you want to know [ti1] why. [a] Did it charge [a2] too little? [b] Did it sell [b2] too few? [c] Did it sell [c2] the wrong ones? [d] Or did [d2] the whole market change? Each of those has a variance. [po] Take Polar Inc., which sells snowshoes and skis. [u] In January, it planned to sell [u1] 1,000 units, and it sold [u2] 1,200. That's [ti2] 20% more. [m] But it planned to make [m1] $40,000, after its variable costs, and it made [m2] $37,200. [s] So it's [s2] $2,800 short. [pt] The sales team doesn't know that yet. It's [ti3] throwing a party. [q] So how do you sell more, and [q2] make less? [title] In this video, we'll take that $2,800 apart. [plan price] We'll start with the price and the volume, [mix qty] and split the volume in two. [market] Then we'll see what the market did, [tree] put it all together, [sale] ask if a price cut was worth it, [feb] and do one more month. [pick] Last, we'll match each variance to the problem that it explains.

## What was planned, and what sold (plan)

```screen
# The plan: 1,000 units, __@ti1 and $40,000__
[left 38]
image skis 1:1 w=460
[right]
table The plan | Units | Price | Margin on each
- @s Snowshoes | __@s1 600__ | __@s2 $80__ | __@s3 $30__
- @k Skis | __@k1 400__ | __@k2 $200__ | __@k3 $55__
--- @so
# More snowshoes, and __@ti2=yellow fewer skis__
table Units | Plan | Sold | Change
- @x Snowshoes | 600 | __@x1 960__ | __@x2 360 more__
- @y Skis | 400 | __@y1 240__ | __@y2=yellow 160 fewer__
- (total) @z Total | 1,000 | __@z1 1,200__ | 200 more
text @p Snowshoes were on sale: __@p2* $75, not $80__
```

Here's the plan. [s] Polar wanted to sell [s1] 600 pairs of snowshoes, at [s2] $80. Each pair leaves [s3] $30 after its variable costs. That's its contribution margin. [k] And it wanted to sell [k1] 400 pairs of skis, at [k2] $200, with a margin of [k3] $55. All together, that's 1,000 units, [ti1] and $40,000. [so] Now here's what sold. [x] [x1] 960 snowshoes. That's [x2] 360 more. [y] But only [y1] 240 skis, [ti2] and that's [y2] 160 fewer. [z] In all, [z1] 1,200. [p] Polar also had a sale on snowshoes, so they went for [p2] $75. Everything else was on budget.

## Price, and then volume (price)

```screen
# For the price, use __@ti1* the units that sold__
[left 42]
image price-list 1:1 w=440
[right]
eq @a 960 snowshoes sold | @a1 × __@a2 $5 less__
eq @a3 **= __@a4 $4,800 U__**
text @no __@no1=yellow Not the 600__ in the plan: every pair went for less
--- @vo
# For the volume, use __@ti2* the planned margin__
table Volume variance | Units | Planned margin | Variance
- @b Snowshoes | 360 more | __@b1 $30__ | __@b2 $10,800 F__
- @c Skis | 160 fewer | __@c1 $55__ | __@c2 8,800 U__
- (total) @d Together | | | ((@d2 $2,000 F))
text @wy It really made __@wy1=yellow $25__, but that __@wy2=yellow counts the sale twice__
--- @rv
# In revenue, the same units are __@ti3=yellow unfavorable__
table Volume variance | Units | Planned price | Variance
- @e Snowshoes | 360 more | __@e1 $80__ | __@e2 $28,800 F__
- @f Skis | 160 fewer | __@f1 $200__ | __@f2 32,000 U__
- (total) @g Together | | | ((@g2=black $3,200 U))
text @h So read if it asks for __@h1* margin, or revenue__
```

Take the price first. Every pair of snowshoes that went out the door brought in $5 less. [a] And 960 went out the door, [a1] so 960 times [a2] $5 [a3] is [a4] $4,800, unfavorable. Use [ti1] the units that sold, [no] and [no1] not the 600 in the plan. [vo] Now the volume. [b] 360 more snowshoes, at the planned margin of [b1] $30, is [b2] $10,800, favorable. [c] 160 fewer skis, at [c1] $55, is [c2] $8,800, unfavorable. [d] Together, that's [d2] $2,000, favorable. But why [ti2] the planned margin? [wy] Polar didn't make $30 on the snowshoes that it sold. It made [wy1] $25, because of the sale. But the price variance already has the sale in it. So with $25, [wy2] you'd count it twice. [rv] Now and then, a question wants the volume variance in revenue. Then you use the planned price. [e] 360 times [e1] $80 is [e2] $28,800, favorable. [f] 160 times [f1] $200 is [f2] $32,000, unfavorable. [g] So now it's [g2] $3,200, [ti3] unfavorable. The units are the same, and the answer flips. [h] So read [h1] which one it asks for.

## The mix moved (mix)

```screen
# 240 buyers took __@ti1* snowshoes, not skis__
text @vh 200 more units added only __@vh2=yellow $2,000__, or $10 each
stack @m1 max=1200 1,200 units, at the planned mix
- gray 720 720 ;; Snowshoes, 60%
- @m1b green 480 __@m1c 480__ ;; Skis, 40%
stack @m2 max=1200 1,200 units, as they sold
- gray 960 960 ;; Snowshoes, 80%
- @m2b green 240 __@m2c 240__ ;; Skis, 20%
--- @ls
# Each one that moved __@ti2 costs $25__
[left 68]
table Sales mix | Units | Margin | Variance
- @n1 Snowshoes | 240 more | __@n1a $30__ | __@n1b $7,200 F__
- @n2 Skis | 240 fewer | __@n2a $55__ | __@n2b 13,200 U__
- (total) @n3 Mix | | | ((@n3b $6,000 U))
[right]
image skis 1:1 w=380
--- @fv
# A favorable mix means __@ti3* more margin__
buckets h=220
- @v1 ![price-list] It is not about price ;; More __@v1b=yellow expensive__ things
- @v2 ![coins] It is about margin ;; More of the things // that __@v2b* earn more__
```

[vh] So Polar sold 200 more units, and the volume variance is only [vh2] $2,000. That's just $10 for each one. To see why, look at what people bought. [m1] The plan was 60% snowshoes and 40% skis. If 1,200 units had sold in that mix, [m1b] [m1c] 480 of them would be skis. [m2] But [m2b] only [m2c] 240 were. So [ti1] 240 sales moved from skis to snowshoes. [ls] What does that cost? [n1] 240 more snowshoes, at [n1a] $30, is [n1b] $7,200, favorable. [n2] 240 fewer skis, at [n2a] $55, is [n2b] $13,200, unfavorable. [n3] Together, [n3b] $6,000, unfavorable. Or do it in one step: each one that moved [ti2] lost Polar $25. It's called the sales mix variance. [fv] And be careful with what a favorable one means. [v1] It doesn't mean that you sold [v1b] more expensive things. [v2] It means that you sold more of the things that [v2b] [ti3] earn more.

## The total grew (qty)

```screen
# For the total, use __@ti1* the average margin__
[left 42]
image conveyor 1:1 w=440
[right]
big @q0 __@q1 200 more units__ than planned
eq @a $40,000 ÷ 1,000 units | @b **= __@b1 $40 a unit__**
eq @c __@c1 200 units__ × $40 | @d **= __@d1 $8,000 F__**
--- @tg
# The volume variance __@ti2 has two halves__
bridge h=440 $
- @e (start) Nothing // changed | 0
- @f green Quantity | __@f1 +8,000__
- @e2 gray Mix | __@e1 -6,000__
- @g (total) Volume | __@g1 2,000__
```

Now the other half. Forget which ones they were. [q0] Polar sold [q1] 200 more units than it planned. What's one more unit worth? [a] The plan was $40,000 on 1,000 units, [b] so it's [b1] $40, [ti1] on average. [c] [c1] 200 of those [d] is [d1] $8,000, favorable. That's the sales quantity variance. [tg] So we've split the volume [ti2] in two. [e] [f] Selling more units added [f1] $8,000. [e2] Selling the wrong ones took back [e1] $6,000. [g] And there's our [g1] $2,000.

## Was it Polar, or was it the snow? (market)

```screen
# It snowed, and __@ti1 the whole market grew__
[left 42]
image market-pie-growing 1:1 w=500
[right]
table January | Plan | Actual
- @a The whole market | __@a1 10,000__ | __@a2 15,000__
- @b Polar Inc. | __@b1 1,000__ | __@b2 1,200__
- (total) @c Market share | __@c1 10%__ | __@c2=yellow 8%__
--- @br
# With its old 10%, it would have sold __@ti2* 1,500__
bridge h=470
- @d (start) Plan | __@d1 1,000__
- @e green Bigger // market | __@e1 +500__
- @f gray Lost // share | __@f1 -300__
- @g (total) Sold | __@g1 1,200__
--- @vr
# The snow helped, and __@ti3=yellow Polar Inc. fell behind__
table Units × the $40 average margin | Units | Variance
- @z Market size | __@z1 500 more__ | __@z2 $20,000 F__
- @h Market share | __@h1 300 fewer__ | __@h2 12,000 U__
- (total) @i Sales quantity | 200 more | ((@i2 $8,000 F))
```

So is the sales team right to celebrate? That depends on what everybody else did. [a] Polar thought that the whole market would buy [a1] 10,000 units, [b] [c] and that it would get [b1] [c1] 10% of them. Then it snowed, and [ti1] the market bought [a2] 15,000. [b2] Polar's 1,200 are [c2] only 8% of that. [br] So take it in two steps. [d] The plan was [d1] 1,000 units. [e] In the bigger market, 10% would've been [ti2] 1,500. That's [e1] 500 more. [f] But Polar lost some of its share, so it's [f1] 300 short of that, [g] at [g1] 1,200. [vr] Each unit is worth $40. [z] So [z1] the 500 is [z2] $20,000, favorable. It's called the market size variance. Polar didn't do that. The snow did. [h] [h1] The 300 is [h2] $12,000, unfavorable. That's the market share variance. [i] Together, they're [i2] the $8,000. So in a record month, Polar [ti3] lost ground to its competitors. So much for the party.

## The whole tree (tree)

```screen
# One miss, __@ti1 in four pieces__
tree
- @a Missed the plan ;; __@a1 $2,800 U__
  - @p __@p1 Price__ ;; __@p2 $4,800 U__
  - @v __@v1 Volume__ ;; __@v2 $2,000 F__
    - @m __@m1 Mix__ ;; __@m2 $6,000 U__
    - @q __@q1 Quantity__ ;; __@q2 $8,000 F__
      - @z Market size ;; __@z1 $20,000 F__
      - @h Market share ;; __@h1 $12,000 U__
text @ev Each branch __@ev1* adds up__ to the one above it
--- @who
# What can Polar Inc. __@ti2 do something about__?
buckets h=200
- @w1 ![snow-globe] The snow ;; __@w1b=yellow Nothing__
- @w2 ![ski-shop] The rest ;; The price, the mix, // and __@w2b* its market share__
```

Here's the whole thing, from the top. [a] Polar missed its plan by [a1] $2,800. [p] [p1] The sale on snowshoes cost [p2] $4,800. [v] [v1] The volume gave back [v2] $2,000. [m] [m1] Inside that, the mix took [m2] $6,000, [q] [q1] and the quantity added [q2] $8,000. [z] And inside that, the market added [z1] $20,000, [h] and the lost share took [h1] $12,000. So it's one miss, [ti1] in four pieces. [ev] Every branch [ev1] adds up to the one above it, so if you're missing one, you can work it out. [who] Then ask which ones a manager [ti2] can do something about. [w1] Nobody [w1b] can change the snow. [w2] But Polar sets its prices, it decides what to put in the window, and it can [w2b] fight for its share.

## Was the sale worth it? (sale)

```screen
# The snowshoes brought in __@ti1 50% more__
[left 42]
image price-list 1:1 w=440
[right]
table Snowshoes | Revenue
- @a Plan: 600 × $80 | __@a1 $48,000__
- @b Actual: 960 × $75 | __@b1 $72,000__
text @c But revenue isn't __@c1=yellow what Polar Inc. keeps__
--- @j
# Set the price __@ti2* against the volume__
table The sale on snowshoes | How | Margin
- @d $5 less on every pair | 960 × $5 | __@d1 $4,800 U__
- @e More pairs sold | 360 × $30 | __@e1 10,800 F__
- (total) @f On their own | | __@f1 $6,000 F__
- @g Fewer skis | 160 × $55 | __@g1=yellow 8,800 U__
- (total) @h All together | | ((@h1=black $2,800 U))
```

So was the sale on snowshoes a good idea? The sales team says yes. [a] They planned on [a1] $48,000 from snowshoes, [b] and they got [b1] $72,000. That's [ti1] 50% more. [c] But revenue isn't [c1] what you keep. [j] To judge a price cut, [ti2] set the price variance against the volume. [d] It cost [d1] $4,800 to take $5 off every pair, even the ones that would've sold anyway. [e] And 360 more pairs brought in [e1] $10,800. [f] On their own, the snowshoes are [f1] $6,000 ahead. But what if those buyers came in for skis, and the sale changed their minds? [g] Then you have to count the [g1] $8,800 from the skis that didn't sell. [h] And now you're back to [h1] $2,800, unfavorable.

## One more month (feb)

```screen
# In February, it sells __@ti1 40 more__ than it planned
[left 38]
image ski-shop 1:1 w=460
[right]
table February | Plan | Actual
- @t1 The whole market | __@t1a 5,000__ | __@t1b 6,000__
- @t2 Market share | __@t2a 10%__ | __@t2b 9%__
- @t3 Units sold | __@t3a 500__ | __@t3b 540__
--- @go
# 10% of __@ge 6,000__ would be __@ti2* 600__
table February, at $40 a unit | Units | Variance
- @g1 Market size: 600, not 500 | __@g1a 100 more__ | __@g1b $4,000 F__
- @g2 Market share: 540, not 600 | __@g2a 60 fewer__ | __@g2b 2,400 U__
- (total) @g3 Sales quantity | 40 more | ((@g3b $1,600 F))
text @g4 Ahead of the plan, and __@g5=yellow behind its competitors__
```

Let's do one more month. [t1] In February, the market should've bought [t1a] 5,000 units, and it bought [t1b] 6,000. [t2] Polar planned on [t2a] 10% of it, and it got [t2b] 9%. [t3] So it planned on [t3a] 500, and it sold [t3b] 540, [ti1] 40 more. The average margin is still $40. Was it a good month? [go] Start with its old share of the real market. 10% of [ge] 6,000 is [ti2] 600. [g1] That's [g1a] 100 more than the plan, or [g1b] $4,000, favorable. That's the market. [g2] Polar sold 540, so it's [g2a] 60 short, or [g2b] $2,400, unfavorable. That's its share. [g3] Together, they're [g3b] $1,600. So [g4] it's ahead of the plan, and it's [g5] falling behind its competitors, again.

## Which variance answers it? (pick)

```screen
# For costs, ask __@ti1 what changed__
table What happened | Look at
- @a A supplier raised its price | __@a1 Materials price__
- @b The work took too long | __@b1 Labor efficiency__
- @c One ingredient replaced another | __@c1 Mix and yield__
- @d The plant was half empty | __@d1 Production volume__
--- @sl
# For sales, ask __@ti2 what hid the problem__
table What happened | Look at
- @e Enough units, at the right prices, and less profit | __@e1* Sales mix__
- @f More units, and competitors sold even more | __@f1* Market share__
- @g A price cut | __@g1* Price and volume, together__
```

The exam may give you a story about a business, and ask which variance explains it. So before you calculate, [ti1] find what changed. [a] Say that a supplier raised its price. That's [a1] the materials price variance. [b] The work took longer than it should? [b1] That's labor efficiency. [c] Somebody swapped one ingredient for another? [c1] Mix and yield. [d] The plant was half empty? [d1] That's production volume, and nobody overspent. [sl] Sales can be harder, because one good number [ti2] can hide a bad one. [e] A team sells as many units as it planned, at the planned prices, and profit still falls. [e1] That's the sales mix. [f] A company sells more, but its competitors sold a lot more. [f1] That's market share. [g] And a price cut always needs two of them, [g1] the price and the volume.

## The way to work it (recap)

```screen
# __@ti1 Which units__, and __@ti2 which dollars__?
recap
- @r1 :tag: Price | @r1b Units sold × __@r1c* the change in price__
- @r2 :package: Volume | @r2b Change in units × __@r2c* planned margin__
- @r3 :shuffle: Mix | @r3b Units that moved × __@r3c* planned margin__
- @r4 :plus: Quantity | @r4b Change in the total × __@r4c* average margin__
- @r5 :chart-pie: Market | @r5b __@r5c Size and share__ split the quantity
```

So for each one, ask two things. [ti1] Which units, and [ti2] which dollars? [r1] Price goes by [r1b] the units that sold, and [r1c] the change in price. [r2] Volume is [r2b] the change in units, at [r2c] the planned margin. [r3] Mix compares [r3b] what sold with the same total, in the planned mix, [r3c] at the planned margins. [r4] Quantity is [r4b] the change in the total, at [r4c] the average margin. [r5] And [r5b] market [r5c] size and share split that one again.

## Where to go next (outro)

[links] So the next time a sales team throws a party, ask how big the market got. [next] That's the end of variances. In the next video, we go back to where the plan comes from. We'll start with a sales forecast, and end with a purchase order.
