---
number: 2.2
title: The income statement: // single-step and multiple-step
subtitle: One trial balance, built two ways
bear: bicycle
voice: Reece
spoken: shine
links: Income Statement: the chapter and its practice questions
---

## One truck, two answers (hook)

```screen
# Two ways to show __@ti1 what a company earned__
cards h=280
- @one ![one-step] __@one+0.3* Single-step__ ;; One subtraction
- @many ![many-steps] __@many+0.3* Multiple-step__ ;; Stops on the way
text @al GAAP __@al+0.4 allows both__
--- @real
# Two real companies, __@ti2 two shapes__
cards h=250
- @xo ![refinery] {exxonmobil} ;; Everything in, everything out, // __@xo2* one subtraction__
- @lu ![yoga-shop] {lululemon} ;; It stops at __@lu2 gross profit__, // and again at __@lu3* operating income__
--- @tr
# What is __@ti3 operating income__?
[left 34]
image truck-sale 1:1 w=450
[right]
table __@tr0 Kodiak Corp.__ | Without the gain | With it
- @tr1 From the shops | $95,000 | $95,000
- @tr2 From the truck | @q1! | @q2! 20,000
- (double) @q1! Operating income | @q1! ((@q1+0.5=black $95,000)) | @q2! ((@q2+0.5=black $115,000))
```

An income statement shows [ti1] what a company earned in a year, and there are two ways to lay it out. [one] Single-step has one subtraction. [many] Multiple-step stops on the way, to show you more. [al] GAAP allows both, and the exam can ask about either one. [real] Real companies use both, too. [xo] ExxonMobil puts everything in, and takes everything out, [xo2] with one subtraction. [lu] lululemon, which sells sports clothes, stops at [lu2] gross profit, [ti2] and again at [lu3] operating income. [tr] That second stop, [ti3] operating income, is what the company earned by running its business. It's also where people lose points. Say that [tr0] Kodiak Corp. sells bicycles. [tr1] After all the costs of running its shops, it has $95,000 left. [tr2] It also sold an old truck, at a gain of $20,000. So is its operating income [q1] $95,000, [q2] or $115,000? [title] In this video, we'll look at [four net] what goes on the statement, and how. We'll build it [single multi] both ways from the same numbers, and find out [place] where that gain belongs. Then come [sales] net sales and shipping, [rare] a loss that hardly ever happens, and [inside] a new note that opens up the expenses.

## Four kinds of items (four)

```screen
# Everything on it is __@ti1 one of four things__
cards h=200
- @f1 ![bike-buyer] __@f1+0.3* Revenues__ ;; Selling bicycles
- @f2 ![pay-window] __@f2+0.3* Expenses__ ;; Bicycles, // wages, rent
- @f3 ![truck-sale] __@f3+0.3* Gains__ ;; Selling a truck
- @f4 ![gavel] __@f4+0.3* Losses__ ;; Settling a lawsuit
text @f5 The first two are __@f5+0.6 the main business__. The others are __@f6 on the side__.
--- @xc
# An expense is a cost that is __@ti3 used up__
cards h=220
- @xc1 ![insurance] Prepaid insurance ;; becomes __@xc1+0.8 insurance expense__
- @xc2 ![bike-line] Inventory ;; becomes // __@xc2+0.8* cost of goods sold__
- @xc3 ![delivery-truck] A truck ;; becomes __@xc3+0.8 depreciation__
text @xc4 When the money was paid __@xc4+0.5=yellow* does not matter__
--- @tb
# Kodiak Corp.'s accounts __@ti2 for the year__
[left 47]
table tight Credits |
- @cr Sales revenue | $600,000
- @cr2 Interest revenue | 5,000
- @cr3 Gain on sale of truck | 20,000
[right]
table tight Debits |
- @d1 Cost of goods sold | $360,000
- @d2 Selling expenses | 85,000
- @d2b Administrative expenses | 60,000
- @d3 Interest expense | 12,000
- @d3b Loss on investments | 8,000
- @d4 Income tax expense | 25,000
[full]
eq @ni __@ni+0.3 $625,000__ - __@nib $550,000__ | = ((@nic $75,000)) of net income
```

Everything on the statement is [ti1] one of four things. [f1] Revenues, which for Kodiak means selling bicycles, [f2] and expenses, which is what it costs to do that. [f3] Gains, such as selling a truck for more than its value on the books, [f4] and losses, such as settling a lawsuit. [f5] The first two come from the main business, [f6] and the other two happen on the side. [xc] When does a cost become an expense? When it's [ti3] used up. Until then, it's an asset. [xc1] Insurance that's paid in advance becomes insurance expense, a month at a time. [xc2] A bicycle is inventory until somebody buys it, and then it's cost of goods sold. [xc3] And a truck wears out a little every year, which is depreciation. [xc4] The day that you paid doesn't matter. [tb] Now, here's the part of Kodiak's trial balance that we need [ti2] for this year's statement. [cr] There are its sales, [cr2] a little interest, [cr3] and the gain on the truck. [d1] Then what the bicycles cost, [d2] the costs of selling them [d2b] and of running the company, [d3] interest, [d3b] a loss on some investments, [d4] and income tax. [ni] The credits come to $625,000, [nib] and the debits come to $550,000. Take one from the other, and Kodiak earned [nic] $75,000. Both ways have to end there.

## Two lines, or one (net)

```screen
# A sale takes two lines, and __@ti1 a gain takes one__
[left 46]
table tight Selling bicycles |
- @b1 Sales revenue | $600,000
- @b2 Cost of goods sold | (360,000)
text @b3 That is __@b3+0.3* gross__
[right]
stack max=35 Selling the truck for __@t0 $35,000__
- @t1 gray 15 __@t1+0.4 $15,000__ ;; Carrying amount
- @t2 green 20 __@t2+0.6 $20,000__ ;; Gain
text @t3 One line: that is __@t3+0.8* net__
--- @en
# The gain is __@ti2 what is left__
journal Kodiak Corp. sells the truck
- @e1 Dr __@e1+0.2 Cash__ | 35,000
- @e2 Dr __@e2+0.2 Accumulated depreciation__ | 45,000
- @e3 Cr __@e3+0.2 Equipment__ | 60,000
- @e4 Cr __@e4+0.3* Gain on sale of truck__ | 20,000
--- @pr
# "Proceeds" is __@ti3=yellow not income__
[left 38]
image cash 1:1 w=460
[right]
big @pr1 "Proceeds from selling // equipment, $35,000"
list plain
- @pr2 That is __@pr2+0.3=yellow only cash__
- @pr3 What counts is the gain, __@pr3+0.8* $20,000__
```

The main business and the side items also look different on the page. [b1] When Kodiak sells bicycles, it shows the whole sale, [b2] and the whole cost. [b3] That's gross. But it sold the truck [t0] for $35,000, and its carrying amount, the value on the books, [t1] was $15,000. [t2] That's a gain of $20,000, [ti1] and it's all you'll see. [t3] One line, and that's net. [en] In the entry, [e1] debit cash for the $35,000. [e2] Take off the truck's depreciation, $45,000, [e3] and take off its cost, $60,000. [e4] The gain is [ti2] what's left, $20,000. There's no revenue, and no cost of trucks sold. [pr] So watch out for this one on the exam. [pr1] A list says "proceeds from selling equipment," and asks for total revenues and gains. [pr2] Proceeds are just cash, [ti3] and they aren't income. [pr3] Only the gain counts.

## Single-step (single)

```screen
# Single-step: __@ti1 two totals__
[left 47]
table tight Revenues and gains |
- @s1 Sales revenue | $600,000
- @s1b Interest revenue | 5,000
- @s1c Gain on sale of truck | 20,000
- (total) @t1 Total | __@t1+0.4 $625,000__
[right]
table tight Expenses and losses |
- @s2 Cost of goods sold | $360,000
- @s2b Selling expenses | 85,000
- @s2c Administrative expenses | 60,000
- @s2d Interest expense | 12,000
- @s2e Loss on investments | 8,000
- (total) @t2 Total | __@t2+0.4 $525,000__
--- @pre
# Then __@ti3 one subtraction__, and tax
stack max=625 Revenues and gains, $625,000
- @pre gray 525 $525,000 ;; Expenses and losses
- @tax gray 25
- @nt green 75 __@nt+0.4* $75,000__ ;; Net income
eq @pb $625,000 - $525,000 = ((@pb+0.6 $100,000)) before tax
eq @tax $100,000 - $25,000 of tax = ((@nt+0.8 $75,000))
--- @ex
# ExxonMobil's statement works __@ti2 the same way__
logo exxonmobil
table ExxonMobil, 2025, in billions |
- @x1 Total __@x1+0.4 revenues and other income__ | $332
- @x2 Total __@x2+0.4 costs and other deductions__ | (291)
- (total) @x3 __@x3+0.2=arrow Income before income taxes__ | ((@x3b $41))
text @x4 There is __@x4+0.4=yellow* no gross profit__, and __@x5=yellow* no operating income__
small Rounded, from ExxonMobil's Form 10-K for 2025
```

Now build it the short way. Put all the revenues and gains together: [s1] the bicycles, [s1b] the interest, [s1c] and the truck. [t1] That's $625,000. Then put all the expenses and losses together, except for income tax: [s2] what the bicycles cost, [s2b] selling, [s2c] administration, [s2d] interest, [s2e] and the loss on investments. [t2] That's $525,000. So there are [ti1] two totals. [pre] Then you [ti3] subtract once, [pb] and that's $100,000 before tax. That one subtraction is the single step. [tax] Income tax gets a line of its own, $25,000, [nt] and there's our $75,000. [ex] ExxonMobil's statement [ti2] works like that. [x1] In 2025, everything that came in was $332 billion. [x2] Everything that it took out, from crude oil to interest, was $291 billion. [x3] That leaves [x3b] $41 billion, before income taxes. It's quick to read. [x4] But there's no gross profit, [x5] and no operating income, so you can't see at a glance what the main business made.

## Multiple-step (multi)

```screen
# First stop: __@ti1 the main business__
statement Kodiak Corp. ;; Income statement, Year 2
- @m1 Sales revenue | $600,000
- @m2 Cost of goods sold | (360,000)
- @gp (total) __@gp+0.4* Gross profit__ | 240,000
- @m3 Selling expenses | (85,000)
- @m4 Administrative expenses | (60,000)
- @m5 __@m5+0.4=yellow* Gain on sale of truck__ | 20,000
- @oi (total) __@oi+0.4* Operating income__ | $115,000
--- @ha
# Then __@ti2 everything else__, and tax
statement Kodiak Corp. ;; Income statement, Year 2, continued
- @ha Operating income | $115,000
- @o1 __@o1+0.3 Interest revenue__ | 5,000
- @o2 __@o2+0.3 Interest expense__ | (12,000)
- @o3 __@o3+0.3 Loss on investments__ | (8,000)
- @pt (total) __@pt+0.4* Income before income taxes__ | 100,000
- @tx __@tx+0.3 Income tax expense__ | (25,000)
- @nn (double) __@nn+0.4* Net income__ | $75,000
--- @ll
# lululemon shows you __@ti3 every stop__
logo lululemon
bridge h=430 $
- @ll+0.4 (start) Net // revenue | 11.1
- @l1 dark Cost of // goods sold | -4.8
- @l2 (total) green __@l2+0.6* Gross // profit__ | 6.3
- @l3 dark Operating // costs | -4.1
- @l4 (total) green __@l4+0.6* Income from // operations__ | 2.2
- @l5 dark Tax and // other, net | -0.6
- @l6 (total) Net // income | 1.6
small In billions, rounded, from lululemon's Form 10-K for fiscal 2025
```

Now the long way, which the exam asks about more often. [m1] Start with sales, [m2] and take off only what the bicycles cost. [gp] That's gross profit, $240,000. [m3] Then take off selling [m4] and administrative expenses. [m5] And here's the truck. The gain goes in this part, and I'll show you why in a minute. [oi] So [ti1] operating income is $115,000. [ha] From there on, it's [ti2] everything else. [o1] Interest that Kodiak earned, [o2] interest that it paid, [o3] and the loss on its investments. [pt] That brings us to $100,000 before tax, the same as before. [tx] Take off the tax, [nn] and it's $75,000 again. Only the stops are different. [ll] lululemon's statement shows what [ti3] those stops are for. In fiscal 2025, it sold $11.1 billion. [l1] The clothes cost $4.8 billion, [l2] so it kept $6.3 billion, more than half. That's what it makes on the clothes. [l3] Running the business took $4.1 billion, [l4] and left $2.2 billion. That's what it makes as a business. [l5] Then came tax and a few other items, [l6] and net income was $1.6 billion.

## Where the gain goes (place)

```screen
# Equipment gains are __@ti1 operating__
buckets h=180
- @up ![truck-sale] __@up+0.3* In operating income__ ;; Whenever it is shown
  - @u1 Selling __@u1+0.8 property, plant, // and equipment__, at a gain or loss
  - @u2 Impairment of an asset // that it __@u2+0.8 still uses__
- @dn ![shares] __@dn+0.3=yellow* Below it__ ;; The usual other items
  - @n1 __@n1+0.2 Interest__ and dividends
  - @n2 Gains and losses on __@n2+0.6 investments__
--- @why
# The gain __@w4 corrects old depreciation__
stack max=45 Depreciation of the truck, over the years
- @w1 gray 45 __@w1+0.6 $45,000__ ;; Operating expense
stack max=45 What it really lost: __@w2 $60,000 - $35,000__
- @w2b gray 25 __@w2b+0.4 $25,000__ ;; Cost, less the sale price
- @w3 green 20 __@w3+0.6* $20,000__ ;; The gain
--- @an
# Leave it out, and __@ti2=yellow only one line looks wrong__
table Kodiak Corp., Year 2 | Gain below | Gain inside
- @a1 Operating income | ((@a1b=black $95,000)) | ((@a1+1.4 $115,000))
- @a2 Income before income taxes | $100,000 | $100,000
- @a3 Net income | $75,000 | $75,000
text @a4 Net income __@a4+0.4=yellow* will not show you the mistake__
--- @od
# Know __@ti3 the order__
table | It takes you to
- @od1 Net sales, less cost of goods sold | @o1b! __@o1b+0.2* Gross profit__
- @od2 Operating expenses, // and __@od2c gains or losses on equipment__ | @o2b! __@o2b+0.2* Operating income__
- @od3 Interest, investments, and income tax | @o3b! __@o3b+0.2 Income from continuing operations__
- @od4 __@od4+0.3 Discontinued operations__, net of tax | @o4b! __@o4b+0.2* Net income__
```

Why was the truck up there? Because GAAP says so. [up] If a statement shows operating income, two things have to be inside it. [u1] One is [ti1] a gain or loss on selling property, plant, and equipment. [u2] The other is an impairment loss, which is a write-down, on something that the company still uses. [dn] What usually goes below [n1] is interest and dividends, [n2] and gains and losses on investments. [why] The truck's place makes sense, too. [w1] Over the years, Kodiak took $45,000 of depreciation on it, and that was an operating expense. [w2] But the truck cost $60,000, and it sold for $35,000. [w2b] So it really lost only $25,000. [w3] The gain is the other $20,000. [w4] It corrects the old depreciation, so it goes in the same part. [an] So here's the answer from the start of this video. [a1] It's $115,000. If you said [a1b] $95,000, you left out the gain, and you're not alone. [a2] Look at what the mistake does. Income before tax is the same either way, [a3] and so is net income. [ti2] [a4] The bottom of the statement won't tell you that something's wrong. [od] For the exam, know [ti3] the order. [od1] Net sales, less cost of goods sold, gives you [o1b] gross profit. [od2] Then operating expenses, [od2c] and any gain or loss on equipment, take you to [o2b] operating income. [od3] Next come interest, investments, and income tax, and that's [o3b] income from continuing operations. [od4] And if the company let go of a whole business, there are discontinued operations. They're last, [o4b] just before net income.

## Net sales and shipping (sales)

```screen
# Sales start from __@ti1 net__, not gross
table Kodiak Corp., Year 2 |
- @g1 Gross sales | $615,000
- @g2 Returns and allowances | (10,000)
- @g3 Sales discounts | (5,000)
- (total) @g4 __@g4+0.2=arrow Net sales__ | ((@g4+1 $600,000))
text @g5 They __@g5+0.4* reduce revenue__. They are __@g5+1.4=yellow* not expenses__.
--- @sh
# It pays for shipping __@ti2 twice__
svg h=400
<g data-at="sh"><picture name="factory" x="170" y="190" width="240" height="220" /><text x="170" y="336" text-anchor="middle">Supplier</text></g>
<g data-at="sh+0.3"><picture name="bike-shop" x="790" y="190" width="260" height="220" /><text x="790" y="336" text-anchor="middle">Kodiak Corp.</text></g>
<g data-at="sh+0.6"><picture name="bike-buyer" x="1410" y="190" width="240" height="220" /><text x="1410" y="336" text-anchor="middle">Customer</text></g>
<road y="200" from="320" to="630" data-at="fi" /><g data-at="fi"><text x="475" y="150" text-anchor="middle" font-weight="500">Freight-in</text></g>
<g data-at="fi2"><text x="475" y="270" text-anchor="middle" hl="fi2+0.3">Cost of goods sold</text></g>
<road y="200" from="950" to="1260" data-at="fo" /><g data-at="fo"><text x="1105" y="150" text-anchor="middle" font-weight="500">Freight-out</text></g>
<g data-at="fo2"><text x="1105" y="270" text-anchor="middle" hl="fo2+0.3">Selling expense</text></g>
</svg>
--- @mx
# __@mx1=yellow $9,000__ of freight-out __@ti4=yellow in the wrong place__
table Kodiak Corp., Year 2 | Right | Wrong
- @mx1b Cost of goods sold | $360,000 | @mx1b! $369,000
- @mx2 Gross profit | $240,000 | ((@mx2+0.8=black $231,000))
- @mx3 Operating income | $115,000 | $115,000
text @mx4 One subtotal is wrong, and __@mx4+0.4=yellow* the rest look fine__
--- @co
# Where the __@ti3 $360,000__ comes from
table Cost of goods sold |
- @c1 Inventory at the start | $70,000
- @c2 Purchases, less returns and discounts | 363,000
- @c3 __@c3+0.4* Freight-in__ | 12,000
- @c4 Inventory at the end | (85,000)
- (total) @c5 Cost of goods sold | ((@c5+0.8 $360,000))
```

Now back to the top of the statement. [g1] Kodiak's customers bought $615,000 of bicycles. [g2] But some came back, [g3] and some customers got a discount for paying early. [g4] So the statement [ti1] starts from net sales, $600,000. [g5] Returns and discounts reduce revenue. They aren't expenses. [sh] Then there's shipping, which Kodiak pays for [ti2] twice. [fi] Freight-in brings the bicycles from the supplier. [fi2] That's part of what they cost, so it ends up in cost of goods sold. [fo] Freight-out takes them to customers, [fo2] and that's a selling expense. [mx] What if you mix them up? Say that [mx1] $9,000 of freight-out [ti4] ends up in cost of goods sold. [mx1b] That line goes up to $369,000.  [mx2] Then gross profit is $231,000, which is $9,000 too low. [mx3] Operating income is right, because the selling expenses are too low by the same amount. [mx4] That makes it an easy mistake to miss. [co] And where did that [ti3] $360,000 come from? [c1] Start with the inventory that Kodiak had, [c2] add what it bought, [c3] and the freight-in, [c4] and take away what's still in the shop. [c5] What's gone is the cost of goods sold.

## A loss that hardly ever happens (rare)

```screen
# A flood, in a town that __@ti1 never floods__
[left 38]
image flooded-bikes 1:1 w=490
[right]
big @fl1 Say it costs the company // __@fl1+0.8 $40,000__
list plain
- @fl2 It can have __@fl2+0.4 a line of its own__, // or a note
- @fl3 It stays __@fl3+0.4* with everything else__
--- @st
# Reported __@ti2 before tax__
statement Kodiak Corp. ;; If the flood had happened
- @st+0.4 Income before the flood | $100,000
- @r1 __@r1+0.3* Flood loss__ | (40,000)
- @r2 (total) Income before income taxes | 60,000
- @r3 Income tax expense, at 25% | (15,000)
- @r4 (double) __@r4+0.4* Income from continuing operations__ | $45,000
--- @xt
# "Extraordinary" is __@ti3=yellow always wrong__
table The wrong answer |
- @w1 Extraordinary loss, net of tax | ((@w1+1.2=black $30,000))
text @w2 GAAP __@w2+0.4=yellow* no longer has that section__
text @w3 Only __@w3+0.4* discontinued operations__ are shown net of tax
```

What if something happens that almost never does? [fl1] Say a flood costs Kodiak $40,000, in a town that [ti1] never floods. [fl2] It can have its own line, or a note. [fl3] But it stays with everything else, [st] and [ti2] it's shown before tax. [r1] So take off the whole $40,000. [r2] Income before taxes is $60,000, [r3] and the tax on that, at 25%, is $15,000. [r4] What's left, $45,000, is called income from continuing operations. [xt] Years ago, there was a section at the bottom for this. [w1] You'd have seen an extraordinary loss, net of tax, of $30,000. [w2] GAAP doesn't have that anymore, [ti3] but wrong answers still do. [w3] The only thing on this statement that's net of tax is discontinued operations.

## What is inside an expense (inside)

```screen
# A new note opens up __@ti1 the expense lines__
cards h=165
- @k1 ![packages] Inventory bought
- @k2 ![pay-window] Employee pay
- @k3 ![factory-machine] Depreciation
- @k4 ![software-box] Amortization
- @k5 ![oil-pump] Depletion
--- @pu
# __@ti4 One line__ on the statement, __@ti2 three in the note__
table If Kodiak Corp. were public |
- @p1 __@p1+0.3 Employee compensation__ | $50,000
- @p2 __@p2+0.3 Depreciation__ | 10,000
- @p3 Everything else, __@p3+0.6* described in words__ | 25,000
- (total) @p5 Selling expenses | ((@p5+0.6 $85,000))
--- @wh
# Who does it, and __@ti3 from when__?
[left 38]
image notes 1:1 w=460
[right]
big @wh1 __@wh1+0.8* Public business entities__ only
list plain
- @wh2 For a calendar-year company, // it starts with __@wh2+1.2* the 2027 statements__
- @wh3 The statement itself __@wh3+0.4 does not change__
- @wh4 __@wh4+0.3 Total selling expenses__ go in, too
```

One more thing, and it's new. A line like selling expenses [ti1] doesn't say what's inside it. So now a note has to. It breaks out five things: [k1] inventory that the company bought, [k2] what it paid its employees, [k3] depreciation, [k4] amortization, [k5] and, for oil and gas mostly, depletion. [pu] Say that Kodiak were a public company. Its $85,000 of selling expenses would [ti4] still be one line on the statement, but [ti2] the note would split it. [p1] $50,000 was pay for the people in the shops, [p2] $10,000 was depreciation, [p3] and the other $25,000 is described in words. [p5] It all adds up to the same $85,000. [wh] And who has to do it? [wh1] Only public companies, or public business entities, as the rule calls them. [wh2] If the year ends in December, it [ti3] starts with the statements for 2027. [wh3] The statement itself doesn't change. It's all in the notes, [wh4] along with total selling expenses.

## The whole thing on one screen (recap)

```screen
# The income statement, two ways
recap
- @r1 :receipt-text: Revenues and expenses | @r1b __@r1b* Gross__, on separate lines
- @r2 :scissors: Gains and losses | @r2b __@r2b* Net__, on one line
- @r3 :minus: Single-step | @r3b Two totals, __@r3b+0.6* one subtraction__
- @r4 :footprints: Multiple-step | @r4b __@r4b+0.6 Gross profit__, then __@r4c* operating income__
- @r5 :truck: Gain on equipment | @r5b __@r5b* Inside__ operating income
- @r6 :cloud-lightning: A rare loss | @r6b __@r6b+0.2* Before tax__, with everything else
```

Here it is on one screen. [r1] Revenues and expenses are [r1b] gross, on separate lines. [r2] Gains and losses are [r2b] net, on one line. [r3] Single-step means [r3b] two totals, and one subtraction. [r4] Multiple-step stops at [r4b] gross profit, and then at [r4c] operating income. [r5] A gain on equipment goes [r5b] inside operating income. [r6] And a loss that's rare [r6b] stays with everything else, before tax.

## Where to go next (outro)

[links] So the next time you see a truck in a question about bicycles, you'll know where it goes. [next] In the next video, a company lets go of a whole business, and its income statement splits in two.
