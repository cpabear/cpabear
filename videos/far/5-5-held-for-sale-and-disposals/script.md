---
number: 5.5
title: Held for sale, // and disposals
subtitle: What changes when an asset is on its way out
bear: camera
voice: Boyd
spoken: shine
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## An asset on its way out (hook)

```screen
# Held for sale: an asset __@ti1 on its way out__
[left 38]
image sale 1:1 w=500
[right]
list plain
- @use The company will __@use2 sell it__, not use it
- @ask So the books ask __@ask2* what it will bring in__
- @dep And depreciation __@dep2=yellow stops__
--- @her
# Hertz put __@ti2 electric cars__ up for sale
logo hertz
[left 38]
image electric-lot 1:1 w=500
[right]
big @dec December 2023: __@dec2 about 20,000 cars__
list plain
- @w1 It had more than __@w1b customers wanted__
- @w2 Damage __@w2b cost more__ to repair
- @w3 Prices for used ones __@w3b had fallen__
--- @wd
# So it wrote them __@ti3 down__
logo hertz
stack @bk max=787 The cars, December 31, 2023
- @bk gray 542 __@b54 $542 million__ ;; Still on the books
- @wo green 245 __@b24 $245 million__ ;; The write-down
text @fv To __@fv2* fair value less costs to sell__
small Hertz's Form 10-K for 2023, and Form 8-K of January 11, 2024
```

An asset is held for sale when it's [ti1] on its way out: [use] the company has decided to [use2] sell it, not use it. [ask] So the books ask a new question: [ask2] what will it bring in? [dep] And its depreciation [dep2] stops. [her] In [dec] December 2023, Hertz, the car rental company, decided to sell [ti2] electric cars, [dec2] about 20,000 of them at first. [w1] It had more of them than [w1b] customers wanted. [w2] Damage to them [w2b] cost more to repair. [w3] And prices for used ones [w3b] had fallen. [wd] So Hertz moved those cars to held for sale, and wrote them [ti3] down. [wo] It recorded [b24] $245 million, [bk] which left them on the books at [b54] $542 million. [fv] That's their [fv2] fair value, less the costs to sell them. [title] In this video, we'll see [six now] when an asset counts as held for sale, [measure] how to measure it, and [back] what happens if its value goes back up. We'll see [mind] what happens if the company changes its mind. Then we'll record [gone other] the day that an asset goes, and see [abandon] what's different when it will be thrown away.

## Six tests to pass (six)

```screen
# Sloth Security wants to sell __@ti1 its offices__
[left 38]
image office 1:1 w=480
[right]
big @sl Sloth Security makes door locks
list plain
- @jun June 30, Year 2: it __@jun2 decides to sell__
- @q Is the building __@q2 held for sale__ now?
--- @all
# Only if it passes __@ti2* all six tests__
cards h=165
- @a ![plan] Approved by // __@a1 management__
- @b ![keys] Ready to sell __@b1 now__
- @c ![megaphone] __@c1 Looking for // a buyer__
- @d ![calendar] A likely sale, // __@d1 within a year__
- @e ![price-list] Offered at // __@e1 a fair price__
- @f ![locked-files] Not likely // __@f1 to change__
--- @miss
# Miss one, and __@ti3=yellow nothing changes__
table The building | Held for use | Held for sale
- @m1 Depreciation | __@m1b Goes on__ | @m1c __@m1d=yellow Stops__
- @m2 Write it down to | __@m2b Fair value__ | @m2c Fair value __@m2d* less costs to sell__
```

Sloth Security [sl] makes door locks, and it wants to sell [ti1] its office building. [jun] On June 30, Year 2, it [jun2] decides to sell. [q] Is the building [q2] held for sale from that day? [all] Only if it passes [ti2] all six tests. [a] One: [a1] managers with the authority have approved a plan to sell it. [b] Two: it's ready to sell [b1] now, as it is. [c] Three: the company is already [c1] looking for a buyer. [d] Four: a sale is likely, [d1] within a year. [e] Five: it's on the market at [e1] a fair price. [f] And six: the plan probably [f1] won't change, or be dropped. [miss] If it misses even one of them, [ti3] nothing changes. The building is still held for use. [m1] So its depreciation [m1b] goes on. [m2] And if you can't get its cost back, you write it down to [m2b] fair value. [m1c] Once it's held for sale, depreciation [m1d] stops, [m2c] and you also take off [m2d] the costs to sell.

## Can it be sold now? (now)

```screen
# The second test is __@ti1 easy to miss__
buckets h=190
- @wk ![leaving] A few weeks to move out
  - @wk1 Any buyer __@wk2 would expect it__
  - @wk3 __@wk4* Still held for sale__
- @nb ![unfinished-office] Waiting for a new building
  - @nb1 That delay is __@nb2 the seller's choice__
  - @nb3 __@nb4=yellow* Held for use__
--- @yr
# The sale should close __@ti2 within a year__
timeline pad=0 0..15
- @yr year 0..6 Year 2
- @yr year 6..15 Year 3
- @y1 2 June 30 ;; Held for sale
- @y2 14 June 30 ;; Sold by here
- @y2 span green 2..14 __@y3 One year to sell it__
text @ex A few delays that the company __@ex2* cannot control__ do not count against it
```

The second test is [ti1] easy to miss, so look at two sellers. [wk] The first needs a few weeks to move out after the sale. [wk1] Any buyer [wk2] would expect that, [wk3] so the building can [wk4] still be held for sale. [nb] The second won't leave until its new building is finished. [nb1] That delay is [nb2] the seller's own choice. A buyer can't have the building now, [nb3] so it's [nb4] held for use. [yr] The fourth test has a limit, too. [y1] Count from the day that the building is held for sale. For Sloth, that's June 30 of Year 2. [y2] The sale should be done [ti2] within [y3] one year, so by June 30 of Year 3. [ex] There are a few exceptions, for delays that the company [ex2] can't control.

## The loss on the first day (measure)

```screen
# What will the building __@ti1 bring in__?
[left 38]
image realtor 1:1 w=480
[right]
table June 30, Year 2 |
- @fv Fair value | __@fvb $400,000__
- @cs Costs to sell | __@csb (25,000)__
- (total) @net What it will bring in | ((@n37 $375,000))
text @cnt Selling it means __@cnt2* paying those costs__
--- @low
# Use __@ti2* the lower__ of two numbers
stack @ca max=410 Carrying amount
- @ca gray 410 __@c41 $410,000__ ;; With depreciation up to June 30
stack @nt max=410 Fair value less costs to sell
- @nt gray 375 __@n375 $375,000__ ;; The lower one
- @ls green 35 __@l35 $35,000__ ;; The loss
--- @je
# The entry goes __@ti3 straight to the building__
journal June 30, Year 2
- @dr Dr __@dr2 Loss on write-down of asset held for sale__ | 35,000
- @cr Cr __@cr2* Building held for sale__ | 35,000
--- @bs
# It gets __@ti4 a line of its own__
statement Sloth Security ;; June 30, Year 2 | Before | After
- @bs (label) Balance sheet | |
- @bs > Office building, net | $410,000 | @bs1 __@bs1b -__
- @bs2 > __@bs2b=arrow Building held for sale__ | - | ((@bs3 $375,000))
- @is (label) Income statement | |
- @is > Loss on write-down | | __@is2 (35,000)__
text @co One building, not a business: __@co2* continuing operations__
--- @int
# Intel's line held __@ti5 $5.4 billion__
logo intel
[left 38]
image chip 1:1 w=460
[right]
big @in1 Assets held for sale, __@in1b end of 2020__
list plain
- @in2 Most of it: __@in2b a memory chip business__, // with a factory in China
- @in3 The factory __@in3b kept on working__
- @in4 Its depreciation __@in4b=yellow* had stopped__
small Intel's Form 10-K for 2020, Note 10
```

Sloth's building passes all six tests on June 30. So what will it [ti1] bring in? [fv] Its fair value is [fvb] $400,000, [cs] but selling it will cost [csb] $25,000. [net] So Sloth expects [n37] $375,000. When you keep an asset, you ignore the costs to sell. [cnt] Here, you're about to [cnt2] pay them, so they count. [low] Now compare that with the books, and use [ti2] the lower one. [ca] After depreciation up to June 30, the building is on the books at [c41] $410,000. [nt] It'll bring in [n375] $375,000, [ls] so there's a loss of [l35] $35,000. [je] Here's the entry. [dr] Debit [dr2] the loss, because Sloth won't get that part back. [cr] And credit [cr2] the building held for sale. The credit goes [ti3] straight to the building, because its depreciation is over. [bs] On the balance sheet, [bs1] the building leaves [bs1b] its old line, [bs2] and gets [bs2b] [ti4] a line of its own, [bs3] at $375,000. [is] The loss, [is2] $35,000, goes in this year's income. [co] It's one building, not a whole business, so it stays in [co2] continuing operations. [int] Intel had a line like that. [in1] At [in1b] the end of 2020, it showed [ti5] $5.4 billion of assets held for sale. [in2] Most of that was [in2b] a memory chip business that it had agreed to sell, with a factory in China. [in3] The factory [in3b] kept on working. [in4] But on Intel's books, its depreciation [in4b] had stopped.

## If the value goes back up (back)

```screen
# By December, the building __@ti1 is worth more__
[left 38]
image office 1:1 w=480
[right]
table December 31, Year 2 |
- @b1 What it will bring in now | ((@b39=black $395,000))
- @b2 On the books | __@b37 (375,000)__
- (total) @gn Gain | ((@g20 $20,000))
text @nod And for six months, __@nod2=yellow* no depreciation__
--- @up
# But the gain has __@ti2=yellow a limit__
chart h=480 x=0..1.6 y=360..440:20 $ xt="0 June 30, 1 December 31"
- @up line dark 0,375 1,420
- @u4 (hl@u4+0.4) dot dark 1,420 at=1.06,430 ;; It will bring in $420,000
- @lim (hl@lim2) hline 410 ;; The limit, $410,000
- @cap (hl@cap+0.3) dot green 1,410 at=1.06,392 ;; On the books at $410,000
small @up In thousands
--- @tb
# The gain stops at __@ti3 the old loss__
table If it will bring in | The gain | On the books
- @t1 $395,000 | $20,000 | $395,000
- @t2 420,000 | ((@t35 35,000)) | @t4 ((@t41=black 410,000))
text @sum Not $45,000, because the loss was __@sum2* only $35,000__
--- @vs
# Keeping it or selling it: __@ti4 two rules__
buckets h=190
- @v1 ![factory-machine] An asset that you keep
  - @v1b __@v1c=yellow* Never written back up__
- @v2 ![sale] An asset held for sale
  - @v2b Written back up, __@v2c* as far as the loss__
```

Sloth hasn't found a buyer by December 31. But prices have gone up, and [ti1] the building is worth more. [b1] Now it'll bring in [b39] $395,000, after the costs to sell. [b2] It's on the books at [b37] $375,000. [gn] So Sloth records a gain of [g20] $20,000. [nod] And for those six months, there's [nod2] no depreciation at all. [up] Now say that prices went up even more, [u4] and it'll bring in $420,000. Does the whole increase count? [lim] No. There's [lim2] a limit: $410,000, the amount on the day that it was held for sale. [cap] The building can come back to that, and no higher, so the gain has [ti2] a limit, too. [tb] It stops at [ti3] the old loss. [t1] At $395,000, the gain is $20,000, and all of it counts. [t2] At $420,000, the gain is [t35] $35,000, [t4] and the building is at [t41] $410,000. [sum] The increase was $45,000, but the loss was [sum2] only $35,000. [vs] It's easy to mix up [ti4] two rules here. [v1] For an asset that you keep, [v1b] you [v1c] never write it back up. [v2] For an asset held for sale, you do, because it's about to turn into cash. [v2b] But you stop at [v2c] the amount of the loss.

## What if the plan changes? (mind)

```screen
# Newell Brands __@ti1 changed its mind__
logo newell-brands
[left 38]
image cleaning-cart 1:1 w=480
[right]
big @nw The owner of Rubbermaid and Sharpie
list plain
- @n18 2018: its commercial business is for sale, // and __@n18b depreciation stops__
- @n19 2019: it __@n19b decides to keep it__
- @n49 It records __@n49b* $49.2 million__, // the depreciation that it had skipped
small Newell Brands' Form 10-K for 2019
--- @slo
# Sloth Security keeps __@ti2 its building__, too
[left 38]
image office 1:1 w=480
[right]
text @dc It decides on __@dc2* December 31__
table As if it was never for sale |
- @s1 Before it was for sale | __@s14 $410,000__
- @s2 Depreciation skipped | __@s2b (20,000)__
- (total) @s3 December 31, Year 2 | ((@s39 $390,000))
--- @s4
# Again, use __@ti4* the lower__ of two numbers
stack @s4 max=430 Fair value, December 31, Year 2
- @s4 gray 430 __@s43 $430,000__
stack @s5 max=430 As if it was never for sale
- @s5 green 390 __@s5b $390,000__ ;; The lower one
text @s6 If the fair value is lower, __@s6b use that__
--- @go
# So the building goes __@ti3 up by $15,000__
[left 38]
image office 1:1 w=480
[right]
table Sloth Security's building |
- @g1 Held for sale | __@g37 $375,000__
- @g2 Increase, in income | ((@g15 15,000))
- (total) @g3 Held for use again | __@g39 $390,000__
text @g4 Then __@g4b* depreciation starts again__
```

What if the company [ti1] changes its mind? Newell Brands [nw] owns Rubbermaid and Sharpie. [n18] In 2018, it put its commercial business up for sale, the part that makes things like cleaning carts, and [n18b] depreciation stopped. [n19] In 2019, it [n19b] decided to keep it. [n49] So it recorded [n49b] $49.2 million, for the depreciation that it had skipped. [slo] Now say that Sloth [ti2] keeps its building, too. [dc] It decides on [dc2] December 31, before it records any gain. You need two numbers. For the first, [s1] go back to [s14] $410,000, the amount before it was held for sale. [s2] Take off [s2b] $20,000, for the six months of depreciation that Sloth skipped. [s3] That's [s39] $390,000, just as if the building had never been for sale. [s4] The second number is its fair value that day, [s43] $430,000. [s5] Use [ti4] the lower one, [s5b] $390,000. [s6] If the building were worth less than that, you'd use [s6b] its fair value. [go] [g1] It's on the books at [g37] $375,000, [g3] and it has to be at [g39] $390,000. [g2] So it goes [ti3] up by [g15] $15,000, and that's in income from continuing operations. [g4] From there, [g4b] depreciation starts again.

## The day it goes (gone)

```screen
# Sloth Security sells __@ti1 a lock machine__
[left 38]
image factory-machine 1:1 w=480
[right]
list numbers
- @o1 Record depreciation __@o1b* up to that day__
- @o2 Take out __@o2b both accounts__
- @o3 What is left is __@o3b a gain or a loss__
--- @upd
# First, bring the depreciation __@ti4 up to date__
timeline pad=0 0..12
- @upd year 0..6 January to June
- @upd year 6..12 July to December
- @a1 0 January 1 ;; $32,500 so far
- @a2 6 __@a2b June 30__ ;; The day of the sale
- @a3 span green 0..6 __@a3b $2,500 more__
eq @a4 $32,500 + $2,500 = __@a4b* $35,000__ of accumulated depreciation
--- @gb
# Compare the price with __@ti2 the book value__
stack @pr max=50 What it cost: __@pr2 $50,000__
- @bv gray 15 $15,000 ;; __@bvb Book value__
- @ad (hatch) 35 $35,000 ;; Accumulated depreciation
stack @sp max=50 What the buyer pays: __@sp2 $20,000__
- @sp gray 15 $15,000 ;; Covers the book value
- @gg green 5 __@g5 $5,000__ ;; Gain
text @lo A price of $12,000 would be __@lo2=yellow a loss of $3,000__
--- @je2
# Take out the cost __@ti3 and the depreciation__
journal
- @e1 Dr __@e1b Cash__ | 20,000
- @e2 Dr __@e2b Accumulated depreciation__ | 35,000
- @e3 Cr __@e3b Equipment__ | 50,000
- @e4 Cr __@e4b* Gain on sale of equipment__ | 5,000
text @opi The gain is part of __@opi2 operating income__
```

Now an asset goes. Say that Sloth sells [ti1] a machine that makes locks. There are three steps. [o1] First, record depreciation [o1b] up to that day. [o2] Next, take [o2b] both accounts off the books: the cost, and the accumulated depreciation. [o3] Then what's left is [o3b] a gain or a loss. [upd] So start by bringing the depreciation [ti4] up to date. [a1] On January 1, the machine had $32,500 of it. [a2] Sloth sells it on [a2b] June 30, [a3] and half a year of depreciation is another [a3b] $2,500. [a4] That makes [a4b] $35,000. People forget this step, and then the gain comes out wrong. [gb] [pr] The machine cost [pr2] $50,000, [ad] and $35,000 of that has been depreciated. [bv] So its [ti2] [bvb] book value is $15,000. [sp] The buyer pays [sp2] $20,000, [gg] and the gain is [g5] $5,000. [lo] If the buyer paid only $12,000, it would be [lo2] a loss of $3,000. [je2] In the entry, [e1] debit [e1b] cash for what came in. [e2] Debit [e2b] accumulated depreciation for $35,000, [ti3] to take it out. [e3] Credit [e3b] equipment for the full cost, $50,000. [e4] And credit [e4b] the gain, to balance. [opi] That gain is part of [opi2] operating income, even though selling machines isn't Sloth's business.

## No buyer at all (other)

```screen
# What if __@ti1 a fire__ takes the machine?
[left 38]
image burned-machine 1:1 w=480
[right]
big @ivc An __@ivc2* involuntary conversion__
list plain
- @ins The insurer pays __@ins2 $60,000__
- @bk The book value is still __@bk2 $15,000__
- @fg So there is a __@fg2* gain of $45,000__
--- @three
# Three ways to go, and __@ti2 one rule__
table The lock machine | Comes in | Book value | Gain
- @r1 Sold | $20,000 | $15,000 | $5,000
- @r2 Burned, with insurance | 60,000 | 15,000 | ((@r45 45,000))
- @r3 Scrapped, fully depreciated | __@r3a 0__ | 0 | __@r3b 0__
--- @nm
# Spending the money __@ti3=yellow does not undo the gain__
[left 38]
image factory-machine 1:1 w=480
[right]
list plain
- @nm1 Sloth Security buys __@nm2 a new machine__ // with the $60,000
- @nm3 It still records __@nm4* the $45,000 gain__
```

What if there's no buyer, and [ti1] a fire takes the machine? [ivc] That's called an [ivc2] involuntary conversion. [ins] The insurer pays [ins2] $60,000. [bk] The book value is still [bk2] $15,000, [fg] so Sloth has a gain of [fg2] $45,000. [three] It's [ti2] one rule for all of them: what comes in, less the book value. [r1] Sold, the gain is $5,000. [r2] Burned, it's [r45] $45,000. [r3] And if a machine is fully depreciated, and you scrap it for [r3a] nothing, there's [r3b] no gain and no loss. [nm] Here's what people get wrong. [nm1] Sloth spends the insurance money on [nm2] a new machine. Does that cancel the gain? No, [ti3] it doesn't. In U.S. GAAP, [nm3] you record [nm4] the whole gain, and the new machine is a separate purchase.

## Leaving, but not for sale (abandon)

```screen
# A machine to throw away __@ti1=yellow is not for sale__
[left 38]
image worn-machine 1:1 w=480
[right]
list plain
- @ab Sloth Security will __@ab2 stop using it // in two years__, and scrap it
- @ab3 So it is still __@ab4* held for use__
- @ab5 Its depreciation __@ab6 goes on, faster__
--- @ch
# So __@ti2 the last two years__ take all of it
chart h=440 x=0..5 y=0..100:20 $ xt="0 Now, 1 1 year, 2 2 years, 3 3 years, 4 4 years, 5 5 years"
- @c5 (hl@c18) line gray 0,90 5,0 at=2.75,52 ;; Before: $18,000 a year
- @c2 (hl@c45) line dark 0,90 2,0 at=0.12,15 ;; Now: $45,000 a year
small @ch On the books, in thousands
text @est A change in estimate: __@est2* the earlier years stay__
--- @id
# And a machine that is __@ti3 idle for now__?
[left 38]
image covered-machine 1:1 w=480
[right]
list plain
- @id1 Turned off for a few months, // while __@id2 orders are slow__
- @id3 Still __@id4 held for use__
- @id5 __@id6* Keep depreciating it__
```

Some machines leave, but nobody buys them. Say that Sloth [ab] will [ab2] stop using an old machine in two years, and scrap it. Is it held for sale? No, because [ti1] nothing will be sold. [ab3] It's still [ab4] held for use, [ab5] and its depreciation [ab6] goes on, faster. [ch] The machine is on the books at $90,000. [c5] It had five years left, so that was [c18] $18,000 a year. [c2] Now [ti2] two years have to take all of it, so it's [c45] $45,000 a year. [est] That's a change in estimate, so [est2] the earlier years stay as they are. [id] And what about a machine that's [ti3] idle for now? [id1] Sloth turns it off for a few months, while [id2] orders are slow. [id3] It's still [id4] held for use, [id5] so [id6] keep depreciating it.

## The whole thing on one screen (recap)

```screen
# An asset on its way out, __@ti1 step by step__
recap
- @p1 :list-checks: Held for sale | Passes __@p1b* all six tests__
- @p2 :scale: On the books at | __@p2b* The lower__ of two numbers
- @p3 :calendar-off: Depreciation | __@p3b=yellow* Stops__
- @p4 :trending-up: A later gain | __@p4b* Up to the old loss__
- @p5 :undo-2: You keep it after all | As if it was __@p5b* never for sale__
- @p6 :truck: The day it goes | What comes in, less __@p6b* book value__
```

Here it is on one screen, [ti1] step by step. [p1] An asset is held for sale when it passes [p1b] all six tests. [p2] Then it's on the books at [p2b] the lower of its carrying amount, or its fair value less the costs to sell. [p3] Its depreciation [p3b] stops. [p4] If it's worth more later, you can record a gain, [p4b] up to the old loss. [p5] If you keep it after all, treat it as if it was [p5b] never for sale, but don't go above its fair value. [p6] And on the day it goes, the gain is what comes in, less [p6b] the book value.

## Where to go next (outro)

[links] So when an asset is on its way out, ask what it'll bring in. [next] In the next video, a whole plant is impaired, not just one machine, and we'll share the loss over its long-lived assets. [date] Bye for now.
