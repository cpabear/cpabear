---
number: 4.2
title: Demand, elasticity, and the // business cycle for auditors
subtitle: What prices, incomes, and recessions do to a client's numbers
bear: balloons
voice: Boyd
spoken: shine
links: Understanding the Entity and Its Environment: the chapter, practice questions, and simulations
---

## Why an auditor looks at the economy (hook)

```screen
# An auditor also looks __@ti1 outside the client__
[left 38]
image newspaper 1:1 w=480
[right]
big The economy around it
list plain
- @c0 It changes what people __@c0b buy__, // and __@c0c what they pay__
- @c00 So it changes the __@c01* client's numbers__
--- @three
# When these move, the numbers __@ti2 should move, too__
cards h=220
- @c1 ![price-list] __@c1b Prices__
- @c2 ![wallet] __@c2b People's incomes__
- @c3 ![bank] __@c3b Interest rates__
text @ask And if they do not, the auditor __@ask2* asks why__
--- @win
# One recession cut these sales by __@ti3 76%__
logo winnebago
[left 34]
image motor-home 1:1 w=440
[right]
columns h=430 max=1000 lines=1
- (legend) green Sales in millions of dollars
- @n1 2007 | ((@n1b=black 870))
- @n2 2008 | 604
- @n3 2009 | ((@n3b 212))
small Rounded, from Winnebago Industries' 10-K for fiscal 2009
--- @dol
# And this company's stores __@ti4 sold more__
logo dollar-tree
[left 38]
image price-basket 1:1 w=460
[right]
text @up Sales at existing stores: up __@up2 7.2%__
text @quo "...__@q1=line increases in the demand for__ // __@q2=line basic, consumable products__..."
small @quo Dollar Tree, 2009 annual report
text @same One economy, and __@same2* two very different audits__
```

Most of an audit is about what happens inside a company. But the auditor also looks [ti1] outside, at the economy. [c0] It changes what people [c0b] buy, and [c0c] what they're willing to pay, [c00] so it changes [c01] the client's numbers. [three] When [c1] [c1b] prices move, [c2] or [c2b] incomes, [c3] or [c3b] interest rates, the numbers [ti2] should move, too. [ask] And if they don't, the auditor [ask2] asks why. [win] Here's one recession, seen from two companies. Winnebago makes motor homes. [n1] In fiscal 2007, its sales were [n1b] $870 million. [n2] Two years later, [n3] they were [n3b] $212 million, about [ti3] 76% less. [dol] In 2009, Dollar Tree [ti4] sold more. [up] Its existing stores were up [up2] 7.2%, [quo] and it wrote about, quote, [q1] "increases in the demand for [q2] basic, consumable products." [same] It's one economy, and [same2] two very different audits. [title] In this video, we'll see [demand] what a price does to demand, [elastic] how to measure it, [forecast] how to check a client's forecast with it, and [helps] when a higher price helps. Then we'll look at [shift] what a fall in demand does, [income] what incomes do, and [cycle] what a recession does. And we'll finish with [signs] the numbers that move first, and [rates] with inflation and interest rates.

## A higher price, fewer tents (demand)

```screen
# Meet __@ti1 a tent maker__
[left 38]
image tagged-tents 1:1 w=480
[right]
big Bear Co.
table Last year |
- @t1 Tents sold | ((@t1b 10,000))
- @t2 Price of a tent | ((@t2b $200))
- (total) @t3 Sales | ((@t3b $2,000,000))
--- @curve
# The __@ti2* demand curve__ slopes down
chart h=620 x=4..13.4 y=160..260:20 $ xt="6 6 thousand, 8 8 thousand, 10 10 thousand tents"
- @line line dark 5,250 13,170 dur=2.4 ;; Demand
- @a1 (ring@a1b) dot dark 10,200 at=10.25,210 ;; 10,000 tents
- @a2 (ring@a2b) dot green 8,220 at=8.25,230 ;; 8,000 tents
- @mv! (hl@mv2) arrow 7,186 8.9,209 ;; A new price moves // us along the line
```

Bear Co. makes [ti1] tents, and we're its auditors. Last year, [t1] it sold [t1b] 10,000 tents, [t2] at [t2b] $200 each. [t3] That's [t3b] $2,000,000 in sales. [curve] This is its [ti2] demand curve. [line] It shows how many tents people will buy at each price, and it slopes down, because a higher price means fewer buyers. [a1] At $200, they buy [a1b] 10,000. [a2] At $220, they buy only [a2b] 8,000. [mv] So a new price moves Bear [mv2] along this line. The line itself hasn't moved.

## Price elasticity of demand (elastic)

```screen
# How strongly do __@ti1 buyers react__?
[left 34]
image price-list 1:1 w=420
[right]
big @e0 __@e0b* Price elasticity of demand__
eq @e1 __@e1b Change in quantity__ | @e2 ÷ __@e2b change in price__
eq @e3 __@e3b 20% fewer tents__ | @e4 ÷ __@e4b 10% higher price__ | @e5 = [g:**2**]
small @e6 Both changes are in percent, without a minus sign
--- @two
# Is it __@ti2 above or below 1__?
buckets h=280
- @p1 ![pulls-rubber] __@p1b* Elastic__: above 1
  - @p1c Buyers __@p1d react a lot__
- @p2 ![pulls-rope] __@p2b* Inelastic__: below 1
  - @p2c Buyers __@p2d react a little__
--- @gas
# Two prices __@ti3 that you know__
buckets h=230
- @g1 ![fuel-stop] Gasoline
  - @g2 A price 28% lower, in 2014: // __@g2b little more driving__
  - @g3 Elasticity: __@g3b* 0.02 to 0.04__
- @g4 ![plane] Vacation flights
  - @g5 A price 10% higher: // __@g5b over 10% less travel__
  - @g6 Elasticity: __@g6b* above 1__
small U.S. Energy Information Administration, Today in Energy, December 15, 2014
```

How strongly do [ti1] buyers react to a price? That's [e0] [e0b] price elasticity of demand. [e1] Take the change in [e1b] quantity, in percent, [e2] and divide it by the change in [e2b] price. [e3] Bear sells [e3b] 20% fewer tents, [e4] when the price is [e4b] 10% higher. [e5] So its elasticity is 2. [e6] One goes up and the other goes down, but we leave out the minus sign. [two] What matters is whether it's [ti2] above or below 1. [p1] Above 1, demand is [p1b] elastic. [p1c] Buyers [p1d] react a lot, like a rubber band that stretches when you pull it. [p2] Below 1, it's [p2b] inelastic. [p2c] Buyers [p2d] react only a little, like a rope that won't stretch. [gas] Take two prices [ti3] that you know. [g1] In 2014, gasoline [g2] got 28% cheaper in under six months, and the government's energy experts expected [g2b] very little extra driving. [g3] They put its elasticity at [g3b] 0.02 to 0.04. [g4] Vacation flights are the opposite. [g5] If the price is 10% higher, travel falls by [g5b] more than 10%, [g6] so that's [g6b] above 1.

## Checking a forecast (forecast)

```screen
# Do you see __@ti1=yellow the problem__?
[left 60]
doc Sales forecast, next year ;; Prepared by the management of Bear Co.
- @f1 Price of a tent | __@f1b $220__
- @f2 Tents sold | __@f2b 10,000__
- @f3 Sales | __@f3b $2,200,000__
[right]
note @f4 The price is 10% higher ;; __@f5=yellow* And it loses no buyers__
--- @exp
# What __@ti2 we expect__ instead
columns h=500 $ lines=1
- @x1 gray Last year // 10,000 at $200 | 2000000
- @x2 gray Their forecast // 10,000 at $220 | ((@x2b=black 2200000))
- @x3 green Our expectation // 8,000 at $220 | ((@x3b 1760000))
text @x4 We expect sales to fall by __@x4b* 12%__, not to rise by 10%
--- @ask
# So the auditor __@ti6 challenges it__
[left 38]
image review-talk 1:1 w=500
[right]
list plain
- @a1 Why would __@a1b* no buyer leave__?
- @a2 Where else is this forecast used?
list
- @a3 To show that Bear Co. __@a3b can stay in business__?
- @a4 To show that its factory __@a4b is not impaired__?
--- @left
# And __@ti3 2,000 tents__ stay in the warehouse
[left 38]
image too-many-tents 1:1 w=500
[right]
list plain
- @l1 It makes 10,000, and __@l1b sells 8,000__
- @l2 So the auditor looks at // __@l2b* inventory__, too
text @l3 Would each tent sell for // __@l3b* more than it cost__?
```

Now the audit. Bear's management gives us a forecast for next year. [f1] The price goes up to [f1b] $220, [f2] it still sells [f2b] 10,000 tents, [f3] and sales are [f3b] $2,200,000. Do you see [ti1] the problem? [f4] The price is 10% higher, and the forecast [f5] doesn't lose a single buyer. [exp] So we work out [ti2] our own number. [x1] Last year, it was $2,000,000. [x2] The forecast says [x2b] $2,200,000. [x3] With an elasticity of 2, we expect 8,000 tents at $220, or [x3b] $1,760,000. [x4] That's [x4b] 12% less than last year. [ask] So [ti6] we challenge the forecast. [a1] We ask management why [a1b] no buyer would leave. [a2] And we ask where else it uses this forecast. [a3] If it also shows that Bear [a3b] can stay in business, [a4] or that its factory [a4b] isn't impaired, we doubt those, too. [left] And [ti3] think about the tents. [l1] If Bear makes 10,000 and [l1b] sells 8,000, 2,000 are left. [l2] So we look at [l2b] inventory, too. [l3] Would each of those tents sell for [l3b] more than it cost?

## When a higher price helps (helps)

```screen
# Now a product that is __@ti4 inelastic__
table The price goes up 10% | Tents | Repair kits
- @k1 Elasticity | 2 | __@k1b 0.5__
- @k2 Units sold | -20% | __@k2b -5%__
- @k3 Sales | __@k3a=yellow* -12%__ | __@k3b* +4.5%__
text @k4 Elastic: a higher price means __@k4b lower sales__. // Inelastic: it means __@k4c higher sales__.
--- @mr
# Where is __@ti5 profit the greatest__?
chart h=480 x=0..14 y=0..300:100 $ xt="5 5 thousand, 10 10 thousand tents"
- @m1 (hl@m1b) line dark 0,300 14,20 dur=1.8 at=3.4,275 ;; Marginal revenue: what one more tent brings in
- @m2 (hl@m2b) line gray 0,100 14,100 dur=1.2 at=0.4,45 ;; Marginal cost: what one more tent costs
- @m3! ring 10,100
- @m4! arrow 11.2,190 10,100 over=1 ;; The best number to make
text @m5 Past 10,000 tents, each one __@m5b=yellow* loses money__
```

Does a higher price always cut sales? No. Bear also sells repair kits, and they're [ti4] inelastic. [k1] Their elasticity is [k1b] 0.5. [k2] Raise the price by 10%, and Bear sells only [k2b] 5% fewer. [k3] So tent sales [k3a] fall, and kit sales [k3b] go up by 4.5%. [k4] When demand is elastic, a higher price means [k4b] lower sales. When it's inelastic, it means [k4c] higher sales. [mr] The exam can also ask where [ti5] profit is the greatest. [m1] [m1b] Marginal revenue is what one more tent brings in. [m2] [m2b] Marginal cost is what it costs to make. [m3] Profit is greatest [m4] where the two are equal, and here, that's 10,000 tents. [m5] After that, each tent costs more than it brings in, so Bear [m5b] loses money on it.

## When demand falls (shift)

```screen
# What if __@ti1 fewer people go camping__?
chart h=640 x=5..14 y=160..240:20 $ xt="7 7 thousand, 10 10 thousand tents"
- @s1 (hl@s1b) line gray 7,170 13,230 dur=1.4 ;; Supply
- @s2 line dark 6,240 13,170 dur=1.6 ;; Demand
- @s3 (hl@s3b) dot dark 10,200 at=10.5,200 ;; $200, 10,000 tents
- @s4 (hl@s4b) line green 5,230 12,160 dur=2 ;; Lower demand
- @s5 (hl@s5b) dot green 9,190 at=5.4,190 ;; $190, 9,000 tents
--- @both
# __@ti2 Both the price and the quantity__ fall
buckets h=230
- @b1 ![tagged-tents] __@b1b* Inventory__
  - @b1c The price of a tent may be // __@b1d less than its cost__
  - @b1e Write it down to its // __@b1f* net realizable value__
- @b2 ![factory] __@b2b* The factory__
  - @b2c Fewer tents, so machines // __@b2d stand still__
  - @b2e Is it __@b2f* impaired__?
--- @oil
# If the client __@ti3 sells oil__
[left 38]
image oil-pump 1:1 w=480
[right]
list plain
- @o1 The price of oil __@o1b=yellow falls sharply__
- @o2 Its wells are worth what // __@o2b the oil will bring in__
text @o3 The auditor looks first at // __@o3b* impairment of the wells__
```

So far, only Bear's price changed. But [ti1] what if fewer people go camping? We need one more line. [s1] [s1b] Supply is how many tents the makers will offer at each price. [s2] It meets demand [s3] at [s3b] $200, and 10,000 tents. [s4] Now people want fewer tents at every price, so the whole demand line [s4b] moves to the left. [s5] The lines meet at [s5b] $190, and 9,000 tents. [both] So [ti2] both of them fall, the price and the quantity. That sends the auditor to two places. [b1] The first is [b1b] inventory. [b1c] The price of a tent may now be [b1d] less than it cost to make. [b1e] Then Bear may have to write it down, to its [b1f] net realizable value. [b2] The second is [b2b] the factory. [b2c] Fewer tents mean that some machines [b2d] stand still, [b2e] so we ask if it's [b2f] impaired. [oil] The exam likes the same story with [ti3] oil. [o1] The price of oil [o1b] falls sharply, and the client is a producer. [o2] Its wells are only worth what [o2b] the oil will bring in. [o3] So the first place to look is [o3b] impairment.

## When incomes change (income)

```screen
# __@ti1* Income elasticity__: people have less to spend
eq @i1 __@i1b 3__ | @i2 × __@i2b 4% lower incomes__ | @i3 = [g:**12% fewer tents**]
stack max=10000 Last year
- @i4 gray 10000 __@i4b 10,000 tents__
stack max=10000 If incomes fall by 4%
- @i5 green 8800 __@i5b 8,800 tents__
- @i5 (hatch) 1200 -1,200
--- @kinds
# The sign tells you __@ti2 what kind of good__ it is
cards h=230
- @j1 ![sneakers] __@j1b* Normal__ ;; Above 0: sales // __@j1c follow incomes__
- @j2 ![motor-home] __@j2b* Luxury__ ;; Above 1: sales // __@j2c move faster__
- @j3 ![grocery-aisle] __@j3b* Inferior__ ;; Below 0: sales // __@j3c go the other way__
--- @cross
# __@ti3* Cross-price elasticity__: two products
buckets h=220
- @r1 ![camp-gear] __@r1b* Substitutes__: above 0
  - @r1c Another maker's tent __@r1d costs more__
  - @r1e Bear Co. sells __@r1f more tents__
- @r2 ![sleeping-bags] __@r2b* Complements__: below 0
  - @r2c Tents __@r2d cost more__
  - @r2e Stores sell __@r2f fewer sleeping bags__
```

What people earn matters, too. [ti1] Income elasticity is the change in quantity, divided by the change in income. [i1] Say that it's [i1b] 3 for Bear's tents, [i2] and incomes fall by [i2b] 4%. [i3] Then Bear sells 12% fewer tents. [i4] That's [i4b] 10,000 last year, [i5] and [i5b] 8,800 now. So if sales didn't move, we'd want to know why. [kinds] The sign tells you [ti2] what kind of good it is. [j1] For [j1b] a normal good, it's positive. Sales [j1c] rise and fall with incomes. [j2] Above 1, it's [j2b] a luxury, like a motor home, and sales [j2c] move even faster. [j3] And if it's negative, it's [j3b] an inferior good, like store-brand groceries. When incomes rise, people [j3c] buy less of it, and when incomes fall, they buy more. [cross] Then there's [ti3] cross-price elasticity, for two products. [r1] [r1c] If another maker's tent [r1d] costs more, [r1e] Bear sells [r1f] more. Those are [r1b] substitutes, and the number is positive. [r2] [r2c] If tents [r2d] cost more, [r2e] stores also sell [r2f] fewer sleeping bags to go with them. Those are [r2b] complements, and the number is negative.

## The business cycle (cycle)

```screen
# The economy moves __@ti1 up and down__
svg h=560
<path d="M40 460C200 460 320 190 480 190" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="y1" data-fx="draw" data-d="1.8" />
<path d="M480 190C640 190 760 390 920 390" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="y3" data-fx="draw" data-d="1.8" />
<path d="M920 390C1080 390 1200 110 1360 110" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="y5" data-fx="draw" data-d="1.8" />
<g data-at="y1!"><text x="220" y="280" text-anchor="end" font-weight="500" hl="y1b">Expansion</text></g>
<g data-at="y2!"><text x="480" y="130" text-anchor="middle" font-weight="500" hl="y2b">Peak</text></g>
<g data-at="y3!"><text x="730" y="250" text-anchor="start" font-weight="500" hl="y3b">Recession</text></g>
<g data-at="y4!"><text x="920" y="470" text-anchor="middle" font-weight="500" hl="y4b">Trough</text></g>
<g data-at="y5!"><text x="1230" y="300" text-anchor="start" font-weight="500" hl="y5b">Expansion again</text></g>
--- @risk
# What a recession can do __@ti2 at Bear Co.__
buckets h=210
- @z1 ![waiting-bill] __@z1b Stores pay late__
  - @z1a Is the __@z1c* allowance for // credit losses__ too low?
- @z2 ![too-many-tents] __@z2b Tents do not sell__
  - @z2a Is __@z2c* inventory__ // too high?
- @z3 ![factory] __@z3b Machines stand still__
  - @z3a Is the factory // __@z3c* impaired__?
--- @cash
# And if __@ti3 cash gets short__
buckets h=230
- @z4 ![loan] It breaks a loan's rule: // __@z4b a covenant__
  - @z4a The bank may ask for // __@z4c* its money now__
- @z5 ![hourglass] __@z5b It cannot pay its bills__
  - @z5a Is it still // __@z5c* a going concern__?
```

All of this comes together in [ti1] the business cycle. [y1] The economy grows, in [y1b] an expansion. [y2] It reaches [y2b] a peak. [y3] Then it shrinks, and that's [y3b] a recession. [y4] At [y4b] the trough, it stops falling, [y5] and [y5b] an expansion starts again. [risk] So what can a recession do [ti2] at Bear? [z1] The stores that buy its tents [z1b] pay late, or not at all, [z1a] so [z1c] the allowance for credit losses may be too low. [z2] Tents [z2b] don't sell, [z2a] so [z2c] inventory may be worth less than it cost. [z3] Machines [z3b] stand still, [z3a] so the factory may be [z3c] impaired. [cash] And what if [ti3] cash gets short? [z4] Bear may break a rule in its loan, called [z4b] a covenant, [z4a] and then the bank may ask for [z4c] its money now. [z5] And if Bear [z5b] can't pay its bills, [z5a] we ask if it's still [z5c] a going concern.

## Which numbers move first (signs)

```screen
# Some numbers __@ti1 turn first__, and some turn last
svg h=440
<path d="M350 400C510 400 630 100 790 100C950 100 1070 400 1230 400" fill="none" stroke="var(--text)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="v0" data-fx="draw" data-d="1.8" />
<path d="M40 400C200 400 320 100 480 100C640 100 760 400 920 400" fill="none" stroke="var(--green)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="v1" data-fx="draw" data-d="1.8" />
<path d="M660 400C820 400 940 100 1100 100C1260 100 1380 400 1540 400" fill="none" stroke="var(--quiet)" stroke-width="8" stroke-linecap="round" pathLength="1000" style="stroke-dasharray:1000 1000" data-at="v3" data-fx="draw" data-d="1.8" />
<g data-at="v2!"><text x="790" y="56" text-anchor="middle" font-weight="500" hl="v2b">Coincident</text></g>
<g data-at="v1!"><text x="480" y="56" text-anchor="middle" font-weight="500" hl="v1b">Leading</text></g>
<g data-at="v3!"><text x="1100" y="56" text-anchor="middle" font-weight="500" hl="v3b">Lagging</text></g>
text @v4 The black line is __@v0b the economy__
--- @ex
# Learn __@ti2 a few of each__
buckets h=140
- @h1 ![builder] __@h1b* Leading__
  - @h2 __@h2b Stock prices__
  - @h3 __@h3b Building permits__
  - @h4 __@h4b New orders__
  - @h5 Long-term minus // __@h5b short-term rates__
- @h6 ![factory-machine] __@h6b* Coincident__
  - @h7 __@h7b Gross domestic // product (GDP)__
  - @h8 __@h8b Industrial // production__
  - @h9 __@h9b Payroll jobs__
- @u1 ![empty-seat] __@u1b* Lagging__
  - @u2 __@u2b=yellow* Unemployment rate__
  - @u3 __@u3b Consumer prices__
  - @u4 __@u4b The prime rate__
--- @trap
# Unemployment is __@ti4=yellow the one people get wrong__
[left 44]
image three-workers 5:4 w=620
[right]
list numbers
- @tr1 Business __@tr1b gets better__
- @tr2 Then companies __@tr2b* hire again__
text @tr3 So this number __@tr3b=yellow* turns late__
--- @use
# Which one __@ti3 tests a forecast__?
[left 38]
image telescope 5:4 w=480
[right]
text @w1 Management says that // __@w1b sales will recover next year__
list
- (x@w2) @w2 Unemployment: it __@w2b=yellow turns too late__
- (x@w3) @w3 GDP: it shows __@w3b=yellow only today__
- (v@w4) @w4 __@w4b* New orders__ from stores: // they come __@w4c* before the sales__
```

How do you know where the economy is? You look at indicators, and [ti1] they don't all turn at the same time. [v0] [v4] Say that the black line is [v0b] the economy. [v1] [v1b] Leading indicators turn before it. [v2] [v2b] Coincident ones turn with it. [v3] And [v3b] lagging ones turn after it. [ex] The exam wants you to know [ti2] a few of each. [h1] [h1b] Leading ones look ahead: [h2] [h2b] stock prices, [h3] [h3b] building permits, [h4] [h4b] new orders, [h5] and the gap between long-term and [h5b] short-term interest rates. [h6] [h6b] Coincident ones show today: [h7] [h7b] {GDP|G D P}, [h8] [h8b] industrial production, [h9] and [h9b] the number of jobs. [u1] And [u1b] lagging ones look back: [u2] the [u2b] unemployment rate, [u3] [u3b] consumer prices, [u4] and [u4b] the prime rate, which banks charge their best customers. [trap] Unemployment is [ti4] the one that people get wrong. [tr1] Business has to [tr1b] get better first. [tr2] Only then do companies tend to [tr2b] hire again. [tr3] So the unemployment rate [tr3b] turns late. [use] Now, [ti3] use it. [w1] Bear's management says that [w1b] sales will recover next year. What do we check? [w2] Not unemployment, because it [w2b] turns too late. [w3] Not {GDP|G D P}, which shows [w3b] only today. [w4] We look at [w4b] new orders from stores, because they come [w4c] before the sales.

## Inflation and interest rates (rates)

```screen
# Two measures of __@ti1 inflation__
cards h=230
- @q1 ![price-basket] __@q1b* Consumer price index (CPI)__ ;; __@q1c What shoppers pay__
- @q2 ![canvas-rolls] __@q2b* Producer price index (PPI)__ ;; __@q2c What producers are paid__
text @q3 Often __@q3b* the PPI moves first__: the cloth costs more, // and Bear Co. earns __@q3c less on each tent__
--- @int
# When __@ti2 interest rates__ go up
table If it goes up | At Bear Co.
- @d1 __@d1b* Federal funds rate__ ;; @d1d Between banks, __@d1e overnight__ | @d1c0 A new loan // __@d1c costs more__
- @d2 __@d2b* Bond yields__ ;; What investors earn on bonds | The bonds it owns are // __@d2c worth less__
- @d3 __@d3a Discount rates__ ;; They follow bond yields | Its factory's fair value // __@d3b falls__
```

Last, inflation and interest rates. [q1] The [q1b] consumer price index, or {CPI|C P I}, is [ti1] [q1c] what shoppers pay. [q2] The [q2b] producer price index, or {PPI|P P I}, is [q2c] what producers are paid for what they make. [q3] It's often [q3b] the first to move. If the cloth for tents costs more, Bear earns [q3c] less on each tent, until it can raise its own prices. [int] Then there are [ti2] interest rates. [d1] The [d1b] federal funds rate is [d1d] what banks charge each other for a loan [d1e] overnight. The Federal Reserve sets a target for it, and other rates follow. [d1c0] So when it goes up, a new loan [d1c] costs Bear more. [d2] When [d2b] bond yields go up, the bonds that Bear already owns are [d2c] worth less. [d3] And [d3a] discount rates go up with them. So the fair value of its factory [d3b] falls, and that brings us back to impairment.

## From the news to the numbers (recap)

```screen
# What to look at when the world changes
recap
- @r1 :percent: Elasticity | Quantity ÷ price, in percent: __@z1* above 1 is elastic__
- @r2 :file-chart-column: A forecast | Elastic, and a higher price: __@z2* sales fall__
- @r3 :trending-down: Demand falls | __@z3* Inventory, and impairment__
- @r4 :wallet: Incomes | Luxury: above 1. __@z4* Inferior: below 0__
- @r5 :store: A recession | __@z5* Receivables, inventory, the factory, the loan__
- @r6 :clock: Indicators | __@z6* Leading ones turn first__, and unemployment lags
```

So, [r1] elasticity is the change in quantity divided by the change in price, and [z1] above 1, demand is elastic. [r2] If a forecast raises the price of an elastic product, [z2] sales should fall. [r3] When demand falls, look at [z3] inventory, and at impairment. [r4] For a luxury, the income elasticity is above 1, and for [z4] an inferior good, it's below 0. [r5] In a recession, check [z5] receivables, inventory, the factory, and the loan. [r6] And [z6] leading indicators turn first, while unemployment turns late.

## Where to go next (outro)

[links] When you know how the numbers should have moved, you notice the one that didn't. [next] In the next video, we go inside one business, and turn each fact about it into something that could be wrong in its statements. [date] Tell a friend what you learned today.
