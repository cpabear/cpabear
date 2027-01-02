---
number: 2.7
title: A profit made by // building inventory
subtitle: Nothing sold better, and income still went up
bear: piggy
voice: Gillian
spoken: shine
---

## Where did it come from? (hook)

```screen
# Two ways to say __@ti1* what a product costs__
buckets h=240
- @a ![factory] __@a2 Absorption costing__ ;; Each product takes a share of the factory
- @b ![materials-labor-overhead] __@b2 Variable costing__ ;; Each product takes only what it adds
text @pk With one of them, profit can go up __@pk2 when sales do not__
--- @two
# Bear Co. had __@ti2 the same year twice__
[left 36]
image winter-and-summer-sales 1:1 w=430
[right]
table  | Year 1 | Year 2
- @s1 Sleds sold | __@s1a 10,000__ | __@s1b 10,000__
- @s2 Price | __@s2a $50__ | __@s2b $50__
- @s3 Fixed costs | __@s3a $170,000__ | __@s3b $170,000__
--- @inc
# But its income __@ti3 went up by $40,000__
columns h=450 $
- @c1 gray Year 1 | __@c1b 130000__
- @c2 green Year 2 | ((@c2b 170000))
text @c3 And nobody broke __@c3b any rule__
```

There are two ways to say [ti1] what a product costs. [a] [a2] Absorption costing gives each product a share of the factory. [b] [b2] Variable costing gives it only what one more product adds. It sounds like a small difference. [pk] But with the first one, your profit can go up [pk2] when your sales don't. [two] Here's how. Bear Co. makes sleds, and it had [ti2] the same year twice. [s1] It sold [s1a] 10,000 in Year 1, [s1b] and 10,000 more in Year 2. [s2] [s2a] The price [s2b] didn't change. [s3] [s3a] And the fixed costs [s3b] were exactly the same. [inc] But its income [c1] went from [c1b] $130,000, [c2] to [c2b] $170,000. That's [ti3] $40,000 more. The plant manager got a bonus for it, [c3] and nobody broke [c3b] any rule. [title] In this video, we'll find that $40,000. We'll see [homes] the one cost that the two methods disagree about, [unit] what a sled costs, and [sleds] what's in the warehouse. We'll read [statements] both income statements, and learn [rule] a rule that takes one line. Then we'll see [third] Year 3, [years] all three years together, and [normal] a year with a strike.

## One cost, two homes (homes)

```screen
# The two methods disagree about __@ti1* one line__
table The cost | Absorption costing | Variable costing
- @a Materials, labor, variable overhead | @a1 In the sled | @a2 In the sled
- @c Selling and office | @c1 Expensed now | @c2 Expensed now
- @b __@b0 Fixed factory overhead__ | @b1 __@b1b* In the sled__ | @b2 __@b2b* Expensed now__
--- @why
# Why? They see __@ti2 the factory's rent__ differently
buckets h=230
- @d1 ![ski-factory] Absorption costing ;; No factory, no sled
  - @d2 So each sled __@d2b* absorbs a piece of it__
- @d3 ![calendar] Variable costing ;; The rent comes due anyway
  - @d4 So it is __@d4b* an expense of the year__
--- @gap
# Who uses which one?
[left 36]
image report 1:1 w=400
[right]
list plain
- @g1 Statements for investors: GAAP __@g1b* requires absorption costing__
- @g2 Variable costing is __@g2b* only for managers__
```

Most of the time, the two methods agree. [a] The materials, the labor, and the variable overhead [a1] go in the sled, [a2] both ways. [c] The selling costs and the office [c1] are expensed right away, [c2] both ways. [ti1] They disagree about one line. [b] It's the [b0] fixed cost of the factory, like the rent, and the supervisors. [b1] Absorption costing puts it [b1b] in the sled. [b2] Variable costing [b2b] expenses it now. [why] Why? Think about [ti2] the rent. [d1] Absorption costing says that without a factory, you can't make a sled. [d2] So each one [d2b] absorbs a piece of it. [d3] Variable costing says that the rent comes due, if you make a sled or not. [d4] So it's [d4b] an expense of the year. [gap] You can't just pick the one that you like. [g1] For the statements that go to investors, GAAP [g1b] requires absorption costing. [g2] Variable costing is [g2b] only for managers, inside the company.

## What one sled costs (unit)

```screen
# What does __@ti1 one sled__ cost?
table Absorption costing | Year 1 | Year 2
- @m Sleds made | __@m1 10,000__ | __@m2 15,000__
- @f Fixed overhead, __@f0 $120,000 ÷ sleds__ | __@f1 $12__ | __@f2 $8__
- @a Variable costs | __@a1 20__ | __@a2 20__
- (total) @c One sled | ((@c1=black $32)) | ((@c2=black $28))
--- @yr
# Nothing got better. Bear Co. __@ti2* only made more__
columns h=430 $ stacked max=34
- (legend) gray Variable cost
- (legend) green Fixed overhead
- @y1 Year 1 | 20 | __@y1b 12__
- @y2 Year 2 | 20 | __@y2b 8__
text @v Variable costing: a sled costs __@v2 $20 in both years__
```

So what does [ti1] one sled cost? [m] In Year 1, Bear made [m1] 10,000. In Year 2, it still sold 10,000, but it made [m2] 15,000. [f] The factory's fixed overhead was $120,000 in both years, and you [f0] divide it by the sleds. In Year 1, each one takes [f1] $12. In Year 2, it's only [f2] $8. [a] The variable costs are [a1] [a2] $20 both times. [c] So with absorption costing, a sled costs [c1] $32, and then [c2] $28. [yr] Did Bear get any better at making sleds? Look at the two years. [y1] The green part is the overhead. It was [y1b] $12, [y2] and then [y2b] $8. But that's the same rent, spread over more sleds. So nothing got better. Bear [ti2] only made more. [v] And with variable costing, a sled costs [v2] $20 in both years, because there's nothing to spread.

## Inside the warehouse (sleds)

```screen
# In Year 2, __@ti1 5,000 sleds were not sold__
stack @s0 max=15 Sleds made in Year 2: __@s0b 15,000__
- @s1 gray 10 __@s1b 10,000__ ;; Sold
- @s2 green 5 __@s2b 5,000__ ;; Still in the warehouse
stack @t0 max=15 Fixed overhead, at $8 a sled: __@t0b $120,000__
- @t1 gray 10 __@t1b $80,000__ ;; In cost of goods sold
- @t2 green 5 ((@t2b $40,000)) ;; In inventory
--- @wh
# A third of the overhead __@ti2 is not an expense yet__
[left 36]
image ski-warehouse 1:1 w=430
[right]
list plain
- @w1 $40,000 of rent and supervisors, __@w1b* on the balance sheet__
- @w2 It is an expense __@w2b when the sleds are sold__
- @w3 So this year, income is __@w3b* $40,000 higher__
```

Now follow that $120,000 through Year 2. [s0] Bear made [s0b] 15,000 sleds. [s1] [s1b] 10,000 of them were sold, [s2] and [s2b] 5,000 [ti1] are still in the warehouse. [t0] Each one is holding $8 of the [t0b] $120,000. [t1] So the sleds that were sold took [t1b] $80,000 with them, to cost of goods sold. [t2] And the ones in the warehouse are holding [t2b] $40,000. [wh] Think about what that means. [w1] It's rent, and supervisors, sitting [w1b] on the balance sheet as inventory. [ti2] It isn't an expense yet. [w2] It'll be one [w2b] when the sleds are sold. [w3] So this year, income is [w3b] $40,000 higher, and there's our $40,000.

## Two statements for Year 2 (statements)

```screen
# Year 2 with __@ti1 absorption costing__
[left 58]
statement Bear Co. | Year 2
- @a1 Sales | __@a1b $500,000__
- @a2 Cost of goods sold | __@a2b (280,000)__
- (total) @a3 Gross margin | __@a3b $220,000__
- @a4 Selling and office | __@a4b (50,000)__
- (double) @a5 Income | ((@a5b $170,000))
[right]
cap One sled: $28
eq @a2 10,000 sold × $28
eq @a2 = $280,000
--- @var
# The same year with __@ti2 variable costing__
[left 58]
statement Bear Co. | Year 2
- @v1 Sales | __@v1b $500,000__
- @v2 Variable costs | __@v2b (200,000)__
- (total) @v3 Contribution margin | __@v3b $300,000__
- @v4 Fixed factory overhead | __@v4b (120,000)__
- @v5 Selling and office | __@v5b (50,000)__
- (double) @v6 Income | ((@v6b $130,000))
[right]
cap One sled: $20
eq @v2 10,000 sold × $20
eq @v2 = $200,000
text @v7 __@v7b Same as Year 1__
--- @com
# Careful: what about __@ti3=yellow a sales commission__?
table If each sale paid a commission | Answer
- (v) @x1 Is it a variable cost? | @x1b Yes: take it off __@x1c before contribution margin__
- (x) @x2 Is it part of a sled's cost? | @x2b __@x2c=yellow No, by either method__: it is a selling cost
```

Here's the whole year, both ways. First, [ti1] absorption costing. [a1] Sales are [a1b] $500,000. [a2] Cost of goods sold is 10,000 sleds, at $28, [a2b] or $280,000. [a3] That leaves a gross margin of [a3b] $220,000. [a4] Take off [a4b] $50,000 for selling and the office, [a5] and income is [a5b] $170,000. [var] Now [ti2] variable costing. [v1] It starts with [v1b] the same sales. [v2] But first, it takes off only the variable costs. That's $20 a sled, [v2b] or $200,000. [v3] What's left is the contribution margin, [v3b] $300,000. [v4] Next comes all of the fixed overhead, [v4b] the whole $120,000. [v5] Then [v5b] the office, [v6] and income is [v6b] $130,000. [v7] That's [v7b] the same as in Year 1, and it should be, because Bear sold the same number of sleds. [com] Be careful with one thing, [ti3] a sales commission. Bear doesn't pay one, but many companies do. [x1] It's a variable cost, [x1b] so it comes off [x1c] before the contribution margin. [x2] But it's never part of what a sled costs, [x2b] [x2c] by either method, because it's a selling cost.

## The one-line answer (rule)

```screen
# The gap is __@ti1* the overhead that moved into inventory__
[left 46]
image inventory-buildup 1:1 w=520
[right]
eq @e1 5,000 more sleds in inventory
eq @e2 × $8 of fixed overhead
eq @e3 = ((@e3b **$40,000**))
--- @cmp
# So ask __@ti2 what happened to the inventory__
table What did the company do? | Inventory | Higher income
- @r1 It made more than it sold | __@r1b Goes up__ | __@r1c* Absorption__
- @r2 It sold more than it made | __@r2b Goes down__ | __@r2c* Variable__
- @r3 It made what it sold | __@r3b No change__ | __@r3c* The same__
```

You don't have to write two statements every time. The gap is only [ti1] the overhead that moved into inventory. [e1] Inventory went up by 5,000 sleds. [e2] Each one is holding $8 of fixed overhead. [e3] So absorption income is [e3b] $40,000 higher. That's all. [cmp] And to know which one is higher, ask [ti2] what happened to the inventory. [r1] If a company makes more than it sells, [r1b] inventory goes up, and [r1c] absorption income is higher. [r2] If it sells more than it makes, [r2b] inventory goes down. The old overhead comes back out, and [r2c] variable income is higher. [r3] And if it makes just what it sells, [r3b] nothing moves, and the two are [r3c] the same. That was Year 1.

## Year 3: the sleds come out (third)

```screen
# Year 3: __@ti1 a snowy winter__ empties the warehouse
[left 36]
image ski-shop 1:1 w=430
[right]
table Bear Co., Year 3 | Sleds
- @a Made, with $12 of overhead each | __@a2 10,000__
- @b From last year, with $8 each | __@b2 5,000__
- (total) @c Sold | __@c2 15,000__
--- @old
# Which overhead __@ti2 comes back out__?
table The 5,000 sleds from the warehouse | Overhead
- (v) @o1 They were holding __@o1b* last year's $8__ | ((@o1c $40,000))
- (x) @o2 __@o2b=yellow This year's $12__ was never in them | __@o2c=yellow $60,000__
--- @ans
# So absorption income is __@ti3 lower this time__
table Year 3 | Income
- @n1 Variable costing | __@n1b $280,000__
- @n2 Old overhead that came out | __@n2b (40,000)__
- (total) @n3 Absorption costing | ((@n3b $240,000))
```

Now go on to Year 3, and work it out with me. It's [ti1] a snowy winter. [a] Bear goes back to making [a2] 10,000 sleds, so each one takes $12 of overhead again. [b] But it also has [b2] 5,000 sleds from last year, [c] and it sells all [c2] 15,000. So inventory goes down, and some overhead [old] [ti2] comes back out. How much? [o1] Those sleds were made last year, so they were holding [o1b] last year's $8. That's [o1c] $40,000. [o2] The mistake is to use [o2b] this year's $12. [o2c] That gives you $60,000, and it was never in those sleds. [ans] Now you can go from one income to the other. [n1] With variable costing, income is [n1b] $280,000. [n2] Take off [n2b] the $40,000 that came out, [n3] and with absorption costing, it's [n3b] $240,000. So [ti3] absorption income is the lower one this time.

## Three years together (years)

```screen
# The profit was only __@ti1* moved from year to year__
columns h=400 $ max=300
- (legend) green Absorption
- (legend) gray Variable
- @y1 Year 1 | 130 | 130
- @y2 Year 2 | ((@y2b 170)) | 130
- @y3 Year 3 | 240 | ((@y3b=black 280))
text @tot In thousands. Each method adds up to __@tot2 $540,000__
--- @cash
# But the sleds __@ti2=yellow were not free__
[left 36]
image slow-moving-stock 1:1 w=430
[right]
list plain
- @k1 5,000 × $20 = ((@k1b=black $100,000)) spent in Year 2
- @k2 Nobody had __@k2b ordered those sleds__
- @k3 Pay managers for absorption income, and you pay them __@k3b=yellow to fill the warehouse__
- @k4 Variable income moves __@k4b* only when sales do__
```

Put the three years next to each other. [y1] In Year 1, they're the same. [y2] In Year 2, absorption is [y2b] ahead by $40,000. [y3] In Year 3, [y3b] variable is ahead by the same $40,000. [tot] And over all three, both add up to [tot2] $540,000. So building inventory didn't make any money. It only [ti1] moved some profit from Year 3 into Year 2. [cash] And it [ti2] wasn't free. [k1] Bear spent [k1b] $100,000 in Year 2 [k2] on sleds that nobody had [k2b] ordered. [k3] So if you pay managers for absorption income, you're paying them [k3b] to fill the warehouse. That's why many companies judge them on variable income. [k4] If prices and costs stay the same, it moves [k4b] only when sales do.

## A very slow year (normal)

```screen
# Year 4: __@ti1 a strike__ closes the factory
[left 36]
image strike 1:1 w=430
[right]
table Bear Co., Year 4 | Amount
- @a Sleds made | __@a2 5,000__
- @b What it makes in a normal year | __@b2 10,000__
- @c Fixed factory overhead | __@c2 $120,000__
--- @rate
# GAAP uses __@ti2* normal capacity__, not the bad year
table Divide $120,000 by... | Overhead in each sled
- (x) @d1 The __@d1b=yellow 5,000 it made__ | __@d1c=yellow $24__
- (v) @d2 Its normal capacity, __@d2b* 10,000__ | ((@d2c $12))
--- @out
# The strike goes __@ti3 into this year's expense__
stack @s0 max=120 Fixed overhead in Year 4: __@s0b $120,000__
- @s1 gray 60 __@s1b $60,000__ ;; In the sleds: 5,000 × $12
- @s2 green 60 ((@s2b $60,000)) ;; Expensed at once
text @s3 It does not matter __@s3b how many are sold__
--- @big
# In a very big year, __@ti4 each sled takes less__
table Year 2: 15,000 sleds made | In the sleds
- (x) @g1 At the normal __@g1b $12__ | @g1c $180,000, __@g1d=yellow more than it spent__
- (v) @g2 At __@g2b* $8__ | @g2c $120,000, __@g2d* what it spent__
```

What about a very bad year? Say that in Year 4, [ti1] a strike closes the factory for months. [a] Bear makes only [a2] 5,000 sleds. [b] In a normal year, it makes [b2] 10,000. [c] But the overhead is still [c2] $120,000. [rate] [d1] Divide that by [d1b] the 5,000, and each sled takes [d1c] $24. That would hide the strike in the inventory, so GAAP doesn't allow it. [d2] You use [ti2] normal capacity, which is what the factory makes in an ordinary year. That's [d2b] 10,000 sleds, [d2c] or $12 each. [out] So where does the rest go? [s0] There's [s0b] $120,000 to place. [s1] The 5,000 sleds take [s1b] $60,000. [s2] The other [s2b] $60,000 is [ti3] an expense of this year, [s3] and it doesn't matter [s3b] how many of the sleds are sold. [big] So why did we use $8 in Year 2, when Bear made 15,000? Because in a very big year, [ti4] each sled takes less. [g1] At the normal [g1b] $12, the sleds would hold [g1c] $180,000. That's [g1d] more than the factory cost. [g2] At [g2b] $8, they hold [g2c] the $120,000 that Bear [g2d] really spent.

## Before you answer (recap)

```screen
# Ask __@ti1 what happened to the inventory__
recap
- @r1 :factory: One difference | @r1b __@r1c* Fixed factory overhead__
- @r2 :trending-up: Inventory goes up | @r2b __@r2c* Absorption__ is higher
- @r3 :trending-down: Inventory goes down | @r3b __@r3c* Variable__ is higher
- @r4 :divide: The gap | @r4b Change in units × __@r4c* overhead in each__
- @r5 :store: Selling costs | @r5b __@r5c* Never in inventory__
```

So here's what to remember. [r1] The two methods treat only one cost differently, [r1b] and it's [r1c] fixed factory overhead. Then ask [ti1] what happened to the inventory. [r2] When it goes up, [r2b] [r2c] absorption income is higher. [r3] When it goes down, [r3b] [r3c] variable income is. [r4] The gap [r4b] is the change in units, times the fixed overhead [r4c] in each one. [r5] And selling costs [r5b] are [r5c] never in inventory, under either method.

## Where to go next (outro)

[links] So the next time a profit goes up and sales don't, go and look in the warehouse. [next] In the next video, a company misses its budget, and we'll find out if it sold too few, or spent too much.
