---
number: 4.3
title: Dollar-value LIFO
subtitle: Take the new prices out, then put the right ones back
bear: birthday-cake
voice: Tegan
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## The oldest costs stay (hook)

```screen
# Under LIFO, __@ti1 the oldest costs stay__
[left 40]
image earth-layers 1:1 w=500
[right]
big @old Last in, first out: // the first ones in __@old2* stay for years__
list plain
- @qa What happens __@qa2 when you reach them?__
- @qb And what if you sell // __@qb2 thousands of products__?
- @qc The answer to that one: __@qc2* dollar-value LIFO__
--- @cat
# In 2009, Caterpillar __@ti2 reached its old costs__
logo caterpillar
[left 38]
image excavator 1:1 w=480
[right]
table 2009 |
- @c1 Sales and revenues | ((@c1b=black Down 37%))
- @c2 Inventory | Cut sharply
- @c3 Profit per share | ((@c3b=black $1.43))
- @c4 Of that, from old costs | ((@c4b $0.39))
small Caterpillar's 2009 year-end results (Form 8-K)
```

LIFO is last in, first out. It sends the newest costs to cost of goods sold first, so [ti1] the oldest ones stay in inventory. [old] They can sit there, at the bottom, [old2] for years. That raises two questions. [qa] What happens [qa2] when you finally reach them? [qb] And how do you keep track, if you sell [qb2] thousands of products? [qc] The answer to that one is [qc2] dollar-value LIFO, and it's where we're going. [cat] For the first one, look at Caterpillar. [c1] In 2009, its sales [c1b] fell 37%, [c2] and it cut its inventory sharply, right down to [ti2] older, lower costs. [c3] That year, it earned [c3b] $1.43 a share, [c4] and [c4b] 39 cents of it came from those costs. [title] In this video, we'll build up LIFO inventory [layers] one layer at a time, and see what happens [dip better] when a company digs into it. Then we'll measure [pool] a whole pool of goods in dollars, [one two three] and work out three years of it. And we'll end with [reserve] the LIFO reserve.

## How the layers build up (layers)

```screen
# Buy more than you sell, and __@ti1 a layer goes on__
svg h=284
<g data-at="b2"><text x="0" y="48" font-weight="500">Year 2</text></g><bar x="330" y="0" width="180" class="green" data-at="b2" /><g data-at="b2"><text x="540" y="48" hl="b2h">100 at $15</text></g>
<g data-at="b1"><text x="0" y="152" font-weight="500">Year 1</text></g><bar x="330" y="104" width="540" class="green" data-at="b1" /><g data-at="b1"><text x="900" y="152" hl="b1h">300 at $12</text></g>
<g data-at="b0"><text x="0" y="256" font-weight="500" hl="b0h">Base</text></g><bar x="330" y="208" width="900" data-at="b0" /><g data-at="b0"><text x="1260" y="256">500 at $10</text></g>
text @at Each layer keeps __@at2* the cost of its own year__
--- @tot
# Polar Co.'s inventory has __@ti2 three costs in it__
[left 40]
image lamp-shelf 1:1 w=500
[right]
table End of Year 2 |
- @l0 Base: 500 at $10 | ((@l0b $5,000))
- @l1 Year 1: 300 at $12 | ((@l1b 3,600))
- @l2 Year 2: 100 at $15 | ((@l2b 1,500))
- @l3 (total) 900 lamps | ((@l3b $10,100))
```

Polar Co. sells desk lamps, and it uses LIFO. [b0] It starts with 500 lamps that cost $10 each. That's its [b0h] base layer. [b1] In Year 1, it buys 300 more lamps than it sells. So [ti1] a new layer goes on top, [b1h] 300 lamps at that year's cost, $12. [b2] In Year 2, it buys [b2h] 100 more than it sells, at $15, and there's another layer. [at] Each one keeps [at2] the cost of its own year, for as long as it's there. [tot] So what's on the balance sheet? [l0] The base is [l0b] $5,000. [l1] Year 1's layer is [l1b] $3,600, [l2] and Year 2's is [l2b] $1,500. [l3] That's 900 lamps for [l3b] $10,100. They all look the same, and there are [ti2] three costs in there.

## Digging into old layers (dip)

```screen
# Sell more than you buy, and __@ti1 layers come off__
text @nd Year 3: Polar Co. sells __@nd2 200 more__ than it buys
svg h=284
<g><text x="0" y="48" font-weight="500">Year 2</text></g><bar x="330" y="0" width="180" /><g><text x="540" y="48">100 at $15</text></g>
<g><text x="0" y="152" font-weight="500">Year 1</text></g><bar x="330" y="104" width="540" /><g><text x="900" y="152">300 at $12</text></g>
<g><text x="0" y="256" font-weight="500">Base</text></g><bar x="330" y="208" width="900" /><g><text x="1260" y="256">500 at $10</text></g>
<rect x="327" y="-6" width="188" height="88" style="fill:#ffffff;fill-opacity:0.78" data-at="g1" data-fx="fade" data-hide="" />
<rect x="680" y="98" width="195" height="88" style="fill:#ffffff;fill-opacity:0.78" data-at="g2" data-fx="fade" data-hide="" />
<g data-at="g1"><text x="760" y="48" hl="g1+0.4">All of it goes</text></g><g data-at="g2"><text x="1140" y="152" hl="g2+0.4">100 of it goes</text></g>
text @name This is __@name2* a LIFO liquidation__
--- @cost
# What do those 200 lamps __@ti2 cost__?
[left 40]
image dig-lamps 1:1 w=500
[right]
table Polar Co., Year 3 |
- @d1 100 from Year 2, at $15 | ((@d1b $1,500))
- @d2 100 from Year 1, at $12 | ((@d2b 1,200))
- @d3 (total) The old costs | ((@d3b $2,700))
- @d4 (quiet) At today's $20 | ((@d4b=black $4,000))
--- @ent
# The entry takes the __@ti3 old costs__ out
journal Year 3
- @j1 Dr __@j1+0.3 Cost of goods sold__ | 2,700
- @j2 Cr __@j2+0.3 Inventory__ | 2,700
note @j3 What is left ;; 500 lamps at $10, and 200 at $12: __@j4* $7,400__
```

[nd] In Year 3, Polar sells [nd2] 200 more lamps than it buys, so [ti1] it has to use some of the old ones. Under LIFO, it starts with the newest layer. [g1] All 100 from Year 2 go, [g2] and then 100 from Year 1. [name] That's called [name2] a LIFO liquidation. [cost] And what do those 200 lamps [ti2] cost? [d1] 100 at $15 is [d1b] $1,500. [d2] 100 at $12 is [d2b] $1,200. [d3] So that's [d3b] $2,700. [d4] But a lamp costs $20 now, so today, 200 of them would be [d4b] $4,000. [ent] The entry uses [ti3] the old costs. [j1] Debit cost of goods sold for $2,700, because the lamps are gone, [j2] and credit inventory. [j3] What's left is the base, and 200 lamps from Year 1. That's [j4] $7,400.

## Why profit looks better (better)

```screen
# The same 200 lamps, __@ti1=yellow $1,300 more profit__
table 200 lamps, sold at $30 | From old layers | Bought at $20
- @v1 __@v1+1.2 Sales__ | $6,000 | $6,000
- @v2 Cost of goods sold | ((@v2b=black 2,700)) | ((@v2c=black 4,000))
- @v3 (total) Gross profit | ((@v3b $3,300)) | $2,000
text @v4 Polar Co. did not sell more. // It used up __@v5* cheap, old costs__.
--- @buy
# One purchase __@ti2 would have stopped it__
[left 40]
image delivery-truck 1:1 w=480
[right]
big @f1 Buy 200 more lamps, at $20, __@f1b by December 31__
list plain
- @f2 Then __@f2b no old layer__ is used
- @f3 Gross profit is __@f3b $1,300 lower__
- @f4 So under LIFO, the last purchase of // the year can __@f4b* change its profit__
--- @ct
# Caterpillar __@ti4 told its readers__
logo caterpillar
[left 36]
image excavator 1:1 w=450
[right]
text @q1 "A __@q1b=line LIFO decrement__ occurs when inventory // decreases, depleting layers added in // __@q2=line earlier, generally lower cost, years."__
big @q3 __@q3b $300 million__ of extra profit, before tax
text @q4 An old cost can be used __@q5* only once__
small Caterpillar's 2009 year-end results (Form 8-K)
```

Now look at what that does to profit. [v1] Polar sells those 200 lamps at $30 each, for $6,000. [v2] The old layers cost [v2b] $2,700. At today's cost, it would be [v2c] $4,000. [v3] So gross profit is [v3b] $3,300, and not $2,000. That's [ti1] $1,300 more. [v4] And Polar didn't sell any more lamps. [v5] It just used up cheap, old costs. [buy] One purchase [ti2] would have stopped it. [f1] If Polar buys 200 more lamps at $20, [f1b] before the year ends, [f2] it doesn't touch [f2b] the old layers, [f3] and gross profit is [f3b] $1,300 lower. [f4] So under LIFO, a purchase on the last day of the year can [f4b] change the profit on lamps it has already sold. [ct] Now, back to Caterpillar in 2009. It did nothing wrong, and [ti4] it told its readers. [q1] It said [q1b] "decrement," which is another word for a liquidation, [q2] of layers from "earlier, generally lower cost, years." [q3] They added [q3b] $300 million to profit, before tax. [q4] But an old cost [q5] can only be used once.

## One pool, measured in dollars (pool)

```screen
# __@tp Thousands of products__, __@ti1 thousands of layers__
logo publix
[left 40]
image grocery-aisle 1:1 w=500
[right]
big @gro Every product would need // __@gro2 layers of its own__
text @pub Publix uses __@pub2* dollar-value LIFO__ // for __@pub3 83%__ of its inventories
small Publix's Form 10-K for 2025
--- @idea
# __@ti2 One pool__, in dollars
buckets h=230
- @i1 ![desk-lamps] LIFO by the unit
  - @i1b A layer for each product
  - @i1c Measured in __@i1d units__
- @i2 ![many-lamps] Dollar-value LIFO
  - @i2b One layer a year at most, for the whole pool
  - @i2c Measured in __@i2d* dollars__
--- @prob
# More lamps, or __@ti3=yellow higher prices__?
text @ag Polar Co. changes to dollar-value LIFO, __@ag2 starting at Year 1__
columns h=350 $
- @x0 gray Start of Year 1 | 300000
- @x1 green End of Year 1 | ((@x1b 385000))
text @xq Some of that $85,000 is new lamps, and __@xq2 some is just new prices__
--- @ix
# A __@ix0* price index__ tells them apart
[left 38]
image price-list 1:1 w=460
[right]
text @ix3 Price the whole pool twice: // __@ix3b double-extension__
table Polar Co.'s pool, end of Year 1 |
- @ix4 At this year's costs | ((@ix4b=black $385,000))
- @ix5 At __@ix5b base-year costs__ | ((@ix5c=black $350,000))
- @ix6 (total) __@ix8 The index__: one over the other | ((@ix1 1.10))
text @ix7 Prices are __@ix2* 10% higher__ // than in the base year
```

That's easy enough with one kind of lamp. [gro] But a supermarket sells [tp] thousands of products, and each one would need [gro2] layers of its own. That's [ti1] thousands of layers. [pub] Publix uses [pub2] dollar-value LIFO for [pub3] 83% of its inventories. [idea] Here's the idea. [i1] What we've done so far is LIFO by the unit. It has [i1b] a layer for each product, [i1c] and it counts [i1d] units. [i2] Dollar-value LIFO puts all of the products in [ti2] one pool. [i2b] The pool gets one layer a year, at most, [i2c] and it's measured [i2d] in dollars. [prob] But dollars have a problem. Say Polar has hundreds of kinds of lamps now, [ag] and it changes to dollar-value LIFO. So we'll [ag2] start again at Year 1. [x0] Its pool starts out at $300,000. [x1] A year later, at the new prices, it's [x1b] $385,000. Does it have more lamps, or [ti3] did the prices go up? [xq] It's probably [xq2] some of each. [ix] [ix0] A price index tells them apart. The usual way to work it out is to price every item in the pool twice. [ix3] That's called [ix3b] double-extension. [ix4] At this year's costs, Polar's pool is [ix4b] $385,000. [ix5] At [ix5b] base-year costs, which means the costs on the day that the pool started, it's [ix5c] $350,000. [ix6] Divide one by the other, and the index is [ix1] 1.10. [ix7] So prices are [ix2] 10% higher than in the base year. On the exam, [ix8] you're usually given the index.

## Year 1, in three steps (one)

```screen
# Step 1: __@ti1 take the new prices out__
[left 36]
image many-lamps 1:1 w=460
[right]
table Polar Co., end of Year 1 |
- @a1 At year-end prices | ((@a1b=black $385,000))
- @a2 Divided by the index | ((@a2b=black 1.10))
- @a3 (total) At __@a3c base-year prices__ | ((@a3b $350,000))
text @a4 Now you can compare // __@a5 one year with another__
--- @s2
# Step 2: __@ti2 find the new layer__
stack max=350000 The pool, at base-year prices: $350,000
- @n1 gray 300000 $300,000 ;; There at the start
- @n2 green 50000 __@n3 $50,000__ ;; __@n4 The new layer__
text @n5 This is __@n6* real growth__: more lamps, not higher prices
--- @s3
# Step 3: __@ti3 price each layer at its own index__
table Layer | Base-year prices | Index | In inventory
- @p1 Base | $300,000 | ((@p1b=black 1.00)) | $300,000
- @p2 Year 1 | 50,000 | ((@p2b=black 1.10)) | @p2c 55,000
- @p3 (total) Total | $350,000 | | ((@p3b $355,000))
--- @why
# Where the __@ti4 other $30,000__ went
bridge h=430 $
- @e0 (start) At year-end // prices | 385000
- @e1 10% on the // base layer | -30000
- @e2 (total) At dollar-value // LIFO | ((@e2b 355000))
text @e3 The base layer __@e4* keeps its old prices__
```

So let's take the prices and the lamps apart. Step one, [ti1] take the new prices out. [a1] The pool is [a1b] $385,000. [a2] Divide it by [a2b] 1.10, [a3] and that's [a3b] $350,000. That's what the same lamps cost at [a3c] base-year prices. [a4] And now you can compare [a5] one year with another. [s2] Step two, [ti2] find the new layer. [n1] Polar started with $300,000, [n2] so the other [n3] $50,000 is [n4] new. [n5] And that's [n6] real growth, because the price increase is already out of it. [s3] Step three, put the prices back, but [ti3] give each layer its own. [p1] The base layer is $300,000, at [p1b] 1.00. [p2] Year 1's layer is $50,000, at [p2b] 1.10, [p2c] so that's $55,000. [p3] Inventory is [p3b] $355,000. [why] So [e0] why isn't it the $385,000 that we started with? [e1] Prices went up 10% on the base layer, too, and that's [ti4] $30,000. LIFO leaves that out of inventory, [e2] and that's how you get to [e2b] $355,000. [e3] The base layer [e4] keeps its old prices.

## Year 2, and one more layer (two)

```screen
# Year 2: __@ti4 the same three steps__
table Polar Co., end of Year 2 |
- @t1 At year-end prices | ((@t1c=black $456,000))
- @t1b Divided by the index | ((@t1d=black 1.20))
- @t2 (total) At base-year prices | ((@t2b $380,000))
--- @grow
# Year 2 adds __@ti1 $30,000 of lamps__
svg h=284
<g data-at="t3"><text x="0" y="48" font-weight="500">Year 2</text></g><bar x="330" y="0" width="90" class="green" data-at="t3" /><g data-at="t3"><text x="450" y="48">$30,000</text></g>
<g><text x="0" y="152" font-weight="500">Year 1</text></g><bar x="330" y="104" width="150" /><g><text x="510" y="152">$50,000</text></g>
<g><text x="0" y="256" font-weight="500">Base</text></g><bar x="330" y="208" width="900" /><g><text x="1260" y="256">$300,000</text></g>
text @t4 $380,000, less last year's $350,000
--- @lay
# Each layer __@ti2 keeps its own index__
table Layer | Base-year prices | Index | In inventory
- @m0 __@m0+0.3 Base__ | $300,000 | 1.00 | $300,000
- @m1 Year 1 | 50,000 | ((@m1b=black 1.10)) | 55,000
- @m2 Year 2 | 30,000 | ((@m2b=black 1.20)) | 36,000
- @m3 (total) Total | $380,000 | | ((@m3b $391,000))
--- @trp
# Do not use __@ti3=yellow one index for everything__
[left 38]
image exam-desk 1:1 w=470
[right]
table The mistake |
- @y1 At base-year prices | ((@y1b=black $380,000))
- @y2 Times this year's index | ((@y2b=black 1.20))
- @y3 (total) Back where you started | __@y3b=yellow* $456,000__
text @y4 That puts __@y5 today's prices__ // on __@y6=yellow every lamp in the pool__
```

In Year 2, it's [ti4] the same three steps. [t1] At year-end prices, the pool is [t1c] $456,000, [t1b] and the index is [t1d] 1.20. [t2] Take the prices out, and that's [t2b] $380,000. [grow] Now compare that with last year, at base-year prices. [t4] It was $350,000, [t3] so [ti1] the new layer is $30,000. [lay] Now price each one. [m0] The base is still $300,000. [m1] Year 1's layer is still $55,000, because it [ti2] keeps its own index, [m1b] 1.10. [m2] Year 2's is $30,000 at [m2b] 1.20, or $36,000. [m3] So inventory is [m3b] $391,000. [trp] The mistake to watch for is using [ti3] one index for everything. [y1] If you take the [y1b] $380,000, [y2] and multiply all of it by [y2b] 1.20, [y3] you're [y3b] back at $456,000. [y4] That puts [y5] today's prices on [y6] every lamp in the pool, even the oldest ones, and that isn't LIFO.

## Year 3, and the pool shrinks (three)

```screen
# __@ti1=yellow It looks like growth__, and it is not
table Polar Co. | Year 2 | Year 3
- @u1 At year-end prices | $456,000 | @u1b ((@u1b+0.2=black $459,000))
- @u2 Price index | 1.20 | ((@u2b=black 1.35))
- @u3 (total) At base-year prices | $380,000 | ((@u3b $340,000))
text @u4 That is __@u5* $40,000 less__ than last year
text @u6 Fewer lamps, so __@u7 no new layer__
--- @peel
# The newest layer __@ti2 goes first__
svg h=284
<g><text x="0" y="48" font-weight="500">Year 2</text></g><bar x="330" y="0" width="90" /><g><text x="450" y="48">$30,000</text></g>
<g><text x="0" y="152" font-weight="500">Year 1</text></g><bar x="330" y="104" width="150" /><g><text x="510" y="152">$50,000</text></g>
<g><text x="0" y="256" font-weight="500">Base</text></g><bar x="330" y="208" width="900" /><g><text x="1260" y="256">$300,000</text></g>
<rect x="327" y="-6" width="98" height="88" style="fill:#ffffff;fill-opacity:0.78" data-at="v1" data-fx="fade" data-hide="" />
<rect x="447" y="98" width="38" height="88" style="fill:#ffffff;fill-opacity:0.78" data-at="v2" data-fx="fade" data-hide="" />
<g data-at="v1"><text x="720" y="48" hl="v1+0.4">All $30,000 goes</text></g><g data-at="v2"><text x="720" y="152" hl="v2+0.4">$10,000 goes, and $40,000 stays</text></g>
text @v3 The base is safe __@v4 until the others are gone__
--- @pr
# Price __@ti3 what is left__
[left 36]
image thin-shelf 1:1 w=450
[right]
table End of Year 3 |
- @z0 Base: $300,000 at 1.00 | ((@z0b=black $300,000))
- @z1 Year 1: $40,000 at 1.10 | ((@z1b=black 44,000))
- @z2 (total) Inventory | ((@z2b $344,000))
--- @bk
# Year 4: what if the pool __@bk0 grows again__?
[left 38]
image many-lamps 1:1 w=460
[right]
table At base-year prices |
- @bk1 The pool, end of Year 4 | ((@bk2=black $360,000))
- @bk3 The base and Year 1, still there | ((@bk4=black (340,000)))
- @bk5 (total) The new layer | ((@bk6 $20,000))
--- @bl
# Year 4 adds a new layer, __@ti4 not the old one__
table Layer | Base-year prices | Index | In inventory
- @o0 __@o0+0.2 Base__ | $300,000 | 1.00 | $300,000
- @o1 __@o1 Year 1__ | 40,000 | 1.10 | 44,000
- @o2 Year 4 | 20,000 | ((@o2b=black 1.50)) | ((@o2a=black 30,000))
- @o3 (total) Total | $360,000 | | ((@o3b $374,000))
```

Year 3 is the one to be careful with. [u1] At year-end prices, the pool goes from $456,000 to [u1b] $459,000. So it [ti1] looks like it grew. [u2] But the index is now [u2b] 1.35. [u3] Take the prices out, and it's only [u3b] $340,000. [u4] That's [u5] $40,000 less than last year. The lamps cost more, [u6] but there are fewer of them, so there's [u7] no new layer. [peel] Something has to come off, and [ti2] the newest layer goes first. [v1] Year 2's was $30,000, so all of it goes. [v2] The other $10,000 comes out of Year 1's layer, and that leaves $40,000. [v3] The base is safe [v4] until the others are gone. [pr] Now price [ti3] what's left. [z0] The base is [z0b] $300,000. [z1] Year 1's $40,000 still gets 1.10, so it's [z1b] $44,000. [z2] And inventory is [z2b] $344,000. [bk] What if the pool [bk0] grows again? [bk1] Say that in Year 4, it's back up to [bk2] $360,000 at base-year prices. [bk3] The base and Year 1's layer are still there, and together they're [bk4] $340,000. [bk5] So the new layer is [bk6] $20,000. [bl] Year 2's layer [ti4] doesn't come back. It's gone for good. [o0] The base [o1] and Year 1 stay as they were. [o2] The new layer gets the index for Year 4, [o2b] 1.50, [o2a] so it's $30,000. [o3] And inventory is [o3b] $374,000.

## The LIFO reserve (reserve)

```screen
# The LIFO reserve is __@ti1 the gap__
bridge h=430 $
- @r0 (start) Year 3, at // year-end cost | ((@r0b=black 459000))
- @r1 LIFO // reserve | -115000
- @r2 (total) At LIFO | ((@r2b=black 344000))
small Here, FIFO cost is the same as cost at year-end prices
--- @pr2
# Publix's gap is __@ti4 almost a billion dollars__
logo publix
[left 40]
image grocery-aisle 1:1 w=500
[right]
big @pr4 Under FIFO, its inventories would be // __@pr3* $989 million higher__
text @pr5 Now it can be compared // with __@pr6 a FIFO company__
small Publix's Form 10-K for 2025
--- @cg
# Only __@ti2* the change__ belongs to this year
stack max=115000 Polar Co.'s LIFO reserve, end of Year 3: __@w2 $115,000__
- @w1 gray 65000 $65,000 ;; There a year ago
- @w3 green 50000 __@w3b* $50,000__ ;; Added to Year 3's cost // of goods sold
text @w4 Do not use __@w5=yellow the whole $115,000__: most of it is from earlier years
text @w6 LIFO cost of goods sold, less __@w7* the change__, is FIFO cost of goods sold
--- @sav
# Why would a company __@sv0 want LIFO__?
[left 38]
image piggybank 1:1 w=440
[right]
big @tx0 When prices rise, LIFO means __@tx0b* less tax__
eq @sv1 $115,000 | @sv2 × 25% | @sv3 = ((@sv4 $28,750))
text @sv3 Polar Co.'s tax saving // over all three years
--- @tax
# If it is on the tax return, __@ti3 it is in the books__
[left 38]
image tax-return 1:1 w=470
[right]
list plain
- @tx1 A company that uses LIFO // __@tx2 on its tax return__...
- @tx1b ...must use it // __@tx3 in its financial statements__
text @tx4 This is __@tx5* the LIFO conformity rule__
```

Go back to the end of Year 3. [r0] At year-end prices, Polar's lamps were [r0b] $459,000, and we'll say that FIFO gives the same number. [r2] But on its LIFO balance sheet, they were [r2b] $344,000. [r1] The $115,000 between them is [ti1] the LIFO reserve. LIFO companies usually disclose it. [pr2] Take Publix. [pr4] It says that under FIFO, its inventories would be [pr3] $989 million higher, so its gap is [ti4] almost a billion dollars. [pr5] Add that back, and you can compare it with [pr6] a company that uses FIFO. [cg] The reserve also tells you about cost. [w1] A year earlier, Polar's was $65,000, [w2] and now it's $115,000. [w3] So in Year 3, LIFO put [w3b] $50,000 more into cost of goods sold than FIFO would have. [w4] Don't use the whole [w5] $115,000, because that built up over three years. [w6] To turn LIFO's cost of goods sold into FIFO's, take off [w7] [ti2] only the change. [sav] So [sv0] why does anybody want LIFO? [tx0] Because when prices rise, less profit means [tx0b] less tax. [sv1] Polar's profit has been lower by $115,000 in all, [sv2] and at a tax rate of 25%, [sv3] that has saved it [sv4] $28,750 of tax so far. [tax] [tx1] But there's a catch. If a company uses LIFO [tx2] on its tax return, [tx1b] [ti3] it has to use LIFO [tx3] in its financial statements, too, so its investors see the lower profit. [tx4] That's called [tx5] the LIFO conformity rule.

## The whole thing on one screen (recap)

```screen
# Take prices out, then put them back
recap
- @k1 :layers: Buy more than you sell | Add a layer, __@k1b* at this year's cost__
- @k2 :shovel: Sell more than you buy | __@k2b* Old costs come out__, and profit rises
- @k3 :divide: Step 1 | __@k3b* Divide__ by this year's index
- @k4 :git-compare: Step 2 | Compare with last year, __@k4b* at base-year prices__
- @k5 :tag: Step 3 | Price each layer at __@k5b* its own index__
- @k6 :unfold-vertical: LIFO reserve | __@k6b* FIFO less LIFO__
```

Here's the whole thing. [k1] Buy more than you sell, and you add a layer, [k1b] at this year's cost. [k2] Sell more than you buy, [k2b] and the old costs come out. When prices have been rising, that makes profit look better. [k3] For dollar-value LIFO, step one, [k3b] divide by this year's index. [k4] Step two, compare it with last year, [k4b] at base-year prices. [k5] Step three, price each layer at [k5b] its own index. [k6] And the LIFO reserve is [k6b] FIFO less LIFO.

## Where to go next (outro)

[links] So the next time you clean out a closet, look at what's on the floor in the back. It went in first, and it'll come out last. [next] In the next video, the goods are worth less than they cost, and we'll see how far down inventory has to come.
