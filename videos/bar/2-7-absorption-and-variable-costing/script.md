---
number: 2.7
title: A profit made by // building inventory
subtitle: Nothing sold better, and income still went up
bear: piggy
question: MCQ-BAR-00117
---

## Where did it come from? (hook)

```screen
# Nothing changed but the profit
[left 42]
image ski-warehouse 1:1 w=440
[right]
table  | Year 1 | Year 2
- @a Sleds sold | 10,000 | 10,000
- @b Price | $50 | $50
- @c Fixed costs | $170,000 | $170,000
- (total) @d Income | $130,000 | $170,000
```

Bear Co. makes sleds. [a] It sold 10,000 of them in Year 1, and 10,000 more in Year 2. [b] The price didn't change. The wood and the labor didn't cost any less, [c] and the fixed costs were exactly the same. [d] But income went from $130,000 to $170,000. The plant manager got a bonus for it. Nobody lied, and nobody broke a rule. [title] In this video, we'll find that extra $40,000. It's sitting in a warehouse.

## One cost, two homes (homes)

```screen
# The two methods disagree about one cost
table  | Absorption costing | Variable costing
- @a Materials, labor, variable overhead | In the sled | In the sled
- (hl) @b Fixed factory overhead | @b2 In the sled | @b3 Expensed now
- @c Selling and office costs | Expensed now | Expensed now
note @d For investors, GAAP requires absorption costing ;; Variable costing is only for use inside the company
```

There are two ways to say what a sled costs. [a] Both of them count the materials, the labor, and the variable overhead. [c] And neither one counts the selling costs or the office. Those are period costs, so they're expensed right away. [b] The whole argument is about one line. It's the fixed cost of the factory, like the rent and the supervisors. [b2] Absorption costing says that you can't make a sled without a factory, so each sled absorbs a piece of it. [b3] Variable costing says that the rent comes due whether you make a sled or not, so it's an expense of the year. [d] For the financial statements that go outside, GAAP requires absorption costing. Variable costing is for managers.

## What one sled costs (unit)

```screen
# Make more sleds, and each one costs less
[left 68]
columns h=430 $ stacked max=34
- (legend) gray Variable cost
- (legend) green Fixed factory overhead
- @y1 Year 1, 10,000 made | 20 | 12
- @y2 Year 2, 15,000 made | 20 | 8
text @v Under variable costing, a sled costs **$20** in both years
[right]
image factory 1:1 w=380
```

So what does one sled cost? The variable costs are $20. The factory's fixed overhead is $120,000 a year. [y1] In Year 1, Bear made 10,000 sleds, so each one absorbed $12, and it cost $32. In Year 2, Bear still sold 10,000. [y2] But it made 15,000. The same $120,000 got spread over more sleds, so each one took only $8, and it cost $28. Did Bear get any better at making sleds? No. It just made more of them. [v] With variable costing, a sled is $20 in both years. There's nothing to spread.

## Inside the warehouse (sleds)

```screen
# A third of the factory's cost isn't an expense yet
svg h=500
<building x="980" y="10" width="700" height="330" green="s3" />
<g data-at="s1" data-fx="fade"><icon name="package" x="106" y="116" size="100" /><icon name="package" x="228" y="116" size="100" /><icon name="package" x="350" y="116" size="100" /><icon name="package" x="472" y="116" size="100" /><icon name="package" x="594" y="116" size="100" /><icon name="package" x="106" y="236" size="100" /><icon name="package" x="228" y="236" size="100" /><icon name="package" x="350" y="236" size="100" /><icon name="package" x="472" y="236" size="100" /><icon name="package" x="594" y="236" size="100" /><text x="56" y="410" font-weight="500">10,000 sleds, sold</text><text x="56" y="458" class="ax">$80,000 is in cost of goods sold</text></g>
<g data-at="s2" data-fx="fade"><icon name="package" x="1086" y="236" size="100" /><icon name="package" x="1208" y="236" size="100" /><icon name="package" x="1330" y="236" size="100" /><icon name="package" x="1452" y="236" size="100" /><icon name="package" x="1574" y="236" size="100" /><text x="980" y="410" font-weight="500">5,000 sleds, still here</text></g>
<g data-at="s3" data-fx="fade"><text x="980" y="458" class="ax">$40,000 is in inventory</text></g>
```

Now follow that $120,000 through Year 2. Each box here is 1,000 sleds. [s1] The 10,000 that were sold took $8 each with them. That's $80,000, and it went to cost of goods sold. [s2] The other 5,000 are still in the warehouse, [s3] and each of those is holding $8, too. That's $40,000 of rent and supervisors, sitting on the balance sheet as inventory. It'll be an expense someday, when the sleds are sold. But it isn't one this year. And there's our $40,000.

## Two statements for Year 2 (statements)

```screen
# The same year, told two ways
[left 50]
statement Absorption | Year 2
- @a1 Sales | $500,000
- @a2 Cost of goods sold | (280,000)
- (total) @a3 Gross margin | $220,000
- @a4 Selling and office | (50,000)
- (double) @a5 Income | $170,000
[right]
statement Variable | Year 2
- @v1 Sales | $500,000
- @v2 Variable costs | (200,000)
- (total) @v3 Contribution margin | $300,000
- (hl) @v4 Fixed factory overhead | (120,000)
- @v5 Selling and office | (50,000)
- (double) @v6 Income | $130,000
```

Here's the whole year, both ways. [a1] With absorption costing, sales are $500,000. [a2] Cost of goods sold is 10,000 sleds, at $28. [a3] That leaves a gross margin of $220,000. [a4] Take off the selling and office costs, [a5] and income is $170,000. [v1] Variable costing starts with the same sales. [v2] It takes off only the variable costs first, at $20 a sled, [v3] and that's the contribution margin. [v4] Then all of the factory's fixed overhead, the whole $120,000. [v5] Then the office, [v6] and income is $130,000, the same as in Year 1. That makes sense, because Bear sold the same number of sleds.

## The one-line answer (rule)

```screen
# The gap is the overhead that moved in or out
[left 70]
eq @e1 5,000 more sleds in inventory | @e2 × $8 | @e3 **= $40,000**
table Compare | Inventory | Higher income
- @r1 Made more than it sold | Goes up | Absorption
- @r2 Sold more than it made | Goes down | Variable
- @r3 Made what it sold | No change | The same
[right]
image eoq-order-cycle 1:1 w=360
```

You don't need to write two statements every time. Look at what happened to the inventory. [e1] It went up by 5,000 sleds, [e2] and each one is holding $8 of fixed overhead. [e3] So absorption income is $40,000 higher. That's the whole difference. [r1] If a company makes more than it sells, some of the overhead goes into inventory, and absorption income is higher. [r2] If it sells more than it makes, the old overhead comes back out, and absorption income is lower. [r3] And if it sells just what it makes, the two are the same. That was Year 1.

## Your turn: Year 3 (try)

```screen
# Year 3: the warehouse empties out
[left 58]
table tight Bear Co., Year 3 | Amount
- @t1 Sleds made, at $12 | 10,000
- @t2 Sleds sold | 15,000
- @t3 Income, variable costing | $280,000
- @t4! Old overhead, 5,000 × $8 | (40,000)
- (total) @t5! Income, absorption costing | $240,000
[right]
countdown Find the absorption income
image warehouse 1:1 w=290
```

Now it's your turn. In Year 3, Bear goes back to making 10,000 sleds, [t1] so each one gets $12 of overhead again. [t2] But it's a snowy winter, and it sells 15,000. That's everything it made, and everything in the warehouse. [t3] With variable costing, income is $280,000. What is it with absorption costing? [stop] Stop the video here, and work it out. [pause 8] Inventory went down, so absorption is lower. By how much? 5,000 sleds came out. [t4] But those are last year's sleds, and they were holding last year's $8. So it's $40,000, [t5] and income is $240,000. If you took off $60,000, you used $12. That's this year's rate, and it was never in those sleds.

## Three years together (years)

```screen
# The profit was only moved
columns h=380 $ max=300
- (legend) green Absorption
- (legend) gray Variable
- @y1 Year 1 | 130 | 130
- @y2 Year 2 | 170 | 130
- @y3 Year 3 | 240 | 280
[left 50]
note @tot Each adds up to $540,000 ;; The chart is in thousands
[right]
note @cash Year 2 had a real cost ;; 5,000 × $20 to build unsold sleds
```

Put the three years next to each other. [y1] The same in Year 1. [y2] Absorption is ahead by $40,000 in Year 2, [y3] and behind by $40,000 in Year 3. [tot] Over all three, both come to $540,000. So building inventory didn't make any money. It borrowed some from Year 3. [cash] And it wasn't free. Bear spent another $100,000 to build sleds that nobody had ordered. So if you pay managers for absorption income, you're paying them to fill the warehouse. That's why a lot of companies judge them on variable costing income. It moves only when sales do.

## A very slow year (normal)

```screen
# A slow year can't make a sled worth more
stack @s0 max=120 Fixed factory overhead, $120,000
- @s1 green 60 $60,000 ;; In the sleds: 5,000 × $12
- @s2 dark 60 $60,000 ;; Expensed at once
[left 50]
note @n1 Normal capacity ;; 10,000 sleds, so $12 each
[right]
note @n2 Not $24 a sled ;; $120,000 ÷ 5,000
image factory-machine 1:1 w=310
```

What about a bad year? Say that in Year 4, a strike closes the factory for months, and Bear makes only 5,000 sleds. [s0] The overhead is still $120,000. [n2] Divide it by 5,000, and each sled would take on $24 of it, twice what it took on in Year 3. That would hide the strike in the inventory. So GAAP doesn't allow it. [n1] You use the plant's normal capacity, which is what it makes in an ordinary year. For Bear, that's 10,000 sleds, or $12 each. [s1] So the 5,000 sleds take $60,000, [s2] and the other $60,000 is an expense of the year, no matter how many of the sleds are sold.

## Before you answer (recap)

```screen
# Ask what happened to the inventory
recap
- @r1 The one difference | @r1b Fixed factory overhead
- @r2 Inventory goes up | @r2b Absorption income is higher
- @r3 Inventory goes down | @r3b Variable income is higher
- @r4 The gap | @r4b Change in units × overhead per unit
- @r5 Selling and office | @r5b Expensed at once, both ways
```

So here's what to remember. [r1] There's only one cost that they treat differently, [r1b] and it's fixed factory overhead. [r2] When inventory goes up, [r2b] absorption income is higher. [r3] When it goes down, [r3b] variable income is. [r4] The gap [r4b] is the change in units, times the fixed overhead in each one. [r5] And selling costs [r5b] never go into inventory, under either method.

## One from the book (question)

Here's one from the book. The managers at Grizzly Industries are judged on absorption income, and you're looking for something that raises it, but leaves variable costing income alone. So the action has to do something to inventory. A real saving would show up in both. [stop] Stop the video here, and work it out. [pause 8]

## The answer (answer)

```screen
# Which one moves only one of the two?
[left 48]
table  | Absorption | Variable
- @a Build | Up | Same
- @b Upkeep | Up | Up
- @c Selling | Up | Up
- @d Use up | Down | Same
[right]
answers
- @ok Producing more units than it sells
- @x1 Cutting fixed factory maintenance ;; Both see the saving
- @x2 Lowering sales commissions per unit ;; Both see the saving
- @x3 Drawing down inventory instead of producing ;; The wrong way
```

[a] If the plant makes more than it sells, part of the year's overhead goes into inventory. Absorption income goes up, and variable costing income doesn't move. [ok] That's the answer, and it's just what Bear's manager did. [b] If Grizzly cuts the maintenance, that's real money, [x1] so both of them go up. [c] Lower commissions are a real saving, too, [x2] and commissions are a period cost either way. [d] And if it sells what's in the warehouse and doesn't make any more, the old overhead comes out. [x3] So absorption income goes down, not up.

## Where to go next (outro)

So the next time a profit goes up and sales don't, go and look in the warehouse. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, a company misses its budget, and we'll find out if it sold too few, or spent too much. [date] See you there.
