---
number: 5.5
title: Two queries, one question: // pick the right one
subtitle: Six pairs that look almost the same, and how to tell them apart
bear: idea
spoken: shine
links: SQL Joins and Query Review: the chapter, its practice questions, and a simulation
---

## Almost the same (hook)

```screen
# One question: __@q what didn't sell in Year 2__?
[left 50]
code The first query
- (hl@tb) FROM Products AS p
- (hl@tb) LEFT JOIN Sales AS s
- (hl@jn) > ON p.ProductID = s.ProductID
- (hl@y1) WHERE s.FiscalYear = 2
- > AND s.SaleID IS NULL
text @r1! It gives you __@r1b=yellow* nothing__
[right]
code The second query
- (hl@tb) FROM Products AS p
- (hl@tb) LEFT JOIN Sales AS s
- (hl@jn) > ON p.ProductID = s.ProductID
- (hl@y2) > AND s.FiscalYear = 2
- WHERE s.SaleID IS NULL
text @r2! It gives you __@r2b* the list__
```

Here are two {SQL|sequel} queries. They ask for [q] the products that a store didn't sell in Year 2. They read [tb] the same two tables, and they have [jn] the same join and the same conditions. Only one thing is different. [y1] In the first one, the year is in the {WHERE|where} line. [y2] In the second one, it's part of the join. That's all. But [r1] the first one gives you [r1b] nothing, whatever the store sold. [r2] The second one gives you [r2b] the list. [title] In this video, we'll look at six pairs of queries that are almost the same, and each time, we'll pick the one that answers the question.

## Eight sales at Moon Bear (shop)

```screen
# An audit of sales __@ti1 at a camping store__
[left 42]
image gear-shop 1:1 w=520
[right]
text @who You work in __@who2 internal audit__ // at Moon Bear Outdoors
list
- @big The real tables have __@big2 thousands of rows__
- (v@few) @few So start with __@few2* a few that you can check by eye__
--- @prod
# Six products, and __@ti2=yellow three to watch__
table Product | <Name | Cost | <Status
- @prod 10 | <Tent | $150 | <Active
- @prod 20 | <Kayak | 900 | <Active
- @prod 30 | <__@bt=yellow Boots__ | __@bt2=yellow* 0__ | <Active
- @prod 40 | <__@la=yellow Lantern__ | 10 | <__@la2=yellow* Discontinued__
- @prod 50 | <Sled | 40 | <Active
- @prod 60 | <__@sk=yellow Skis__ | __@sk2=yellow* NULL__ | <Active
--- @sale
# Eight sales, and __@ti3=yellow three that look odd__
table tight Sale | Receipt | <Product | Year | Amount
- @sale __@s1=yellow 1__ | 101 | <50 Sled | __@s1b=yellow* 1__ | $600
- @sale 2 | 102 | <10 Tent | 2 | 5,000
- @sale 3 | 103 | <10 Tent | 2 | 7,000
- @sale 4 | 103 | <40 Lantern | 2 | 200
- @sale __@s5=yellow 5__ | 104 | <__@s5b=yellow* 30 Boots__ | 2 | 800
- @sale __@s5=yellow 6__ | 104 | <__@s5b=yellow* 30 Boots__ | 2 | 800
- @sale 7 | 105 | <20 Kayak | 2 | 15,000
- @sale __@s8=yellow 8__ | 106 | <__@s8b=yellow* 77__ | 2 | 900
```

Say that you work [who] in [who2] internal audit at Moon Bear Outdoors, [ti1] which sells camping gear. [big] Its real tables have [big2] thousands of rows. [few] So let's practice on [few2] a few that we can check by eye. [prod] Here's the Products table, and there are [ti2] three things to notice. [bt] The boots have a cost of [bt2] zero. [la] The lantern is [la2] discontinued, so the store shouldn't be selling it anymore. [sk] And the skis have no cost at all, which {SQL|sequel} calls [sk2] {NULL|null}. [sale] Now here's the Sales table. One row is one product on one receipt. [s1] The sled was sold in [s1b] Year 1, and everything else is from Year 2. [s5] Sales 5 and 6 are [s5b] the same boots on the same receipt. [s8] And sale 8 is for [s8b] product 77, which isn't in the Products table. [ti3] Good. We know what's in here, so we'll know when a query is wrong.

## What is one row of the answer? (row)

```screen
# First, picture __@ti1 one row of the answer__
table The question | <One row is
- @a Which single sales were over $10,000? | <__@a2* A sale__
- @b Which products sold more than $10,000 in all? | <__@b2* A product__
- @c Which products were charged twice on a receipt? | <__@c2* A product on a receipt__
text @so! That tells you __@so2* whether to group, and by what__
```

Before you read a query, read the question, and picture [ti1] one row of the answer. [a] Which single sales were over $10,000? One row of that is [a2] a sale. [b] Which products sold more than $10,000 in all? One row is [b2] a product. [c] Which products were charged twice on a receipt? Now one row is [c2] a product on a receipt. [so] So you already know [so2] whether the query has to group anything, and by what.

## One sale, or the total (totals)

```screen
# For single sales, __@ti1 test each row__
[left 56]
code
- @w SELECT SaleID, ProductID, Amount
- @w FROM Sales
- @w WHERE FiscalYear = 2
- (hl@w2) > AND Amount > 10000
[right]
image kayak-shop 1:1 w=420
text @wr Sale 7, the kayak: ((@wr2 $15,000))
--- @h
# For a product's total, __@ti2 test the group__
[left 56]
code
- @h SELECT ProductID, SUM(Amount)
- @h FROM Sales
- @h WHERE FiscalYear = 2
- (hl@h1) GROUP BY ProductID
- (hl@h2) HAVING SUM(Amount) > 10000
[right]
table tight What comes back | Total
- @k1 Kayak | $15,000
- @t1 Tent | ((@t2 12,000))
--- @mix
# The tents have __@ti3=yellow no single sale over $10,000__
svg h=400
<text data-at="m2" data-fx="fade" x="0" y="76">Sale 2</text>
<bar x="200" y="38" width="393" height="58" class="gray" data-at="m2" data-fx="grow" />
<text data-at="m2+0.3" data-fx="fade" x="617.3333333333333" y="80" ring="m2b=black">$5,000</text>
<text data-at="m3" data-fx="fade" x="0" y="176">Sale 3</text>
<bar x="200" y="138" width="551" height="58" class="gray" data-at="m3" data-fx="grow" />
<text data-at="m3+0.3" data-fx="fade" x="774.6666666666666" y="180" ring="m3b=black">$7,000</text>
<text data-at="m4!" data-fx="fade" x="0" y="306" font-weight="500">Together</text>
<bar x="200" y="268" width="944" height="58" class="green" data-at="m4!" data-fx="grow" />
<text data-at="m4!" data-fx="fade" x="1168.0" y="310" ring="m4b">$12,000</text>
<path data-at="ten" data-fx="fade" d="M987 20V350" stroke="var(--text)" stroke-width="4" stroke-dasharray="12 9" />
<text data-at="ten" data-fx="fade" x="986.6666666666666" y="394" text-anchor="middle" hl="ten2">$10,000</text>
text @lose! Use the first query, and __@lose2=yellow* they're gone__
```

Take the first two together, because they both have $10,000 in them. [w] This query looks at one sale at a time. [w2] The amount is tested in {WHERE|where}, [ti1] row by row, [wr] and one sale comes back, the kayak, for [wr2] $15,000. [h] The other query [h1] groups the sales by product, adds them up, and then {HAVING|having} [h2] [ti2] tests each total. [k1] The kayak comes back again, [t1] and so do the tents, with [t2] $12,000. [mix] Look at why. [m2] There was one sale of tents for [m2b] $5,000, [m3] and one for [m3b] $7,000. [ten] [ti3] Neither one is over [ten2] $10,000, [m4] but together, they're [m4b] $12,000. [lose] So if somebody asks you about a product's total, and you run the first query, [lose2] the tents are gone, and nothing tells you.

## Charged twice (twice)

```screen
# Group by the receipt, and you get __@ti1=yellow one too many__
[left 52]
code
- @r SELECT Receipt, COUNT(*)
- @r FROM Sales
- (hl@r2) GROUP BY Receipt
- (hl@r3) HAVING COUNT(*) > 1
[right]
table tight Receipt | <What is on it
- @a 103 | <__@a2=yellow* A tent and a lantern__
- @b 104 | <__@b2* Boots, and boots again__
--- @fix
# Group by the receipt __@ti2 and the product__
[left 52]
code
- @fix SELECT Receipt, ProductID, COUNT(*)
- @fix FROM Sales
- (hl@f2) GROUP BY Receipt, ProductID
- @fix HAVING COUNT(*) > 1
[right]
image twin-claim-tickets 1:1 w=400
text @only Receipt 104, __@only2* the boots__
text @rev! $800 of sales __@rev2=yellow* that may not be real__
```

Next, the products that were charged twice. You group the rows, and [r] keep the groups with more than one. But group by what? [r2] This one groups by receipt, [r3] and it gives you two of them, 103 and 104. [a] Look at 103. It has [a2] a tent and a lantern on it. That's just a customer who bought two things. [b] On 104, it's [b2] the boots, twice. So you got the mistake, and [ti1] you got a good receipt along with it. [fix] Now remember what one row of the answer was: a product on a receipt. [f2] So group by [ti2] both of them. [only] Only [only2] the boots come back, [rev] and that's $800 of sales [rev2] that may not be real.

## The products nobody bought (none)

```screen
# A left join __@ti1 keeps every product__
[left 38]
image old-and-new-stock 1:1 w=460
[right]
list
- @why Nobody buys it, so the store __@why2=yellow may never get its money back__
- (v@lj) @lj Sold or not, __@lj2* the product stays__
- (v@nul) @nul With no sale to match, the sale's columns are __@nul2* NULL__
--- @first
# The first query wants __@ti2=yellow two things at once__
table After the join | <Is it Year 2? | <Is the sale NULL?
- @k1 Kayak, sold in Year 2 | <__@k1b* Yes__ | <__@k1c=yellow* No__
- @k2 Sled, sold in Year 1 | <__@k2b=yellow* No__ | <__@k2b+0.5=yellow* No__
- @k3 Skis, never sold | <__@k3c=yellow* Unknown__ | <__@k3b* Yes__
text @never! It needs yes and yes, and __@never2=yellow* no row ever has both__
--- @second
# So put the year __@ti3 in the join__
[left 52]
code
- FROM Products AS p
- LEFT JOIN Sales AS s
- > ON p.ProductID = s.ProductID
- (hl@on) > AND s.FiscalYear = 2
- WHERE s.SaleID IS NULL
[right]
image missing-invoice 1:1 w=400
text @on! Does it have __@on2* a sale in Year 2__?
--- @four
# WHERE keeps __@ti4 the two with no match__
svg h=440
<text class="ax" data-at="four" data-fx="fade" x="0" y="40">Product</text>
<text class="ax" data-at="four" data-fx="fade" x="760" y="40">Its sales in Year 2</text>
<text data-at="four" data-fx="fade" x="0" y="104">Tent</text>
<path data-at="four" data-fx="draw" d="M220 92H720" stroke="var(--line)" stroke-width="5" />
<text data-at="four" data-fx="fade" x="760" y="104">Sales 2 and 3</text>
<text data-at="four" data-fx="fade" x="0" y="166">Kayak</text>
<path data-at="four" data-fx="draw" d="M220 154H720" stroke="var(--line)" stroke-width="5" />
<text data-at="four" data-fx="fade" x="760" y="166">Sale 7</text>
<text data-at="four" data-fx="fade" x="0" y="228">Boots</text>
<path data-at="four" data-fx="draw" d="M220 216H720" stroke="var(--line)" stroke-width="5" />
<text data-at="four" data-fx="fade" x="760" y="228">Sales 5 and 6</text>
<text data-at="four" data-fx="fade" x="0" y="290">Lantern</text>
<path data-at="four" data-fx="draw" d="M220 278H720" stroke="var(--line)" stroke-width="5" />
<text data-at="four" data-fx="fade" x="760" y="290">Sale 4</text>
<text data-at="four" data-fx="fade" x="0" y="352" hl="wh*">Sled</text>
<text data-at="sl!" data-fx="fade" x="760" y="352" hl="slb*">NULL</text>
<text data-at="four" data-fx="fade" x="0" y="414" hl="wh*">Skis</text>
<text data-at="sl3!" data-fx="fade" x="760" y="414" hl="sl3b*">NULL</text>
<text class="ax" data-at="sl!" data-fx="fade" x="960" y="352">Its only sale was in Year 1</text>
<text class="ax" data-at="sl3!" data-fx="fade" x="960" y="414">Never sold</text>
```

Now back to the pair from the beginning. Which products didn't sell in Year 2? [why] An auditor cares about that, because if nobody buys something, the store [why2] may never get its money back. Both queries start with a left join. [lj] So every product [ti1] stays, [lj2] sold or not. [nul] And where there's no sale to match, the sale's columns are [nul2] {NULL|null}. [first] Now take the first query, and look at [ti2] the two things that it wants. [k1] The kayak was sold in Year 2, [k1b] so the year is right, [k1c] but the sale isn't {NULL|null}. [k2] The sled was sold in Year 1, [k2b] and that fails both. [k3] The skis were never sold, so the sale [k3b] is {NULL|null}. But then so is the year, and does {NULL|null} equal 2? [k3c] The database says that it doesn't know. [never] The query needs a yes in both, and [never2] no row can ever have that. [second] So [ti3] put the year in the join. [on] Now it's asking, does this product have [on2] a sale in Year 2? [four] These four do. [sl] The sled only has one from Year 1, so it gets [slb] {NULL|null}, [sl3] and so do [sl3b] the skis. [wh] The {WHERE|where} line keeps [ti4] those two, and that's the answer.

## The product that isn't there (orphan)

```screen
# To find what's missing, __@ti1 you have to keep it__
[left 50]
code With an inner join
- @i FROM Sales AS s
- (hl@i2) INNER JOIN Products AS p
- @i > ON s.ProductID = p.ProductID
- @i (hl@i5) WHERE p.ProductID IS NULL
text @i3! It gives you __@i4=yellow* nothing__
[right]
code With a left join
- @l FROM Sales AS s
- (hl@l2) LEFT JOIN Products AS p
- @l > ON s.ProductID = p.ProductID
- @l WHERE p.ProductID IS NULL
text @l3! It gives you __@l4* sale 8__, for ((@l5 $900))
--- @disc
# An inner join __@ti2 isn't always wrong__
[left 54]
code What did we sell after it was discontinued?
- @disc FROM Sales AS s
- (hl@d2) INNER JOIN Products AS p
- @disc > ON s.ProductID = p.ProductID
- @disc WHERE s.FiscalYear = 2
- (hl@d1) > AND p.Status = 'Discontinued'
[right]
image many-lamps 1:1 w=400
text @d3 Sale 4, the lantern: ((@d4 $200))
text @d5! Product 77 has __@d6* no status to test__
```

Now turn it around. Which sales are for a product that isn't in the Products table? [i] This query uses [i2] an inner join, so the first thing it does is drop every sale with no match. Then [i5] it goes looking for sales with no match. [i3] They're already gone, so you get [i4] nothing. [l] This one uses [l2] a left join. [ti1] It keeps them, [l3] and there's [l4] sale 8, for [l5] $900. Somebody has to find out what that was. [disc] But an inner join [ti2] isn't always wrong. Say that the question is, which discontinued products did we still sell in Year 2? [d1] You need the status, [d2] so you join to Products, [d3] and you get the lantern, for [d4] $200. [d5] Product 77 drops out, and that's fine, because it has [d6] no status to test. So here, the inner join does just what you want.

## Zero, or nothing at all (cost)

```screen
# Nothing __@ti1=yellow ever equals NULL__
[left 54]
code Which products have no cost?
- @e SELECT Name FROM Products
- (hl@e2) WHERE Cost = NULL
- @e > OR Cost = 0
[right]
table tight Product | Cost | <Found?
- @b Boots | 0 | <__@b2* Yes__
- @s Skis | NULL | <__@s2=yellow* Missed__
--- @is
# Ask whether it __@ti2 IS NULL__
[left 54]
code Which products have no cost?
- @is SELECT Name FROM Products
- (hl@is2) WHERE Cost IS NULL
- @is > OR Cost = 0
[right]
table tight Product | Cost | <Found?
- @is Boots | 0 | <Yes
- @is Skis | NULL | <__@is3* Yes__
text @why! With no cost, the profit looks __@why2=yellow* too high__
```

The next pair is about the products that have no cost, whether it's zero or {NULL|null}. [e] This query looks fine, and it runs. [b] It finds [b2] the boots, because their cost is zero. [s] But it [s2] misses the skis. [e2] It asks whether the cost equals {NULL|null}, and [ti1] nothing ever equals {NULL|null}, because {NULL|null} means that nobody knows. [is] So the other query [is2] asks it a different way: {IS NULL|is null}. [ti2] That's a yes for [is3] the skis, and now you have both. [why] And it matters, because if a product has no cost, its profit looks [why2] too high.

## Zero, or one (count)

```screen
# How many sales did __@ti1 each product__ have in Year 2?
[left 54]
code
- @cj SELECT p.Name, COUNT(...)
- @cj FROM Products AS p
- (hl@cj2) LEFT JOIN Sales AS s
- @cj > ON p.ProductID = s.ProductID
- @cj > AND s.FiscalYear = 2
- @cj GROUP BY p.Name
[right]
text Count what?
list
- @star COUNT(*) // counts __@star2* the rows__
- @col COUNT(s.SaleID) // counts __@col2* the sale numbers__
--- @c1
# The sled and the skis __@ti2=yellow still have a row__
table After the left join | Rows | COUNT(*) | COUNT(s.SaleID)
- @c1 Tent | 2 | 2 | 2
- @c1 Kayak | 1 | 1 | 1
- @c1 Boots | 2 | 2 | 2
- @c1 Lantern | 1 | 1 | 1
- @c2 Sled | __@c2b 1__ | __@k1=yellow* 1__ | __@j1* 0__
- @c2 Skis | __@c2b 1__ | __@k1=yellow* 1__ | __@j1* 0__
text @skip! Counting one column __@skip+0.3* skips NULL__
```

Here's the last pair. How many sales did [ti1] each product have in Year 2, with a zero for the ones that had none? [cj] You [cj2] left join the sales again, and then you count. But what do you count? [star] {COUNT(*)|Count star} counts [star2] the rows. [col] {COUNT(s.SaleID)|Count of sale ID} counts [col2] the sale numbers. [c1] For these four, you get the same thing either way. [c2] But look at the sled and the skis. They had no sales, and [ti2] the left join still gives each of them [c2b] one row. So if you count the rows, it says [k1] one sale, and that's wrong. Their sale numbers are {NULL|null}, and a count of one column [skip] skips {NULL|null}. So that one says [j1] zero, which is what you were asked for.

## Try it on a few rows (trial)

```screen
# Not one of them __@ti1=yellow gave you an error__
[left 38]
image two-lookalike-tools 1:1 w=460
[right]
table The wrong query | <What you got
- @w1 Year in WHERE | <__@w1b=yellow* Nothing__
- @w2 Inner join | <__@w2b=yellow* Nothing__
- @w3 Cost = NULL | <__@w3b=yellow* One product out of two__
- @w4 COUNT(*) | <__@w4b=yellow* A 1 that should be a 0__
text @eight! With eight sales, __@eight2* we could see the answer__
--- @odd
# Put __@ti2 the odd rows__ in a small test
[left 38]
image lab 1:1 w=460
[right]
list
- @o1 A product __@o1b with no sale__
- @o2 A sale __@o2b with no product__
- @o3 The same row, __@o3b twice__
- @o4 __@o4b A blank__
text @then! Work out the answer, __@then2* and then run the query__
```

Now look back at the queries that were wrong. [ti1] Not one of them gave you an error. [w1] One came back with [w1b] nothing, [w2] and so did [w2b] the inner join. That's easy to read as good news. [w3] One found [w3b] one product out of two. [w4] And one had [w4b] a 1 where there should be a zero. So how did we catch them? [eight] We had eight sales, and [eight2] we could see the answer. [odd] You can do that at work, too. Make a small test, and put [ti2] the odd rows in it. [o1] A product [o1b] with no sale. [o2] A sale [o2b] with no product. [o3] The same row [o3b] twice. [o4] And [o4b] a blank. [then] Work out the answer yourself, [then2] and then run the query, and see if it agrees.

## How to pick the right one (recap)

```screen
# Close __@ti1=yellow isn't the answer__
recap
- @r0 Two look alike | Find __@r0b* the one thing that's different__
- @r1 One row | A sale, a product, or __@r1b* a product on a receipt__
- @r2 A total | GROUP BY, then __@r2b* HAVING__
- @r3 No match | A left join, and __@r3b* IS NULL__
- @r4 A year, with a left join | __@r4b* In the join__, not in WHERE
- @r5 A count with zeros | Count __@r5b a column__, not the rows
```

So [r0] when two queries look almost the same, find [r0b] the one thing that's different. Then ask what it does to the rows. [r1] Picture one row of the answer, like [r1b] a product on a receipt. [r2] For a total, you group, and you test it in [r2b] {HAVING|having}. [r3] To find what has no match, you use a left join, and [r3b] {IS NULL|is null}. [r4] And when you do, the year goes [r4b] in the join. [r5] If you need the zeros, count [r5b] a column, and not the rows. And if the query is close, but it leaves out one row that you asked for, [ti1] it's the wrong query.

## Where to go next (outro)

[links] So the next time a query comes back empty, don't be too happy about it. Check that it could have found something. [next] In the next video, we'll leave the database, and draw how one invoice moves through a company, in three different ways.
