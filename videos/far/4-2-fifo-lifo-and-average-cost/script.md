---
number: 4.2
title: FIFO, LIFO, and average cost
subtitle: Same goods, five different answers
bear: lantern
voice: Reece
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## One lamp, three prices (hook)

```screen
# The same lamp, at __@ti1 three prices__
[left 42]
image lamp-shop 1:1 w=520
[right]
table Polar Co. paid | A lamp
- @jan In January | ((@jn $10))
- @mar In March | ((@mr $15))
- @oct In October | ((@oc $18))
big @q So __@q2* what did this one cost?__
text @q3 Three ways to answer: // __@q3+0.2 FIFO__, __@q4 LIFO__, and __@q5 average cost__
--- @krog
# Kroger's balance sheet shows __@ti2 two answers__
logo kroger
[left 34]
image supermarket 1:1 w=450
[right]
table January 28, 2023 |
- @kf By FIFO: first in, first out | ((@kf2=black $9.8 billion))
- @kr Less the LIFO reserve | ((@kr2=black ($2.2 billion)))
- @kl (total) By LIFO: last in, first out | ((@kl2 $7.6 billion))
small Rounded, from Kroger's Form 10-K for fiscal 2022
```

When you sell something, what it cost you becomes an expense. But what if you paid a [ti1] different price each time you bought it? Polar Co. sells desk lamps. [jan] It paid [jn] $10 for each one in January, [mar] and [mr] $15 in March, [oct] and [oc] $18 in October. They're all the same lamp. [q] So when one is sold, [q2] what did it cost? There are three ways to answer that: [q3] FIFO, [q4] LIFO, and [q5] average cost. [krog] And the answer can be worth billions. Kroger's balance sheet [ti2] shows two of them. In January 2023, [kf] its inventory was [kf2] $9.8 billion by one method, FIFO. [kr] Then it takes off [kr2] $2.2 billion, to get to another one, LIFO, [kl] and that's [kl2] $7.6 billion, for the same goods. [title] In this video, we'll follow Polar's lamps [pool] from the day it buys them. We'll cost them [fifo lifo] with FIFO, then LIFO, [average] then an average, and see [rise] what rising prices do to each. And then we'll see how the answers change [system perplifo moving] when a company updates its records at every sale.

## Where every dollar goes (pool)

```screen
# Polar Co. buys __@ti1 600 lamps__ in a year
svg h=400
<picture name="desk-lamp" x="95" y="190" width="190" height="190" data-at="p1" data-fx="fade" /><picture name="desk-lamp" x="363" y="190" width="190" height="190" data-at="p1+0.2" data-fx="fade" /><picture name="desk-lamp" x="631" y="190" width="190" height="190" data-at="p1+0.4" data-fx="fade" /><picture name="desk-lamp" x="899" y="190" width="190" height="190" data-at="p2" data-fx="fade" /><picture name="desk-lamp" x="1167" y="190" width="190" height="190" data-at="p2+0.2" data-fx="fade" /><picture name="desk-lamp" x="1435" y="190" width="190" height="190" data-at="p3" data-fx="fade" />
<path d="M0 222H726" data-at="p1" style="stroke:var(--quiet);stroke-width:3;fill:none" /><path d="M804 222H1262" data-at="p2" style="stroke:var(--quiet);stroke-width:3;fill:none" /><path d="M1340 222H1530" data-at="p3" style="stroke:var(--quiet);stroke-width:3;fill:none" />
<g data-at="p1"><text x="363" y="280" text-anchor="middle" font-weight="500">January</text><text x="363" y="334" text-anchor="middle" hl="p1b">300 at $10</text><text x="363" y="388" text-anchor="middle" hl="p1a">$3,000</text></g>
<g data-at="p2"><text x="1033" y="280" text-anchor="middle" font-weight="500">March</text><text x="1033" y="334" text-anchor="middle">200 at $15</text><text x="1033" y="388" text-anchor="middle" hl="p2a">$3,000</text></g>
<g data-at="p3"><text x="1435" y="280" text-anchor="middle" font-weight="500">October</text><text x="1435" y="334" text-anchor="middle">100 at $18</text><text x="1435" y="388" text-anchor="middle" hl="p3a">$1,800</text></g>
big @sum All 600 lamps cost __@sum2* $7,800__
--- @split
# It sells 400, and __@ti2 200 are left__
stack max=600 The 600 lamps
- @sold gray 400 400 sold ;; Their cost goes to __@sold2 cost of goods sold__
- @un green 200 200 left ;; Their cost stays in __@un2 inventory__
text @every Every dollar of __@sub the $7,800__ goes to __@every2* one place or the other__
--- @how
# So __@ti3 which dollars__ go where?
buckets h=230
- @spec ![painting] All different
  - @spec1 Track __@spec1b each one's own cost__
  - @spec2 __@spec2+0.2* Specific identification__
- @rule ![desk-lamp] All alike
  - @rule1 Pick a rule for the costs: // __@rule2* FIFO, LIFO, or an average__
  - @cfa This is __@cfa2* a cost flow assumption__
  - @flow The lamps can leave __@flow2 in any order__
```

[p1] In January, Polar buys [p1b] 300 lamps at $10. Each lamp in the picture stands for 100, so that's [p1a] $3,000. [p2] In March, it buys 200 more at $15, for [p2a] another $3,000. [p3] And in October, 100 at $18. That's [p3a] $1,800. [sum] So [ti1] all 600 lamps cost [sum2] $7,800. [split] During the year, it sells 400 of them, and [ti2] 200 are left. [sold] What the 400 cost goes to [sold2] cost of goods sold, on the income statement. [un] What the 200 cost stays in [un2] inventory, on the balance sheet. [every] Every dollar goes to [every2] one place or the other. So once you know one of them, you can [sub] subtract to get the other. [how] So [ti3] which dollars go where? [spec] If you sell paintings, no two are alike, [spec1] so you track [spec1b] what each one cost. [spec2] That's specific identification. [rule] But Polar's lamps are all alike, [rule1] so it picks a rule, [rule2] and that's FIFO, LIFO, or an average. [cfa] The exam calls that rule [cfa2] a cost flow assumption. [flow] It's only about the costs. The lamps themselves can leave [flow2] in any order.

## First in, first out (fifo)

```screen
# FIFO: __@ti1 the oldest costs__ go first
svg h=430
<text x="363" y="34" text-anchor="middle" hl="gj">January: 300</text><text x="1033" y="34" text-anchor="middle" hl="gm">March: 200</text><text x="1435" y="34" text-anchor="middle" hl="lo">October: 100</text>
<many picture="desk-lamp" count="6" across="6" x="0" y="64" size="190" step="268" gone="1 2 3 4" data-at="go" />
<text x="95" y="306" text-anchor="middle">$10</text><text x="363" y="306" text-anchor="middle">$10</text><text x="631" y="306" text-anchor="middle">$10</text><text x="899" y="306" text-anchor="middle">$15</text><text x="1167" y="306" text-anchor="middle">$15</text><text x="1435" y="306" text-anchor="middle">$18</text>
<g data-at="go"><path d="M0 340H994" style="stroke:var(--quiet);stroke-width:3;fill:none" /><text x="497" y="402" text-anchor="middle" font-weight="500" hl="g4">400 sold: the oldest</text></g>
<g data-at="stay"><path d="M1072 340H1530" style="stroke:var(--green);stroke-width:5;fill:none" /><text x="1301" y="402" text-anchor="middle" font-weight="500" hl="stay+0.4*">200 left: the newest</text></g>
--- @price
# Price __@ti2 the ones that are left__
[left 38]
svg w=600 h=330
<picture name="desk-lamp" x="140" y="250" width="250" height="250" data-at="l1" data-fx="fade" /><picture name="desk-lamp" x="440" y="250" width="250" height="250" data-at="l2" data-fx="fade" />
<g data-at="l1"><text x="140" y="310" text-anchor="middle" font-weight="500">$18</text></g><g data-at="l2"><text x="440" y="310" text-anchor="middle" font-weight="500">$15</text></g>
[right]
table Polar Co., FIFO |
- @l1 100 lamps at $18 | ((@l1b $1,800))
- @l2 100 lamps at $15 | ((@l2b 1,500))
- @ei (total) Ending inventory | ((@ei2 $3,300))
--- @sub
# Then __@ti3 subtract__
table Polar Co., FIFO |
- @sub+0.3 All 600 lamps | $7,800
- @sub2 Less the 200 that are left | (3,300)
- @cg (total) Cost of goods sold | ((@cg2 $4,500))
note @chk __@chk+0.4 Check it from the other side__ ;; 300 at $10, and 100 at $15: __@chk2* $4,500__
--- @land
# Where __@ti4 the two numbers__ go
[left 54]
statement Polar Co. ;; Income statement, Year 1 |
- @i1 __@i1+0.3 Sales__, 400 at $30 | $12,000
- @i2 __@i2b Cost of goods sold__ | (4,500)
- @i3 (total) __@i3+0.3 Gross profit__ | $7,500
[right]
statement Polar Co. ;; Balance sheet, December 31 |
- @i4 __@i4b* Inventory__ | $3,300
```

FIFO is first in, first out. [ti1] The oldest costs go to cost of goods sold first. [go] Polar sold [g4] 400 lamps, so take [gj] all 300 from January, and [gm] 100 of the 200 from March. [stay] What's left is the newest: the other 100 from March, and [lo] the 100 from October. [price] Fewer lamps are left than sold, so [ti2] price the ones that are left. [l1] 100 at $18 is [l1b] $1,800. [l2] 100 at $15 is [l2b] $1,500. [ei] So ending inventory is [ei2] $3,300. [sub] Then take the $7,800 that all of them cost, [sub2] and [ti3] subtract, [cg] and cost of goods sold is [cg2] $4,500. [chk] You can check it from the other side. 300 at $10, and 100 at $15, [chk2] is the same $4,500. [land] So [ti4] where do those numbers go? [i1] Polar sold the 400 lamps at $30 each, for $12,000. [i2] The [i2b] cost comes off, [i3] and gross profit is $7,500. [i4] And the balance sheet has [i4b] $3,300 of inventory.

## Last in, first out (lifo)

```screen
# LIFO: __@ti1 the newest costs__ go first
svg h=430
<text x="363" y="34" text-anchor="middle" hl="gj">January: 300</text><text x="1033" y="34" text-anchor="middle" hl="gm">March: 200</text><text x="1435" y="34" text-anchor="middle" hl="go+0.3">October: 100</text>
<many picture="desk-lamp" count="6" across="6" x="0" y="64" size="190" step="268" gone="3 4 5 6" data-at="go" />
<text x="95" y="306" text-anchor="middle">$10</text><text x="363" y="306" text-anchor="middle">$10</text><text x="631" y="306" text-anchor="middle">$10</text><text x="899" y="306" text-anchor="middle">$15</text><text x="1167" y="306" text-anchor="middle">$15</text><text x="1435" y="306" text-anchor="middle">$18</text>
<g data-at="go"><path d="M536 340H1530" style="stroke:var(--quiet);stroke-width:3;fill:none" /><text x="1033" y="402" text-anchor="middle" font-weight="500" hl="g4">400 sold: the newest</text></g>
<g data-at="stay"><path d="M0 340H458" style="stroke:var(--green);stroke-width:5;fill:none" /><text x="229" y="402" text-anchor="middle" font-weight="500" hl="stay+0.4*">200 left: the oldest</text></g>
--- @lp
# The cheap costs __@ti3 stay in inventory__
[left 38]
svg w=600 h=330
<picture name="desk-lamp" x="140" y="250" width="250" height="250" data-at="ei" data-fx="fade" /><picture name="desk-lamp" x="440" y="250" width="250" height="250" data-at="ei+0.3" data-fx="fade" />
<g data-at="ei"><text x="140" y="310" text-anchor="middle" font-weight="500">$10</text></g><g data-at="ei+0.3"><text x="440" y="310" text-anchor="middle" font-weight="500">$10</text></g>
[right]
table Polar Co., LIFO |
- @a1 All 600 lamps | ((@a1b=black $7,800))
- @ei Ending inventory, 200 at $10 | ((@ei2=black (2,000)))
- @cg (total) Cost of goods sold | ((@cg2 $5,800))
--- @vs
# The same lamps, __@ti2 $1,300 apart__
table Polar Co. | FIFO | LIFO
- @v1 Ending inventory | $3,300 | ((@v1b $2,000))
- @v2 Cost of goods sold | 4,500 | ((@v2b 5,800))
- @tot (total) __@tot+0.4 All 600 lamps__ | $7,800 | $7,800
note @dif LIFO moves $1,300 ;; __@dif2 Out of inventory__, and __@dif3 into cost of goods sold__
```

LIFO is last in, first out, so it's [ti1] the newest costs that go first. Start at the other end. [go] Take the 100 from October, [gm] the 200 from March, [gj] and 100 of the 300 from January. [g4] That's the 400 that were sold. [stay] What's left is the oldest cost, 200 lamps from January. [lp] So LIFO keeps [ti3] the cheap costs in inventory. [a1] Take the same [a1b] $7,800. [ei] Ending inventory is 200 lamps at $10, or [ei2] $2,000. [cg] Cost of goods sold is the rest, [cg2] $5,800. [vs] Now put them side by side. [v1] LIFO has [v1b] less in inventory, [v2] and [v2b] more in cost of goods sold. [tot] Both of them add up to $7,800, as they should. [dif] But [ti2] LIFO takes $1,300 [dif2] out of inventory, [dif3] and puts it into cost of goods sold, for the very same lamps.

## The weighted average (average)

```screen
# One average cost __@ti1 for every lamp__
[left 38]
svg w=600 h=330
<picture name="desk-lamp" x="290" y="250" width="250" height="250" data-at="w3" data-fx="fade" />
<g data-at="w3"><text x="290" y="310" text-anchor="middle" font-weight="500">$13</text></g>
[right]
table Polar Co., for the whole year |
- @w1 Cost of all the lamps | ((@w1b=black $7,800))
- @w2 Divided by all the lamps | ((@w2b=black 600))
- @w3 (total) Each lamp | ((@w3b $13))
list plain
- @w4 400 sold at $13: __@w4b $5,200__
- @w5 200 left at $13: __@w5b $2,600__
--- @trap
# Do not average __@ti2=yellow the three prices__
[left 44]
image lamp-crates 4:3 w=620
[right]
table The mistake |
- @t1 $10 plus $15 plus $18 | $43
- @t2 Divided by 3 | __@t2b=yellow* $14.33__
text @t3 That treats the three purchases // as if they were __@t3b the same size__
--- @wt
# The $10 has to __@ti3 count for more__
columns h=430
- @t4 green At $10 | 300
- @t4b gray At $15 | 200
- @t4c gray At $18 | 100
big @t5 Lamps bought at each price: that is __@t5b* the weight__
```

The weighted average gives [ti1] every lamp the same cost. [w1] Take the [w1b] $7,800 for the whole year, [w2] and divide it by [w2b] all 600 lamps. [w3] That's [w3b] $13 each. [w4] So the 400 that were sold cost [w4b] $5,200, [w5] and the 200 that are left cost [w5b] $2,600. [trap] There's a mistake that the exam likes here. [t1] Add up [ti2] $10, $15, and $18, [t2] divide by 3, and you get [t2b] $14.33. [t3] That treats the three purchases as if they were [t3b] the same size, and they weren't. [wt] [t4] Polar bought 300 lamps at $10, [t4b] 200 at $15, [t4c] and only 100 at $18. So the $10 has to [ti3] count for more. [t5] That's the [t5b] weight in weighted average.

## When prices rise (rise)

```screen
# When prices rise, __@ti1* LIFO means lowest__
table Polar Co. | FIFO | Average | LIFO
- @s1 __@s1+0.4 Sales__, 400 at $30 | $12,000 | $12,000 | $12,000
- @s2 __@s2+0.4 Cost of goods sold__ | 4,500 | 5,200 | 5,800
- @s3 (total) Gross profit | ((@r1 $7,500)) | @r3 ((@r3+0.4=black $6,800)) | ((@r2=black $6,200))
- @s4 __@s4+0.3 Ending inventory__ | $3,300 | $2,600 | $2,000
--- @kro
# Kroger's LIFO reserve __@ti2 grew in one year__
logo kroger
columns h=430 $ stacked
- (legend) gray Inventory at LIFO, in billions
- (legend) green __@lg The LIFO reserve__: FIFO less LIFO
- @k1 Fiscal 2021 | 6.8 | ((@k1b=black 1.6))
- @k2 Fiscal 2022 | 7.6 | ((@k2b 2.2))
small Rounded, from Kroger's Form 10-K for fiscal 2022
--- @chg
# The gap's growth __@ti3 came out of profit__
logo kroger
[left 58]
bridge h=430 $
- @c1 (start) Without the // LIFO charge | 3.5
- @c2 LIFO // charge | -0.6
- @c3 (total) Earnings // before tax | 2.9
small Fiscal 2022, in billions. Rounded, from Kroger's Form 10-K
[right]
big @c4 The LIFO charge: // __@c5* $626 million__
text @c6 It goes into cost, // so profit is __@c7 lower__
--- @fall
# When prices fall, __@ti4 turn it around__
table | Prices rise | Prices fall
- @f1 Highest profit, // highest inventory | FIFO | @f1b __@f1b+0.2* LIFO__
- @f2 Lowest profit, // lowest inventory | LIFO | @f2b __@f2b+0.2* FIFO__
text @f3 On the exam, first ask __@f4* which way prices went__
```

Polar's prices went up all year. [s1] Sales are $12,000, whatever method it picks. [s2] But the costs aren't the same. [s3] FIFO takes the old, low ones, so it has the highest profit, [r1] $7,500. LIFO takes the new, high ones, so it has the lowest, [r2] $6,200, [r3] and the average is in between. [s4] Inventory goes the same way. So when prices rise, [ti1] LIFO means lowest. [kro] Kroger shows how big this can get. The gap between FIFO and LIFO is called [lg] the LIFO reserve. That's the green part, [k1] and at the end of fiscal 2021, it was [k1b] $1.6 billion. Then Kroger's costs went up fast. [k2] A year later, it was [k2b] $2.2 billion, so [ti2] it grew. [chg] And that growth went to the income statement. [c4] Kroger calls it the LIFO charge, [c5] and it was $626 million. [c6] It goes into cost, so profit is [c7] lower. [c1] Without it, earnings before tax would have been $3.5 billion. [c2] The charge took off about $0.6 billion, [c3] and [ti3] left $2.9 billion. [fall] And when prices fall, [ti4] turn it all around. Now the newest costs are the low ones. [f1] LIFO sends those to cost of goods sold, [f1b] so it has the highest profit, and the highest inventory. [f2] And [f2b] FIFO has the lowest of both. [f3] So before you answer, check [f4] which way prices went.

## Once a year, or at every sale? (system)

```screen
# Two ways to __@ti1 keep the records__
buckets h=250
- @per ![lamp-count] __@per+0.4* Periodic__
  - @per1 Count once, __@per1b at the end__
  - @per2 __@per2+0.3 Every purchase__ of the year is in
- @ppt ![lamp-scan] __@ppt+0.4* Perpetual__
  - @ppt1 Update at every sale
  - @ppt2 Only __@ppt3 what is there that day__
--- @when
# Polar Co. sold its lamps __@ti2 on June 1__
timeline 0..12
- @when year gray 0..12 Year 1
- @when+0.4 0.8 w=260 January ;; Buys 300
- @when+0.8 2.8 w=260 March ;; Buys 200
- @jun 5 ^ w=300 __@jn1* June 1__ ;; Sells 400
- @octo 9.6 w=260 __@octo+0.4 October__ ;; Buys 100
text @not On June 1, the October lamps are __@not2=yellow not there yet__
--- @ent
# With FIFO, __@ti3 nothing changes__
journal June 1, Year 1
- @e1 Dr __@e1+0.3 Cost of goods sold__ | 4,500
- @e2 Cr __@e2+0.3 Inventory__ | 4,500
note @same The oldest lamps are the oldest __@same2* on any day__ ;; So FIFO gives __@same3 the same answer__, periodic or perpetual.
```

Everything so far was worked out at the end of the year. But there are [ti1] two ways to keep the records. [per] A periodic system [per1] counts what's left [per1b] at the end, and then works out the cost, [per2] with every purchase of the year in it. [ppt] A perpetual system [ppt1] updates the books at every sale, [ppt2] so it can only use [ppt3] the lamps that are there that day. [when] So now you need to know when the sale was. Polar bought 300 lamps in January, and 200 in March. [jun] Then it sold 400 [ti2] on June 1. [octo] The last 100 came in October. [not] So on [jn1] June 1, those lamps are [not2] not there yet. [ent] In a perpetual system, the cost goes into the books with the sale. For FIFO, [e1] debit cost of goods sold for $4,500, because the lamps are gone, [e2] and credit inventory. And that's the same $4,500 [ti3] as before. [same] The oldest lamps are the oldest [same2] on any day, so FIFO gives [same3] the same answer either way.

## LIFO at every sale (perplifo)

```screen
# Perpetual LIFO: on June 1, __@ti1 March is the newest__
svg h=400
<many picture="desk-lamp" count="3" across="3" x="0" y="0" size="190" step="268" gone="2 3" data-at="go2" /><many picture="desk-lamp" count="2" across="2" x="804" y="0" size="190" step="268" gone="1 2" data-at="go" />
<path d="M1301 46V260" data-at="line" style="stroke:var(--green);stroke-width:5;fill:none" />
<picture name="desk-lamp" x="1435" y="190" width="190" height="190" data-at="late!" data-fx="left" data-hide="1" />
<text x="95" y="242" text-anchor="middle">$10</text><text x="363" y="242" text-anchor="middle">$10</text><text x="631" y="242" text-anchor="middle">$10</text><text x="899" y="242" text-anchor="middle">$15</text><text x="1167" y="242" text-anchor="middle">$15</text><g data-at="late!" data-hide="1"><text x="1435" y="242" text-anchor="middle">$18</text></g>
<g data-at="line"><text x="1301" y="28" text-anchor="middle" font-weight="500">June 1</text></g>
<g data-at="go"><path d="M804 276H1262" style="stroke:var(--quiet);stroke-width:3;fill:none" /><text x="1033" y="338" text-anchor="middle" font-weight="500" hl="go+0.4">200 from March</text></g>
<g data-at="go2"><path d="M268 276H726" style="stroke:var(--quiet);stroke-width:3;fill:none" /><text x="497" y="338" text-anchor="middle" font-weight="500" hl="go2+0.4">200 from January</text></g>
<g data-at="stay"><path d="M0 276H190" style="stroke:var(--green);stroke-width:5;fill:none" /><text x="95" y="338" text-anchor="middle" font-weight="500" hl="stay+0.3">100 left</text></g>
<g data-at="late!" data-hide="1"><text x="1435" y="338" text-anchor="middle">October</text></g>
--- @tab
# So __@tb what did the 400 cost__?
[left 38]
svg w=600 h=330
<picture name="desk-lamp" x="140" y="250" width="250" height="250" data-at="c1" data-fx="fade" /><picture name="desk-lamp" x="440" y="250" width="250" height="250" data-at="c2" data-fx="fade" />
<g data-at="c1"><text x="140" y="310" text-anchor="middle" font-weight="500">$15</text></g><g data-at="c2"><text x="440" y="310" text-anchor="middle" font-weight="500">$10</text></g>
[right]
table Perpetual LIFO |
- @c1 200 lamps at $15 | ((@c1b $3,000))
- @c2 200 lamps at $10 | ((@c2b 2,000))
- @c3 (total) Cost of goods sold | ((@c3a $5,000))
--- @cmp
# LIFO's answer __@ti2 depends on the system__
table Cost of goods sold | Perpetual LIFO | Periodic LIFO
- @c0b __@c0b+0.3 October__, at $18 | $0 | $1,800
- @c0m March, at $15 | 3,000 | 3,000
- @c0m+0.8 January, at $10 | 2,000 | 1,000
- @c0t (total) Total | ((@c0p=black $5,000)) | ((@c58 $5,800))
text @why Periodic LIFO sells October's lamps in June, // __@why2=yellow before they came in__
text @al It is a rule __@al2* for the costs__, not for the lamps
--- @pei
# Perpetual LIFO keeps __@ti3 an old layer and a new one__
[left 38]
svg w=600 h=330
<picture name="desk-lamp" x="140" y="250" width="250" height="250" data-at="n1" data-fx="fade" /><picture name="desk-lamp" x="440" y="250" width="250" height="250" data-at="n2" data-fx="fade" />
<g data-at="n1"><text x="140" y="310" text-anchor="middle" font-weight="500">$10</text></g><g data-at="n2"><text x="440" y="310" text-anchor="middle" font-weight="500">$18</text></g>
[right]
table Ending inventory |
- @n1 January, 100 at $10 | $1,000
- @n2 October, 100 at $18 | 1,800
- @n3 (total) Perpetual LIFO | ((@n3b $2,800))
- @n4 (quiet) Periodic LIFO, 200 at $10 | ((@n4b=black $2,000))
```

LIFO does change. [line] On June 1, there are only 500 lamps, and the [ti1] newest ones are from March. [go] So take those 200, and then [go2] 200 of the 300 from January. [stay] That leaves 100 from January. [late] And in October, the last 100 come in, too late for this sale. [tab] So [tb] what did the 400 cost? [c1] 200 at $15 is [c1b] $3,000. [c2] 200 at $10 is [c2b] $2,000. [c3] So perpetual LIFO has [c3a] $5,000 in cost of goods sold. [cmp] Put that beside periodic LIFO, and [ti2] you can see why the system matters. [c0b] Periodic LIFO started with the 100 lamps from October. [c0m] So it took only 100 from January. [c0t] That's [c0p] $5,000 against [c58] $5,800. [why] Periodic LIFO sells the October lamps in June, [why2] before they even came in. That's allowed, [al] because it's a rule [al2] for the costs, and not for the lamps. [pei] And what's left? [n1] 100 lamps from January, at $10, [n2] and [ti3] the 100 from October, at $18. [n3] That's [n3b] $2,800 of ending inventory. [n4] Periodic LIFO had [n4b] $2,000.

## An average that moves (moving)

```screen
# A new average __@ti1 after every purchase__
table Polar Co. | Lamps | Cost | Average
- @m1 After January | 300 | $3,000 | @m1b ((@m1b+0.2=black $10))
- @m2 After March | 500 | 6,000 | ((@m2b $12))
- @m3 Sold on June 1 | (400) | ((@m3c=black (4,800))) | @m3b $12
- @m4 (total) Still there | 100 | $1,200 | ((@m4b=black $12))
text @mr A sale __@mr2 does not move__ the average
--- @oct2
# Then October __@ti4 moves it again__
table Polar Co. | Lamps | Cost | Average
- @oct2+0.3 Still there | 100 | $1,200 | $12
- @m5 October, at $18 | 100 | 1,800 | 
- @m6 (total) Ending inventory | 200 | ((@m6a=black $3,000)) | ((@m6b $15))
text @m7 __@m7+0.3* Only a purchase__ moves the average
--- @five
# One sale, __@ti2 five answers__
columns h=470 $
- @g1 green FIFO | 7500
- @g2 gray Moving // average | 7200
- @g3 gray Perpetual // LIFO | 7000
- @g4 gray Weighted // average | 6800
- @g5 gray __@g5b* Periodic // LIFO__ | 6200
small Polar Co.'s gross profit on the same 400 lamps
--- @look
# Look for __@ti3 two things__ in the question
[left 42]
image exam-desk 1:1 w=500
[right]
list plain
- @o1 __@o1+0.4* The method__ // FIFO, LIFO, or an average
- @o2 __@o2+0.4* The system__ // Periodic or perpetual
```

The average changes, too, and it gets a new name, the moving average. You work out [ti1] a new one after every purchase. [m1] After January, it's [m1b] $10. [m2] After March, there are 500 lamps that cost $6,000, so it's [m2b] $12. [m3] On June 1, Polar sells 400 of them [m3b] at $12. That's [m3c] $4,800 in cost of goods sold. [m4] The 100 that are left [m4b] still cost $12 each, [mr] because a sale [mr2] doesn't move the average. [oct2] Then October comes, [m5] with 100 lamps at $18. [m6] Now Polar has 200 lamps that cost [m6a] $3,000. That's its ending inventory, and [ti4] the average is [m6b] $15. [m7] Only a purchase moves it. [five] So that's one sale, with [ti2] five answers. [g1] FIFO has the highest profit, $7,500. [g2] Then the moving average, [g3] and perpetual LIFO. [g4] Then the weighted average, [g5] and periodic LIFO is [g5b] the lowest. [look] So before you calculate anything, look for [ti3] two things in the question. [o1] One is the method. [o2] The other is a single word, periodic or perpetual.

## The whole thing on one screen (recap)

```screen
# Which costs go, and which costs stay?
recap
- @r1 :arrow-down-to-line: FIFO | __@r1b* The oldest costs__ go first
- @r2 :arrow-up-from-line: LIFO | __@r2b* The newest costs__ go first
- @r3 :divide: Weighted average | All of the cost, over __@r3b* all of the units__
- @r4 :trending-up: When prices rise | __@r4b* LIFO means lowest__: inventory and profit
- @r5 :scan-line: Perpetual LIFO | Only __@r5b* what is there that day__
- @r6 :refresh-cw: Moving average | A new one after __@r6b* every purchase__
```

Here's the whole thing. [r1] With FIFO, [r1b] the oldest costs go first, and the newest stay in inventory. [r2] With LIFO, [r2b] the newest costs go first. [r3] The weighted average is all of the cost, divided by [r3b] all of the units. [r4] When prices rise, [r4b] LIFO means lowest, for inventory and for profit. [r5] Perpetual LIFO can only use [r5b] what's there on the day of the sale. [r6] And the moving average changes after [r6b] every purchase.

## Where to go next (outro)

[links] So the next time you buy something off a shelf, think about the one behind it. They look the same, and the store may have paid two different prices for them. [next] In the next video, we'll see what happens to LIFO after years of this, when there are thousands of products, and old costs at the bottom of the pile. [date] One video at a time.
