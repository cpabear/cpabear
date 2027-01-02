---
number: 4.1
title: Whose inventory is it? // Shipping terms and consignment
subtitle: Do not ask where the goods are. Ask who owns them
bear: biplane
voice: Wren
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## Two questions about inventory (hook)

```screen
# Inventory is __@ti1 goods to sell__
[left 38]
image warehouse 1:1 w=500
[right]
big @two __@twq Two questions__ at the end of each year
list plain
- @who __@w0* Whose is it?__
- @what And __@c0* what did it cost?__
--- @tjx
# TJX counts goods that __@ti2 have not arrived__
logo tjx
stack max=7.3 Inventory on January 31, 2026: __@tot2 about $7.3 billion__
- @stores gray 5.5 $5.5 billion ;; In __@stc stores and distribution centers__
- @way green 1.8 __@x18 $1.8 billion__ ;; __@otw Still on the way__
small Rounded, from TJX's Form 10-K for fiscal 2026
--- @quo
# How can it count them __@ti3 before they get there__?
logo tjx
[left 38]
image ship 1:1 w=480
[right]
big @own Because it __@own2* already owns them__
text @mea Title means __@mea2 legal ownership__
text @rec "TJX records inventory at the time // __@tt=line title transfers__, which is typically at // the time __@shp=line when inventory is shipped__."
small TJX's Form 10-K for fiscal 2026
```

Inventory is the [ti1] goods that a company plans to sell, and the ones that it's still making. [two] When the year ends, there are [twq] two questions about it. [who] [w0] Whose is it? [what] And [c0] what did it cost? [tjx] Take {TJX|T J X}, the company behind T.J. Maxx and Marshalls. In January 2026, it had [tot2] about $7.3 billion of inventory. [stores] Most of it was in [stc] stores and distribution centers. [way] But [x18] $1.8 billion was [otw] still on the way, and it's in the total, even though it [ti2] hadn't arrived yet. [quo] How can a company count goods [ti3] before they get there? [own] Because it [own2] already owns them. Having title to something [mea] means that you're [mea2] the legal owner. [rec] And {TJX|T J X} records inventory when [tt] title transfers, which is typically [shp] when the goods are shipped. [title] In this video, we'll count [count] one company's goods, and then see who owns what's [buy sell] on a truck, or [consign] on somebody else's shelf. We'll [total] correct the count, and then work out [cost discount] what those goods cost.

## What a count can and cannot see (count)

```screen
# A manufacturer has __@ti1 three kinds of inventory__
cards h=250
- @raw ![canvas-rolls] __@raw+0.3* Raw materials__ ;; Not used yet
- @wip ![sewing-tent] __@wip+0.3* Work in process__ ;; Started, not finished
- @fin ![camp] __@fin+0.3* Finished goods__ ;; Ready to sell
text @sto A store that buys and resells has one kind: __@mer merchandise__
--- @night
# Panda Industries __@ti2 counts its warehouse__
[left 38]
image tent-count 1:1 w=480
[right]
doc Panda Industries' count ;; December 31, Year 1
- @night Canvas and poles | $90,000
- @night+0.6 Tents, half sewn | 40,000
- @night+1.2 Finished tents | 145,000
- @bag __@bag+0.3 Sleeping bags__ | 25,000
- @tt (total) In the warehouse | ((@tt+0.3 $300,000))
--- @rule
# A count sees only __@ti3=yellow what is in the building__
text @hold Goods belong to whoever __@hol* holds title__, // __@wev wherever they are__
buckets h=200
- @in ![warehouse] In the building
  - @in Some may be __@in2 somebody else's__
  - @tko Take them __@tko+0.4* out of the count__
- @out ![delivery-truck] Somewhere else
  - @out Some may be __@out2 Panda Industries'__
  - @ptn Put them __@ptn+0.4* into the count__
```

Panda Industries makes tents, so it has [ti1] three kinds of inventory. [raw] Raw materials, like canvas and poles. [wip] Work in process, the tents that are half sewn. [fin] And finished goods, the tents that are ready to sell. [sto] A store just has [mer] merchandise. [night] On December 31, Panda's crew [ti2] counts everything in the warehouse. There are the materials, the tents, [bag] and some sleeping bags. [tt] It comes to $300,000, at cost, and there isn't one mistake in it. [rule] But a count only sees [ti3] what's in the building. [hold] And goods belong to whoever [hol] holds title, [wev] wherever they happen to be. [in] So some goods in the building may belong to [in2] somebody else. [tko] Those come out. [out] And some of [out2] Panda's goods may be somewhere else. [ptn] Those go in.

## Goods on their way in (buy)

```screen
# FOB means __@ti1 free on board__
[left 38]
image packages 1:1 w=480
[right]
big @wrd The next words __@plc name a place__
list plain
- @tpl That place is where // __@tpl2* title passes__
- @who Before it, the goods are the seller's. // __@oth After it, they are the buyer's.__
--- @r1
# FOB names __@ti2 the place where title passes__
svg h=712 w=1680
<g data-at="r1"><text x="0" y="32" text-anchor="start" font-weight="500" hl="h1">FOB shipping point</text></g>
<g data-at="r1" data-fx="fade"><icon name="warehouse" x="54" y="148" size="72" /><icon name="warehouse" x="1626" y="148" size="72" /><text x="0" y="258" text-anchor="start" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="1680" y="258" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text></g>
<road y="184" from="172" to="1508" around="840" data-at="r1" />
<road y="184" from="172" to="1508" around="840" class="green" data-at="g1" />
<g data-at="r1+0.4" data-fx="left"><icon name="truck" x="840" y="144" size="78" /></g>
<g data-at="r1+0.4"><text x="840" y="258" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">$30,000 of canvas</text></g>
<arrow x="140" y="74" width="620" height="64" class="green" data-at="m1!" size="34" text="Title passes here" date="December 29" />
<path d="M143 74V218" pathLength="1000" data-at="m1!" data-fx="draw" data-d="0.6" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" />
<g data-at="y1" data-hide=""><text x="1680" y="32" text-anchor="end" font-weight="500" hl="y1+0.4">The buyer's: add $30,000</text></g>
<wave y="357" data-at="r1" />
<g data-at="r2"><text x="0" y="476" text-anchor="start" font-weight="500" hl="h2">FOB destination</text></g>
<g data-at="r2" data-fx="fade"><icon name="warehouse" x="54" y="592" size="72" /><icon name="warehouse" x="1626" y="592" size="72" /><text x="0" y="702" text-anchor="start" style="font-size:32px;fill:var(--quiet)">Supplier</text><text x="1680" y="702" text-anchor="end" style="font-size:32px;fill:var(--quiet)">Panda Industries</text></g>
<road y="628" from="172" to="1508" around="840" data-at="r2" />
<g data-at="r2+0.4" data-fx="left"><icon name="truck" x="840" y="588" size="78" /></g>
<g data-at="r2+0.4"><text x="840" y="702" text-anchor="middle" style="font-size:32px;fill:var(--quiet)">$20,000 of poles</text></g>
<path d="M1537 550V662" pathLength="1000" data-at="m2!+1.0" data-fx="draw" data-d="0.5" style="stroke-dasharray:1000;stroke:var(--green);stroke-width:6;fill:none" />
<arrow x="920" y="518" width="620" height="64" class="green" data-at="m2!" size="34" text="Title passes here" date="January 3" tip="plain" />
<g data-at="y2" data-hide=""><text x="1680" y="476" text-anchor="end" font-weight="500" hl="y2+0.4">The seller's: leave it out</text></g>
```

Start with what's on the road. The shipping papers say FOB, for [ti1] free on board, [wrd] and the next words [plc] name a place. [tpl] That's where [tpl2] title passes. [who] Before that place, the goods are the seller's. [oth] After it, they're the buyer's. [r1] Say that Panda bought $30,000 of canvas, FOB [h1] shipping point. That's where the trip starts. [m1] So title passes right there, at the supplier's dock, on December 29. [g1] From then on, the canvas is Panda's, for the whole trip. [y1] So on December 31, add the $30,000, even though nobody at Panda has seen it yet. [r2] Here's a second truck, with $20,000 of poles, FOB [h2] destination. That's where the trip ends. So [ti2] title doesn't pass until the poles [m2] reach Panda, on January 3. [y2] On December 31, they're still the supplier's. Leave them out.

## Goods on their way out (sell)

```screen
# Now two trucks __@ti1 are leaving__
[left 38]
image delivery-truck 1:1 w=480
[right]
text @s0 Both trucks left on __@s0b December 30__
big @s1 Sold, __@sp FOB shipping point__
text @s1a Title passed at Panda Industries' // own dock: __@s1b the customer's__
big @s2 Sold, __@sd FOB destination__
text @s2a Title passes when they arrive: // __@s2b* still Panda Industries'__
--- @cst
# Add __@ti2 the cost__, not the price
[left 38]
image camp 1:1 w=460
[right]
table The tents on that truck |
- @pr The customer will pay | ((@pr2=black $22,000))
- @co They cost Panda Industries | ((@co2 $14,000))
text @ns No sale yet, so __@add* add $14,000__
--- @tes
# Tesla's cars __@ti3 on the way to buyers__
logo tesla
[left 38]
image car-ship 1:1 w=480
[right]
list plain
- @tsr It records the sale // __@tsd* when the car is delivered__
- @tsf Until then, the car is in // __@tsg Tesla's own inventory__
text @tsq "Finished goods inventory includes // __@tsh=line products-in-transit to fulfill customer orders__"
small Tesla's Form 10-K for 2025
```

Panda has trucks [ti1] going out, too. [s0] Two of them left on [s0b] December 30, full of tents for customers. The rule stays the same. [s1] The first load was sold [sp] FOB shipping point. [s1a] So title passed at Panda's own dock, so they're [s1b] the customer's, and the count is right to leave them out. [s2] The second load was sold [sd] FOB destination. [s2a] The customer doesn't get title until it arrives, so those tents are [s2b] still Panda's. [cst] They go back in, at [ti2] their cost. [pr] The customer is going to pay [pr2] $22,000. [co] But they cost Panda [co2] $14,000, [ns] and there's no sale yet, so [add] add $14,000. [tes] Tesla is a good example. [tsr] It records a sale [tsd] when the car is delivered. [tsf] So a car that's [ti3] on its way to a buyer [tsg] is still in Tesla's inventory. [tsq] Its finished goods include [tsh] products in transit to customers.

## Goods on somebody else's shelf (consign)

```screen
# On consignment, the goods move and __@ti1 title stays__
svg h=500
<building x="0" y="20" width="600" height="270" data-at="cs" /><building x="980" y="20" width="600" height="270" data-at="cs" />
<g data-at="cs"><icon name="tent" x="110" y="176" size="92" /><icon name="tent" x="236" y="176" size="92" /><icon name="tent" x="362" y="176" size="92" /><icon name="tent" x="488" y="176" size="92" /></g>
<road y="222" from="660" to="920" data-at="cs2" />
<g data-at="cs2" data-fx="left"><icon name="tent" x="1217" y="176" size="92" class="green" /><icon name="tent" x="1343" y="176" size="92" class="green" /></g>
<g data-at="cs2"><text x="790" y="180" text-anchor="middle" hl="cs2+0.3">$18,000</text></g>
<g data-at="cs"><text x="300" y="366" text-anchor="middle" font-weight="500">Panda Industries</text><text x="1280" y="366" text-anchor="middle" font-weight="500" hl="shp">The outdoor shop</text></g>
<g data-at="or"><text x="300" y="426" text-anchor="middle" hl="or+0.2*">Consignor</text></g><g data-at="kt"><text x="300" y="484" text-anchor="middle" class="ax" hl="kt+0.2">Keeps title until a customer buys</text></g>
<g data-at="ee"><text x="1280" y="426" text-anchor="middle" hl="ee+0.2*">Consignee</text></g><g data-at="nev"><text x="1280" y="484" text-anchor="middle" class="ax" hl="nev+0.2">Never counts them</text></g>
text @non None sold by December 31, so Panda Industries __@a18* adds $18,000__
--- @bags
# Now __@ti2 turn it around__
[left 38]
image sleeping-bags 1:1 w=480
[right]
big @kod $25,000 of sleeping bags
list plain
- @kod They belong to __@kod2 Kodiak Partners__
- @kse Panda Industries is only the // __@kse2* consignee__ this time
- @kou So they __@kou2=yellow* come out__ of the count
--- @sig
# Signet holds jewelry that __@ti3 is not its own__
logo kay-jewelers
[left 38]
image jewelry-case 1:1 w=480
[right]
table January 31, 2026 |
- @sg1 On its balance sheet | ((@sg1b $1.9 billion))
- @sg2 On consignment, // __@sgn* not on its balance sheet__ | ((@sg2b $600 million))
small Rounded, from Signet Jewelers' Form 10-K for fiscal 2026
```

Next, goods on somebody else's shelf. [cs] In December, Panda sent some tents to an outdoor shop, [cs2] $18,000 of them, on consignment. [shp] The shop isn't buying them. It's selling them for Panda. [or] Panda is the consignor, and it [ti1] keeps title [kt] until the shop sells them. [ee] The shop is the consignee, [nev] and it never puts them in its own inventory. [non] None have sold by year-end, so Panda [a18] adds the $18,000 back. [bags] Now [ti2] turn it around. [kod] Those sleeping bags in Panda's warehouse belong to [kod2] Kodiak Partners. [kse] Panda is selling them for Kodiak, so this time it's the [kse2] consignee, [kou] and they [kou2] come out. [sig] Look at Signet, the company behind Kay and Zales. [sg1] In January 2026, it had [sg1b] $1.9 billion of inventory on its balance sheet. [sg2] It held another [sg2b] $600 million [ti3] on consignment, and that's [sgn] not on its balance sheet at all.

## From the count to the balance sheet (total)

```screen
# The balance sheet should say __@ti1 $337,000__
bridge h=420 max=350000 $
- @b0 (start) The count | 300,000
- @b1 Kodiak Partners' // sleeping bags | -25,000
- @b2 Canvas // coming in | +30,000
- @b3 Tents // going out | +14,000
- @b4 Tents // at the shop | +18,000
- @b5 (total) Panda Industries' // inventory | 337,000
text @bait The poles, and the tents sold FOB shipping point, __@bt=yellow change nothing__
--- @ent
# The canvas __@ti2 brings a bill with it__
journal December 31, Year 1
- @dr Dr __@dr+0.3 Raw materials inventory__ | 30,000
- @cr Cr __@cr+0.3 Accounts payable__ | 30,000
note @why Both sides of the balance sheet go up ;; The company __@ow owns the canvas__, and __@owe owes for it__.
--- @err
# If the count is wrong, __@ti3 so is the profit__
table What if... | Inventory | Profit
- @e1 It leaves out the tents // at the shop | @e1b __@e1b+0.2 $18,000 too low__ | @e1c __@e1c+0.2 $18,000 too low__
- @e2 It leaves in Kodiak Partners' // sleeping bags | @e2b __@e2b+0.2 $25,000 too high__ | @e2c __@e2c+0.2 $25,000 too high__
text @cg Cost that is not in ending inventory goes to __@cg2 cost of goods sold__
--- @miss
# Miss the canvas __@ti4 and its bill__
table What Panda Industries reports |
- @e3 Inventory | $30,000 __@e3b too low__
- @e4 Accounts payable | $30,000 __@e4b too low__
- @e5 (total) Profit | __@e5b=yellow* Right__
note @e6 The canvas is missing twice ;; __@e6a Not in purchases__, __@e6b and not in ending inventory__: cost of goods sold is right.
```

Now correct the count. [b0] It was $300,000. [b1] Take out $25,000 for Kodiak's sleeping bags. [b2] Add $30,000 for the canvas that's coming in, [b3] $14,000 for the tents that are going out FOB destination, [b4] and $18,000 for the tents at the shop. [b5] That's [ti1] $337,000. [bait] The poles, and the tents that went FOB shipping point, [bt] don't change anything. The exam gives you goods like those to see if you'll leave them alone. [ent] And the canvas [ti2] brings a bill with it. If Panda hasn't recorded it yet, it makes this entry. [dr] Debit raw materials inventory for $30,000. [cr] And credit accounts payable for $30,000. [why] So both sides of the balance sheet go up. Panda [ow] owns the canvas now, and it [owe] owes the supplier for it. [err] What if nobody had corrected the count? [cg] Any cost that isn't in ending inventory goes to [cg2] cost of goods sold, [ti3] so profit is wrong, too. [e1] Leave out the tents at the shop, [e1b] and inventory is too low. Cost of goods sold is too high, [e1c] and profit is $18,000 too low. [e2] Leave in Kodiak's sleeping bags, [e2b] and it goes the other way. [e2c] Profit is $25,000 too high. [miss] But what if Panda misses the canvas, [ti4] and its bill? [e3] Inventory is $30,000 [e3b] too low, [e4] and so is [e4b] accounts payable. [e5] But profit is [e5b] right. [e6] The canvas isn't [e6a] in purchases, [e6b] and it isn't in ending inventory, so it never touches cost of goods sold.

## When title is not enough (control)

```screen
# Sometimes you ask __@ti1 who controls the goods__
timeline 0..5
- @rep year gray 0..2.5 Year 2
- @rep year green 2.5..5 Year 3
- @rep 1.2 w=440 __@rp1 December 1__ ;; Sells tents for $80,000
- @ye 2.5 ^ w=440 __@ye+0.2 December 31__ ;; Whose are they?
- @rp2 3.9 w=440 __@rp2+0.2 March 1__ ;; Must buy them back for $83,000
text @nev2 They must go back, so the finance company __@nev3 never controls them__
big @loan This is not a sale. It is __@loan2* a loan__.
--- @lent
# So the entry is __@ti3 a loan, not revenue__
journal December 1, Year 2
- @j1 Dr __@j1+0.3 Cash__ | 80,000
- @j2 Cr __@j2+0.3* Liability to buy back the tents__ | 80,000
note @j3 The tents __@j3b do not move__ in the books ;; They stay in inventory, __@j3c at cost__.
--- @yend
# __@ti4 A month later__, it owes a little more
[left 38]
image loan 1:1 w=460
[right]
table December 31, Year 2 |
- @k2 Cash received | ((@k80=black $80,000))
- @k2m Interest for December ;; $3,000 over 3 months | ((@k2n=black $1,000))
- @k2b (total) Liability | ((@k2c $81,000))
text @k1 The tents are still in inventory, // at their cost of __@k1b $60,000__
--- @bill
# __@bh Bill-and-hold__: __@ti2* all four__ must be true
cards h=210
- @t1 ![inside-walls] __@t1+0.4 A real reason // to wait__
- @t2 ![tagged-tents] __@t2+0.3 Set aside as // the customer's__
- @t3 ![delivery-truck] __@t3+0.2 Ready to go__
- @t4 ![roped-tents] __@t4+0.4 Not for // anybody else__
text @one If __@one2=yellow* one fails__, they stay in Panda Industries' inventory
```

In two deals, title isn't enough, so ask [ti1] who controls the goods. [rep] In Year 2, on [rp1] December 1, Panda sells tents to a finance company for $80,000. [rp2] But it has to buy them back on March 1, for $83,000. [ye] So whose are they at year-end? [nev2] The finance company has to give them back, so it [nev3] never controls them. [loan] And Panda pays back more than it got, so this is really [loan2] a loan. [lent] So [ti3] there's no revenue, and no cost of goods sold. [j1] Debit cash for $80,000, because the money came in. [j2] And credit a liability, because the money has to go back. [j3] The tents [j3b] don't move in the books. They stay in Panda's inventory, [j3c] at what they cost. [yend] By year-end, [ti4] a month has gone by. [k2] The liability started at [k80] $80,000. [k2m] The extra $3,000 is interest over 3 months, so December gets [k2n] $1,000, [k2b] and Panda owes [k2c] $81,000. [k1] And the tents are still in its inventory, at the [k1b] $60,000 that they cost. [bill] The other deal is [bh] bill-and-hold. A customer buys tents, and asks Panda to keep them for a while. They're the customer's only if [ti2] four things are true. [t1] There's a real reason, like a shop that isn't finished. [t2] The tents are set aside as the customer's. [t3] They're ready to go. [t4] And Panda can't use them, or send them to anybody else. [one] If [one2] one of those fails, they stay in Panda's inventory.

## What goes into the cost (cost)

```screen
# Cost is what it takes to __@ti1 get goods ready to sell__
buckets h=190
- @inn ![canvas-rolls] __@inn+0.4* In inventory__
  - @i1 The price, __@i1b less discounts__
  - @i2 __@i2+0.2 Freight in__
  - @i3 __@i3+0.2 Labor and overhead__, // for a manufacturer
- @exp ![megaphone] __@exp+0.4=yellow* Expense now__
  - @x1 __@x1+0.2 Selling costs__
  - @x2 __@x2+0.2 Freight to customers__
  - @x3 __@x3+0.2 Abnormal waste__
--- @nor
# Fixed overhead goes by __@ti2* a normal year__
[left 38]
image factory 1:1 w=470
[right]
table A tent factory's fixed overhead |
- @n1 For the year | ((@n1b $200,000))
- @n2 Tents in a normal year | ((@n2b 10,000))
- @n3 (total) For each tent | ((@n3b $20))
--- @str
# A strike __@ti3=yellow does not make a tent cost $25__
stack max=200000 The same $200,000, in a year with only __@s8 8,000 tents__
- @st1 gray 160000 __@st1b $160,000__ ;; Into the tents, // still at __@st20* $20 each__
- @st2 green 40000 __@st2b $40,000__ ;; An expense // of the year
```

So now you know whose goods they are. What did they cost? Cost is what it takes to [ti1] get them ready to sell. [inn] That's [i1] the price, [i1b] less discounts, [i2] the freight to bring them in, [i3] and for a manufacturer, labor and overhead. [exp] What you spend to sell them is an expense right away: [x1] ads and commissions, and [x2] freight to customers. [x3] So is abnormal waste. [nor] Fixed overhead, like the factory's rent, is spread over [ti2] a normal year. [n1] Say it's [n1b] $200,000, [n2] and a normal year is [n2b] 10,000 tents. [n3] That's [n3b] $20 a tent. [str] Then a strike cuts one year to [s8] 8,000 tents. $200,000 over 8,000 tents would be $25 each. [ti3] But you don't do that. [st1] They still get [st20] $20 each, or [st1b] $160,000. [st2] The other [st2b] $40,000 is an expense of that year.

## If you miss the discount (discount)

```screen
# A discount for __@ti1 paying early__
[left 38]
image calendar 1:1 w=460
[right]
big @trm __@trm+0.3* 2/10, n/30__
list plain
- @tw 2% off, if you pay __@tw+0.4 within 10 days__
- @th The full price, __@th+0.4 within 30__
text @fif Panda Industries buys __@fif2 $50,000 of canvas__
--- @met
# Two ways to __@ti2 record it__
table | Gross method | Net method
- @g0 Record the canvas at | @g0b ((@g0b+0.2=black $50,000)) | @g0c ((@g0c+0.2 $49,000))
- @g1 Pay on time | @g1b Cost goes down // to __@g1b+0.4 $49,000__ | @g1c __@g1c+0.4 Nothing changes__
- @g2 Pay late | @g2b Cost stays // at __@g2b+0.4 $50,000__ | @g2c Cost stays at __@g2c+0.4* $49,000__
--- @lat
# Net method: __@ti3 paid late__, on day 25
journal
- @l1 Dr __@l1+0.3 Accounts payable__ | 49,000
- @l2 Dr __@l2+0.3* Purchase discounts lost__ | 1,000
- @l3 Cr __@l3+0.3 Cash__ | 50,000
note @l4 The $1,000 is __@l4x* an expense__ ;; It is the cost of __@l5 paying late__, not of the canvas.
```

Last, the discount. A supplier may offer one for [ti1] paying early. [trm] {2/10, n/30|two ten, net thirty} means [tw] 2% off if you pay within 10 days, [th] or the full price within 30. [fif] Panda buys [fif2] $50,000 of canvas on those terms. [met] There are two ways to [ti2] record it. [g0] The gross method starts at [g0b] $50,000. The net method starts at [g0c] $49,000, as if Panda will pay on time. [g1] If it does, [g1b] the gross method takes the discount off the cost, [g1c] and the net method is already there. [g2] If it pays late, [g2b] gross stays at $50,000, [g2c] and net stays at $49,000. [lat] So under the net method, where does the other $1,000 go? Say that Panda [ti3] pays on day 25. [l1] Debit the payable for $49,000. [l2] Debit purchase discounts lost for $1,000. [l3] And credit cash for the full $50,000. [l4] That $1,000 is [l4x] an expense, because it's the cost of [l5] paying late.

## The whole thing on one screen (recap)

```screen
# Whose is it, and what did it cost?
recap
- @r1 :truck: On the road, FOB shipping point | __@r1b* The buyer's__
- @r2 :map-pin: On the road, FOB destination | __@r2b* The seller's__
- @r3 :store: Out on consignment | __@r3b* The consignor's__, until it is sold
- @r4 :undo-2: Sold, and must be bought back | Still the seller's: __@r4b* a loan__
- @r5 :package-check: Cost | The price less discounts, plus // __@r5b* getting it ready to sell__
- @r6 :calendar-x: Discount missed, net method | __@r6b* An expense__, not inventory
```

Here's the whole thing. [r1] On the road, FOB shipping point, it's [r1b] the buyer's. [r2] FOB destination, it's [r2b] the seller's. [r3] Goods on consignment belong to [r3b] the consignor until they're sold. [r4] If you have to buy it back for the same price or more, it's [r4b] a loan. [r5] Cost is the price less discounts, plus [r5b] what it takes to get the goods ready to sell. [r6] And under the net method, a missed discount is [r6b] an expense.

## Where to go next (outro)

[links] So the next time you pass a truck on the highway in December, remember that somebody has to count what's in it. [next] In the next video, the same goods come in at three different prices, and we'll see which one goes out with the sale. [date] Before then, close your eyes and list today's main points.
