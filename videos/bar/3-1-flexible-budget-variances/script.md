---
number: 3.1
title: The flexible budget: // too few sold, // or too much spent?
subtitle: The column that is missing from the report
bear: lantern
voice: Boyd
spoken: shine
---

## Under budget, and proud of it (hook)

```screen
# A flexible budget is __@ti1* the budget, made again__
cards h=250
- @a ![plan] Before the month ;; For the units that // you __@a2 plan to sell__
- @b ![calculator-tape] After the month ;; For the units that // you __@b2* really sold__
- @c ![signpost] What it tells you ;; Too few sold, // or __@c2 too much spent__?
--- @ko
# Kodiak Inc. __@ti2 makes camping lanterns__
[left 44]
image gear-shop 1:1 w=520
[right]
table June | Variable costs
- @bu Budget | __@bu2 $30,000__
- @ac Actual | __@ac2 $26,400__
- (total) @un Under budget | ((@un2 $3,600))
--- @bo
# The plant manager asks for __@ti3 a bonus__
[left 44]
image bonus-not-yet-paid 1:1 w=520
[right]
big @rt Every number is right
list plain
- @sv But the plant did not // __@sv2=yellow save $3,600__
- @sp It spent // __@sp2* $2,400 too much__
```

[ti1] A flexible budget is a budget that you make again, after the month is over. [a] Before the month, you budget for the units that you [a2] plan to sell. [b] Afterward, you do it again, for the units that you [b2] really sold. [c] You need it when a company misses its plan. Did it sell too few, or did it [c2] spend too much? [ko] Take Kodiak Inc., which [ti2] makes camping lanterns. [bu] In June, its plant had a budget of [bu2] $30,000 for variable costs, the ones that grow with every lantern. [ac] It spent [ac2] $26,400. [un] That's [un2] $3,600 under. [bo] So the plant manager brings this report to your desk, and asks for [ti3] a bonus. [rt] The numbers are right. [sv] But the plant didn't [sv2] save $3,600. [sp] It spent [sp2] $2,400 too much, and you can prove it. [title] In this video, we'll ask [fair] if the budget was fair, and [flex] make it again for what Kodiak really sold. [cols] We'll settle the bonus, [month] go through the whole month, and [walk] see which problem was bigger. Then we'll do [busy] a busy month, [step] a cost that jumps, and [map] a map of all the variances.

## Was it a fair budget? (fair)

```screen
# The plan: make and sell __@ti1 1,000 lanterns__
[left 38]
image budget-blueprint-desk 1:1 w=460
[right]
table __@pl The plan for June__ | Budget
- @u Lanterns sold | __@u1 1,000__
- @p Price | __@p1 $50__
- @v Variable cost of each one | __@v1 $30__
- @f Fixed costs for the month | __@f1 $12,000__
--- @wh
# What __@ti2 really happened__ in June
table June | Budget | Actual
- @u2 Lanterns made and sold | 1,000 | __@u3 800__
- @p2 Price | $50 | __@p3 $51__
- @v2 Variable cost of each one | $30 | __@v3 $33__
- @f2 Fixed costs for the month | $12,000 | __@f3 $12,500__
--- @st
# The report compared __@ti3=yellow two different amounts of work__
buckets h=220
- @s1 ![plan] The budget ;; $30,000
  - @s1a For __@s1b 1,000 lanterns__
- @s2 ![factory] The plant ;; $26,400
  - @s2a For __@s2b 800 lanterns__
text @sb A __@sb2* static budget__ stays at the planned volume
```

In FAR, you compared results with a budget. Here, you also ask if the budget was fair. [pl] This is the plan for June. [u] Make and sell [ti1] [u1] 1,000 lanterns, [p] at [p1] $50 each. [v] Each one should cost [v1] $30 for things like materials and labor. [f] And the fixed costs, like rent, are [f1] $12,000 for the month. [wh] Now here's what [ti2] really happened. [u2] Kodiak sold [u3] 800. [p2] It got [p3] $51 for each one, [v2] and each one cost [v3] $33. [f2] Fixed costs were [f3] $12,500. [st] Do you see the trouble with that report? [s1] The $30,000 in it was [s1a] for [s1b] 1,000 lanterns. [s2] The plant spent its $26,400 [s2a] on [s2b] 800. That's [ti3] less work, so of course it cost less. [sb] A budget that stays at the planned volume is called [sb2] a static budget. Next to one of those, you can look careful just by making less.

## Make the budget again (flex)

```screen
# Change only __@ti1* the volume__
buckets h=220
- @k1 ![price-list] Stays as planned
  - @k2 Price: $50
  - @k3 Variable cost: $30 each
  - @k4 Fixed costs: $12,000
- @k5 ![factory] Changes
  - @k6 Lanterns: 1,000 becomes __@k7 800__
--- @tb
# June's budget, __@ti2 for 800 lanterns__
table  | Each | Static, 1,000 | Flexible, 800
- @r Revenue | __@r1 $50__ | $50,000 | __@r2 $40,000__
- @v Variable costs | __@v1 30__ | 30,000 | __@v2 24,000__
- (total) @cm Contribution margin | __@cm3 $20__ | $20,000 | __@cm2 $16,000__
--- @fx
# Fixed costs __@ti3* stay the same__
[left 64]
stack @f1 max=12000 The plan, for 1,000 lanterns
- @f1 gray 12000 $12,000
stack @f2 max=12000 80% of it: __@f3=yellow the common mistake__
- @f2 (hatch) 9600 __@f2b $9,600__
stack @f4 max=12000 The flexible budget, for 800 lanterns
- @f4 green 12000 __@f5 $12,000__
[right]
image landlord 1:1 w=440
--- @oi
# With 800 sold, Kodiak Inc. __@ti4 should have made $4,000__
table  | Static, 1,000 | Flexible, 800
- @o0 Contribution margin | $20,000 | $16,000
- @o1 Fixed costs | 12,000 | __@o1b 12,000__
- (total) @o2 Operating income | __@o2b $8,000__ | ((@o3 $4,000))
text @fo Costs at any volume: __@fo2* $12,000 + $30 a lantern__
```

So let's be fair. We'll make the budget again, as if we'd known all along that it would be 800. [k1] Almost everything still comes from the plan: [k2] the $50 price, [k3] the $30 for each lantern, [k4] and the $12,000. [k5] The only thing that changes is [ti1] the volume. [k6] 1,000 lanterns becomes [k7] 800. [tb] Here it is, [ti2] for 800. [r] The planned price was [r1] $50, so they should bring in [r2] $40,000. [v] They should cost [v1] $30 each, so that's [v2] $24,000. [cm] What's left is called the contribution margin. It's [cm2] $16,000, [cm3] $20 on each lantern. [fx] And the fixed costs? [f1] The plan was $12,000. [f2] 800 is 80% of 1,000, so it's tempting to take 80% of it, and write [f2b] $9,600. [f3] That's a common mistake on the exam. [f4] The flexible budget keeps [f5] the full $12,000, [ti3] because the rent doesn't care how many lanterns you make. [oi] So [o0] from the contribution margin, [o1] take away [o1b] $12,000. [o2] The static budget expected [o2b] $8,000 of operating income. [ti4] With 800 lanterns, and everything else going to plan, Kodiak should've made [o3] $4,000. [fo] And you can write all of the costs as one formula. It's [fo2] $12,000, plus $30 for each lantern.

## Back to the bonus (cols)

```screen
# For 800 lanterns, the plant should spend __@ti1 $24,000__
svg h=640
<g data-at="c1"><column x="40" y="100" width="280" height="405" class="gray" /><text x="180" y="78" text-anchor="middle" font-weight="500" hl="c1b">$30,000</text><text x="180" y="564" text-anchor="middle">Static budget</text><text x="180" y="610" text-anchor="middle" class="ax">For 1,000</text></g>
<g data-at="c2"><column x="650" y="181" width="280" height="324" class="gray" /><text x="790" y="159" text-anchor="middle" font-weight="500">$24,000</text><text x="790" y="564" text-anchor="middle">Flexible budget</text><text x="790" y="610" text-anchor="middle" class="ax">For 800</text></g>
<g data-at="c3"><column x="1260" y="181" width="280" height="324" class="gray" /><column x="1260" y="149" width="280" height="32" class="green" /><text x="1400" y="127" text-anchor="middle" font-weight="500" hl="c3b">$26,400</text><text x="1400" y="564" text-anchor="middle">Actual</text><text x="1400" y="610" text-anchor="middle" class="ax">For 800</text></g>
<path d="M10 506H1570" stroke="var(--text)" stroke-width="3" />
<g data-at="g1" data-fx="fade"><text x="485" y="300" text-anchor="middle" font-weight="500" hl="g1b">$6,000 less</text><text x="485" y="346" text-anchor="middle" class="ax">Fewer made</text></g>
<g data-at="g2" data-fx="fade"><text x="1095" y="300" text-anchor="middle" font-weight="500" hl="g2b">$2,400 more</text><text x="1095" y="346" text-anchor="middle" class="ax">Spent too much</text></g>
--- @two
# The report __@ti2 mixed two gaps__ into one
[left 60]
table Variable costs | Gap
- @m1 Fewer lanterns // 200 × $30 | __@m1b $6,000 less__
- @m2 Too much spent on each // 800 × $3 | __@m2b $2,400 more__
- (total) @m3 What the report showed | __@m3b $3,600 less__
big @nb So there is __@nb2=yellow no bonus__
[right]
image bonus-not-yet-paid 1:1 w=440
```

Now we can answer the plant manager. [c1] The report started from [c1b] $30,000. [c2] But for 800 lanterns, it should've been [ti1] $24,000. [c3] And the plant spent [c3b] $26,400. So there are two gaps here. [g1] The first is [g1b] $6,000. It looks like a saving, but it's only there because Kodiak made fewer lanterns. Nobody saved anything. [g2] The second is what the plant really did. It spent [g2b] $2,400 more than 800 lanterns should cost. [two] And the report [ti2] mixed them together. [m1] 200 fewer lanterns, at $30 each, is [m1b] $6,000 less. [m2] On each of the 800, the plant spent $3 too much. That's [m2b] $2,400 more. [m3] Put them together, and you get [m3b] the $3,600. [nb] So there's [nb2] no bonus.

## The whole month, line by line (month)

```screen
# The two gaps __@ti1 have names__
svg h=560
<g data-at="n1"><picture name="plan" x="170" y="230" width="220" height="220" /><text x="170" y="290" text-anchor="middle" font-weight="500">Static budget</text></g>
<g data-at="n2"><picture name="calculator-tape" x="790" y="230" width="220" height="220" /><text x="790" y="290" text-anchor="middle" font-weight="500">Flexible budget</text></g>
<g data-at="n4"><picture name="factory" x="1410" y="230" width="220" height="220" /><text x="1410" y="290" text-anchor="middle" font-weight="500">Actual</text></g>
<path data-at="n3" data-fx="fade" d="M180 330V356H770V330" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g data-at="n3"><text x="475" y="424" text-anchor="middle" font-weight="500" hl="n3b*">Sales volume variance</text><text x="475" y="476" text-anchor="middle" class="ax">How many did it sell?</text></g>
<path data-at="n5" data-fx="fade" d="M810 330V356H1400V330" fill="none" stroke="var(--quiet)" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
<g data-at="n5"><text x="1105" y="424" text-anchor="middle" font-weight="500" hl="n5b*">Flexible budget variance</text><text x="1105" y="476" text-anchor="middle" class="ax">How well did it price and spend?</text></g>
--- @fu
# Ask __@ti2 what it does to income__
buckets h=200
- @fa ![coins] __@fa2* Favorable, F__ ;; Operating income goes up
  - @fa3 More revenue, or less cost
- @uf ![trend] __@uf2* Unfavorable, U__ ;; Operating income goes down
  - @uf3 Less revenue, or more cost
--- @vo
# First, __@ti3* the sales volume variance__
table June | Static | Variance | Flexible
- @r Revenue | $50,000 | __@r1 $10,000 U__ | $40,000
- @v Variable costs | 30,000 | __@v1 6,000 F__ | 24,000
- (total) @c Contribution margin | $20,000 | __@c1 $4,000 U__ | $16,000
- @f Fixed costs | 12,000 | __@f1 0__ | 12,000
- (total) @o Operating income | $8,000 | ((@o1 $4,000 U)) | $4,000
--- @sc
# The quick way: use __@ti4* the contribution margin__
[left 40]
image gear-shop 1:1 w=460
[right]
eq @sc1 200 fewer lanterns | @sc2 × $20
eq @sc3 **= __@sc4 $4,000 U__**
--- @pe
# Then, __@ti5* the flexible budget variance__
table June | Flexible | Variance | Actual
- @r2 Revenue | $40,000 | __@r3 $800 F__ | $40,800
- @v2 Variable costs | 24,000 | __@v3 2,400 U__ | 26,400
- @f2 Fixed costs | 12,000 | __@f3 500 U__ | 12,500
- (total) @o2 Operating income | $4,000 | ((@o3 $2,100 U)) | __@o4 $1,900__
```

Let's do that for the whole month. First, [ti1] the two gaps have names. [n1] From the static budget [n2] to the flexible one, [n3] it's [n3b] the sales volume variance. Did Kodiak sell as many as it planned? [n4] From there to the actual results, [n5] it's [n5b] the flexible budget variance. For what it did sell, how well did it price and spend? [fu] Each variance also gets a letter, for [ti2] what it does to income. [fa] It's [fa2] favorable if operating income goes up, [fa3] from more revenue or less cost. [uf] It's [uf2] unfavorable if income goes down, [uf3] from less revenue or more cost. [vo] So here's [ti3] the volume variance. [r] Selling 200 fewer lanterns takes [r1] $10,000 off revenue, unfavorable. [v] It also takes [v1] $6,000 off the variable costs, favorable. [c] So contribution margin is down by [c1] $4,000. [f] Fixed costs [f1] didn't move. [o] And operating income is down by the same [o1] $4,000. [sc] There's a quick way to get that. [sc1] Take the 200 lanterns that Kodiak didn't sell, [sc2] times [ti4] the $20 of contribution margin that each one should've earned. [sc3] That's [sc4] $4,000. [pe] Now, [ti5] the flexible budget variance. [r2] 800 lanterns sold for an extra dollar each. That's [r3] $800, favorable. [v2] Variable costs ran [v3] $2,400 over. [f2] Fixed costs ran [f3] $500 over. [o2] Together, they cost Kodiak another [o3] $2,100, [o4] and it ends the month at $1,900.

## Which problem was bigger? (walk)

```screen
# From the plan __@ti1 to the result__
bridge h=470 $
- @b (start) Static budget | __@b1 8,000__
- @vol green Volume | __@vol1 -4,000__
- @p gray Price | __@p1 +800__
- @vc gray Variable costs | __@vc1 -2,400__
- @fc gray Fixed costs | __@fc1 -500__
- @t (total) Actual | __@t1 1,900__
--- @sh
# Most of the miss was __@ti2* too few sold__
stack @s1 max=6100 Kodiak Inc. missed its plan by __@s1b $6,100__
- @s2 green 4000 __@s2b $4,000__ ;; Volume
- @s3 gray 2100 __@s3b $2,100__ ;; Price and spending
buckets
- @t2 Ask sales first ;; Why did 200 lanterns // __@t2b not sell__?
- @t3 Then ask the plant ;; Why did each one // __@t3b cost $3 more__?
```

So was it too few sold, or too much spent? Here's the month, [ti1] from the plan to the result. [b] Kodiak planned to make [b1] $8,000. [vol] Too few sold takes away [vol1] $4,000. [p] The better price gives back [p1] $800. [vc] Then the plant takes [vc1] $2,400, [fc] and fixed costs take [fc1] $500. [t] And you're at [t1] $1,900. [sh] The answer is both. But they aren't equal. [s1] Kodiak missed its plan by [s1b] $6,100. [s2] [s2b] $4,000 of that, about two thirds, was [ti2] too few sold. [s3] Only [s3b] $2,100 was price and spending. [t2] So the first conversation is with the sales team. Why did 200 lanterns [t2b] not sell? [t3] Then go to the plant, and ask why each one [t3b] cost $3 more.

## A busy month (busy)

```screen
# In July, Kodiak Inc. makes __@ti1 1,100 lanterns__
[left 38]
image conveyor 1:1 w=460
[right]
table July | Amount
- @a The plan | __@a1 1,000 lanterns__
- @b What it made | __@b1 1,100 lanterns__
- @c Static budget for costs | __@c1 $42,000__
- @e What it spent | __@e1 $45,400__
- (total) @f Over the static budget | __@f1=yellow $3,400__
--- @go
# What should 1,100 lanterns cost? __@ti2* $45,000__
[left 60]
table Flexible budget for July | Cost
- @g1 1,100 lanterns × $30 | __@g1b $33,000__
- @g2 Fixed costs | __@g2b 12,000__
- (total) @g3 In all | __@g3b $45,000__
[right]
image calculator-tape 1:1 w=400
--- @j
# Only __@ti3* $400__ is too much spending
stack @s max=3400 Over the static budget in July: $3,400
- @s1 gray 3000 __@s1b $3,000__ ;; 100 more lanterns, at $30
- @s2 green 400 __@s2b $400__ ;; Spent too much
text @ju June __@ju1 looked good__ and wasn't. July __@ju2 looks bad__ and is nearly perfect.
```

It works the other way around, too. In July, Kodiak is busy. [a] It plans [a1] 1,000 lanterns again, [b] and it makes [ti1] [b1] 1,100. [c] The static budget for all of its costs is [c1] $42,000, [e] and it spends [e1] $45,400. [f] So the report says it's [f1] $3,400 over. Is the plant in trouble? [go] Ask what 1,100 lanterns should cost. [g1] At $30 each, that's [g1b] $33,000. [g2] The fixed costs are still [g2b] $12,000. [g3] So July should've cost [ti2] [g3b] $45,000. [j] Now split the $3,400. [s] [s1] [s1b] $3,000 of it is just the cost of 100 more lanterns. [s2] Only [s2b] $400 is [ti3] too much spending. [ju] So June [ju1] looked good, and it wasn't. July [ju2] looks bad, and it's nearly perfect.

## When a fixed cost jumps (step)

```screen
# Fixed costs stay fixed __@ti1 within a range__
[left 38]
image rookie-crew 1:1 w=480
[right]
big @d1 __@d1b* The relevant range__
list plain
- @d2 Up to 1,200 lanterns ;; __@d2b One supervisor__
- @d3 Past 1,200 lanterns ;; __@d3b* A second one__, for $3,000 a month
--- @ch
# At 1,300 lanterns, the budget is __@ti2* $54,000__
text __@l0 1,300 × $30__ + $12,000 = __@l1b $51,000__, and $3,000 for __@l2b the second supervisor__
chart h=480 x=1000..1400 y=40000..60000:5000 $ xt="1000 1000, 1200 1200, 1300 1300, 1400 1400"
- @l1 line gray 1200,48000 1400,54000 dash=1 at=1290,45500 ;; One supervisor
- @l2 line dark 1000,42000 1200,48000 1200,51000 1400,57000 at=1020,51000 ;; Flexible budget
- @l3! ring 1300,54000
- @l4 dot green 1300,54500
- @l4! arrow 1180,58200 1300,54500 ;; Spent: $54,500
--- @cmp
# A cost step __@ti3 belongs in the budget__
table August: 1,300 lanterns | Budget | Spent | Over
- @y1 Without the second supervisor | __@y1b $51,000__ | $54,500 | __@y1c=yellow $3,500__
- @y2 With the second supervisor | __@y2b 54,000__ | 54,500 | __@y2c* 500__
text @y3 More lanterns __@y3b needed the second one__, so nobody overspent on it
```

There's one catch with fixed costs. They stay fixed only [ti1] within a range of volume. [d1] It's called [d1b] the relevant range. [d2] Say that [d2b] one supervisor can run the plant up to 1,200 lanterns a month. [d3] Past that, it needs [d3b] a second one, for $3,000. [ch] In August, Kodiak makes 1,300. So what should that cost? [l0] $30 for each one, plus $12,000, [l1] would be [l1b] $51,000. [l2] But past 1,200, the budget jumps by $3,000, for [l2b] the second supervisor. [l3] So at 1,300, it allows [ti2] $54,000. [l4] The plant spent $54,500. [cmp] Look at what happens if you forget the step. [y1] The budget is [y1b] $51,000, and the plant looks [y1c] $3,500 over. [y2] Put the second supervisor in, [y2b] and it's [y2c] only $500. [y3] The busy month [y3b] needed that supervisor, [ti3] so the flexible budget has to include the cost.

## Where every variance belongs (map)

```screen
# Every variance __@ti1 hangs on one of two branches__
tree
- @s __@s1 Static budget variance__ ;; From the plan to the result
  - @v __@v1* Sales volume variance__
    - @v2 __@v3 How many units__, and __@v4 which ones__?
  - @f __@f1* Flexible budget variance__
    - @f2 __@f3 The price__ that it charged
    - @f4 The costs: __@f5 price paid__, and __@f6 quantity used__
--- @how
# So __@ti2 find the branch first__
buckets h=200
- @h1 ![gear-shop] About how much was sold? ;; __@h1b Static to flexible__
- @h2 ![price-list] About prices or spending? ;; __@h2b Flexible to actual__
text @h3 One is on neither branch: __@h3b=yellow fixed overhead and volume__
```

This is how all of the variances fit together. [s] The whole miss is [s1] the static budget variance. [ti1] Two branches hang from it. [v] One is [v1] volume. [v2] Later, we'll split it by [v3] how many units a company sold, and [v4] which ones. [f] The other is [f1] the flexible budget variance. [f2] Part of it is [f3] the price that you charged. [f4] The rest is costs. Each cost splits into [f5] the price you paid, and [f6] the quantity you used. [how] So on the exam, [ti2] find the branch first. [h1] Is the question about how much was sold? [h1b] Compare the static budget with the flexible one. [h2] Is it about prices or spending? [h2b] Compare the flexible budget with the actual results. [h3] There's one exception, [h3b] a variance that comes from fixed overhead. We'll get to it when we do overhead.

## The way to work it (recap)

```screen
# Three columns, __@ti1 two gaps__
recap
- @r1 :clipboard-list: Static budget | @r1c __@r1c* Planned units__, planned prices
- @r2 :refresh-cw: Flexible budget | @r2c __@r2c* Actual units__, planned prices
- @r3 :warehouse: Fixed costs | @r3c __@r3c* The same__, within the relevant range
- @r4 :package: Sales volume variance | @r4c __@r4c* Static to flexible__
- @r5 :wallet: Flexible budget variance | @r5c __@r5c* Flexible to actual__
```

Here's the whole thing on one screen. [r1] The static budget has [r1c] the planned units, at planned prices. [r2] The flexible budget has [r2c] the actual units, still at planned prices. [r3] Fixed costs are [r3c] the same in both, within the relevant range. That's three columns, and [ti1] two gaps. [r4] Between the two budgets is [r4c] the sales volume variance. [r5] And from the flexible budget to what really happened is [r5c] the flexible budget variance.

## Where to go next (outro)

[links] So the next time somebody is proud of being under budget, ask them which budget. [next] In the next video, we'll take the costs, and split each one into the price that was paid and the quantity that was used. All you'll need is a rectangle. [date] We'll be here when you're ready.
