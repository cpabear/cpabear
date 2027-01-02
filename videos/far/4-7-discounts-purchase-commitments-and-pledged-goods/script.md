---
number: 4.7
title: Discounts, // purchase commitments, // and pledged goods
subtitle: Paying late, a promise to buy, and a sale that is really a loan
bear: flag
voice: Wren
spoken: shine
links: Inventory: the chapter, practice questions, and simulations
---

## Three deals that fool people (hook)

```screen
# Three deals make __@a0 inventory harder__
cards h=250
- @a1 ![early-discount-saved] __@a1b Pay early__ ;; A discount that __@a1c=yellow you then miss__
- @a2 ![contract] __@a2b Promise to buy__ ;; And then // __@a2c=yellow the price falls__
- @a3 ![guitar-pawn] __@a3b Sell__ ;; With a promise // to __@a3c=yellow buy it back__
```

Some deals make it hard to say what your inventory cost, [a0] or whether you've even sold it. Here are three. [a1] One. A supplier gives you a discount for [a1b] paying early, and [a1c] you miss it. [a2] Two. You [a2b] promise to buy goods at a set price, and then [a2c] the price falls. [a3] Three. You [a3b] sell goods, but you promise to [a3c] buy them back. [title] In this video, one company goes through all three. First comes [disc] the discount, [late] and what happens when you miss it, and [cost] what else goes into the cost. Then, [commit arrive] the promise to buy, and [protect] a sale that protects you. And last, [pledge] goods behind a loan, [back] the sale that isn't one, and [sheet] the whole balance sheet.

## A discount for paying early (disc)

```screen
# Polar Lumber Co. __@b1 buys some flooring__
[left 38]
image sawmill 1:1 w=500
[right]
big @b2 The invoice says __@b2b $80,000__
list plain
- @b3 The terms are __@b3b* 2/10, n/30__
- @b4 Pay within 10 days: __@b4b 2% off__
- @b5 If not, pay it all __@b5b within 30 days__
--- @ca
# What is __@ca1 the discount__ worth?
[left 38]
image early-discount-saved 1:1 w=470
[right]
eq @c1 $80,000 | @c1+0.5 × 2% | @c3 = ((@c3+0.3 $1,600))
eq @c4 $80,000 | @c4+0.3 - $1,600 | @c5 = ((@c5+0.3 $78,400))
text @c6 It is called __@c6b a cash discount__
--- @tw
# Two ways to write down __@tw1 the same purchase__
buckets h=200
- @g1 ![invoice] Gross method
  - @g2 Inventory goes in // at __@g2b* $80,000__
  - @g3 It drops only if the discount // __@g3b is really taken__
- @n1 ![early-discount-saved] Net method
  - @n2 Inventory goes in // at __@n2b* $78,400__
  - @n3 As if paying early // __@n3b were certain__
--- @dy
# Polar Lumber Co. __@dy1 pays on day 8__
journal Day 8, gross method
- @d1 Dr __@d1b Accounts payable__ | 80,000
- @d2 Cr __@d2b Inventory__ | 1,600
- @d3 Cr __@d3b Cash__ | 78,400
text @d4 Inventory is now __@d4b $78,400__ __@d5* under both methods__
```

Polar Lumber Co. sells wood, and on November 10, [b1] it buys some flooring. [b2] The invoice says [b2b] $80,000. [b3] The terms are [b3b] {2/10, n/30|two ten, net thirty}. [b4] That means, if you pay within 10 days, you get [b4b] 2% off. [b5] If you don't, the whole amount is due [b5b] within 30 days. [ca] So, what's [ca1] that discount worth? [c1] 2% of $80,000 [c3] is $1,600, [c4] which brings the price down [c5] to $78,400. [c6] This is called [c6b] a cash discount. [tw] There are two ways to write down [tw1] this purchase, and both are allowed. [g1] The gross method uses the full price. [g2] Inventory goes in at [g2b] $80,000, [g3] and it drops only if the discount [g3b] is really taken. [n1] The net method uses the lower price. [n2] Inventory goes in at [n2b] $78,400, [n3] as if paying early [n3b] were certain. [dy] Say that Polar [dy1] does pay early, on day 8. Under the gross method, [d1] debit [d1b] accounts payable for the full $80,000. [d2] Credit [d2b] inventory for the $1,600 discount, [d3] and credit [d3b] cash for $78,400. [d4] So inventory ends up at [d4b] $78,400, [d5] the same as under the net method. Pay on time, and the two agree.

## What if you pay late? (late)

```screen
# Polar Lumber Co. __@l0=yellow pays on day 25__
journal Day 25, net method
- @j1 Dr __@j1b Accounts payable__ | 78,400
- @j3 Dr __@j3b* Purchase discounts lost__ | 1,600
- @j2 Cr __@j2b Cash__ | 80,000
--- @wy
# Why isn't the $1,600 __@wy1 part of the cost__?
[left 38]
image bills 1:1 w=480
[right]
list plain
- @w1 The flooring is __@w1b no better__ than before
- @w2 The $1,600 is the price of __@w2b* paying late__
- @w3 So it is __@w3b an expense__ of the period
--- @cm
# Under the gross method, __@cm1=yellow you can't see it__
table Paid on day 25 | Gross | Net
- @t1 Inventory | @t1+0.2 __@t1b=yellow $80,000__ | @t2 ((@t2b $78,400))
- @t3 Expense | @t3+0.2 $0 | @t4 ((@t4b $1,600))
- @t5 (total) Paid in all | @t5+0.2 $80,000 | @t5+0.2 $80,000
text @nm The net method shows managers __@nm1* what late payments cost__
```

But say that Polar forgets, and [l0] pays on day 25. The discount is gone. Here's the entry under the net method. [j1] Debit [j1b] accounts payable for $78,400, the amount that Polar wrote down. [j2] Credit [j2b] cash for $80,000, the amount that it has to pay. [j3] And the $1,600 between them goes to [j3b] purchase discounts lost. [wy] That's an expense. Why isn't it [wy1] part of what the flooring cost? [w1] The flooring is [w1b] no better than it was. [w2] The extra $1,600 is the price of [w2b] paying late, [w3] so it's [w3b] an expense of this period. [cm] The gross method [cm1] hides this. [t1] Inventory [t1b] just stays at $80,000. [t2] Under net, it's [t2b] $78,400, [t3] with a separate expense [t4] of [t4b] $1,600. [t5] The cash paid is the same. [nm] But net shows managers [nm1] what late payments cost them.

## What else goes into the cost? (cost)

```screen
# Two more bills __@f0 for the flooring__
buckets h=230
- @f1 ![delivery-truck] Freight in: $2,400
  - @f3 It gets the goods __@f3b to your door__
  - @f4 So it is __@f4b* part of inventory__
- @f2 ![megaphone] Advertising: $1,000
  - @f5 It helps to __@f5b sell them__
  - @f6 So it is __@f6b=yellow an expense__
--- @su
# The flooring, __@su1 if the discount was missed__
bridge h=370 max=90000 $
- @s1 (start) Net price | 78,400
- @s2 Freight in | 2,400
- @s3 (total) Inventory, // net method | ((@s3b 80,800))
text @s4 Under the gross method, it is $80,000 + $2,400 = __@s4b $82,400__
--- @td
# A __@td1 trade discount__ is something else
[left 38]
image catalog 1:1 w=500
[right]
eq @r1 $100,000 | @r2 - 20% | @r3 = ((@r3+0.3 $80,000))
list plain
- @r1 The catalog's price, less __@r2b a big customer's discount__
- @r4 It comes off __@r4b before the invoice__
- @r5 So it is __@r5b* never in the books__
```

Now, two more bills come in [f0] for that flooring. [f1] Polar paid $2,400 to have it shipped to its warehouse, [f2] and $1,000 to advertise it. Which of them goes into inventory? [f3] The freight does. It gets the goods [f3b] to your door, [f4] so it's [f4b] part of what they cost. [f5] Advertising only helps to [f5b] sell them, [f6] so it's [f6b] an expense, under either method. [su] So let's put the cost together, [su1] with the discount missed. [s1] Start with the net price, $78,400. [s2] Add $2,400 of freight, [s3] and inventory is [s3b] $80,800. [s4] Under the gross method, it would be [s4b] $82,400. [td] One warning. A [td1] trade discount is something else. [r1] Say the supplier's catalog shows this flooring at $100,000, [r2] and [r2b] a big customer like Polar gets 20% off. [r3] That's how the invoice came to $80,000. [r4] A trade discount comes off [r4b] before the invoice is written, [r5] so it's [r5b] never in the books at all.

## A promise to buy (commit)

```screen
# Polar Lumber Co. __@k0 promises to buy cedar__
[left 38]
image contract 1:1 w=490
[right]
eq @k1 20,000 feet | @k2 × $6.00 | @k3 = ((@k3+0.3=black $120,000))
list plain
- @k4 It comes __@k4b on March 1__, in Year 2
- @k5 It __@k5b=yellow can't be canceled__
- @k6 It is a __@k6b* firm purchase commitment__
- @k7 Normally, nothing is booked // __@k7b until the wood comes__
--- @fa
# Then __@fa1=yellow the price falls__
[left 38]
image share-drop 1:1 w=490
[right]
list plain
- @x1 The contract says __@x1b $6.00__ a foot
- @x2 On December 31, cedar is worth __@x2b=yellow $5.10__
eq @x3 20,000 feet | @x3+0.5 × $0.90 | @x4 = ((@x4+0.3 $18,000))
--- @en
# The loss goes in the books __@en1 in Year 1__
journal December 31, Year 1
- @e1 Dr __@e1b Estimated loss on purchase commitment__ | 18,000
- @e2 Cr __@e2b Estimated liability on purchase commitment__ | 18,000
text @e3 The $120,000 is __@e3b=yellow not in the books__. No cedar has come yet
--- @fe
# What if it falls again __@fe1 in February__?
timeline pad=0 0..6.8 w=340
- @y1 year gray 0..3.0 Year 1
- @y2 year green 3.0..6.8 Year 2
- @y1 3.0 __@y1b December 31__ ;; $5.10: // __@y1c* a loss of $18,000__
- @y2 4.9 ^ __@y2b February 15__ ;; $4.80, before the // statements come out
text @y3 Year 1's loss is still $18,000. The rest belongs __@y3b* to Year 2__
```

The second deal is a promise. In October of Year 1, [k0] Polar signs a contract to buy cedar. [k1] It's for 20,000 feet, [k2] at $6 a foot, [k3] so $120,000. [k4] The wood comes [k4b] on March 1, in Year 2. [k5] And Polar [k5b] can't cancel. [k6] That makes it a [k6b] firm purchase commitment. [k7] Normally, you wouldn't book anything [k7b] until the wood comes. [fa] But then, [fa1] the price falls. [x1] Polar still has to pay [x1b] $6 a foot, [x2] and on December 31, cedar is worth [x2b] $5.10. [x3] So Polar loses 90 cents on each of 20,000 feet. [x4] That's $18,000. [en] And it books that loss [en1] in Year 1, the year when the price fell. [e1] Debit [e1b] estimated loss on purchase commitment, [e2] and credit [e2b] estimated liability on purchase commitment. [e3] Only the loss goes in. The $120,000 [e3b] stays out, because no cedar has come yet. [fe] What if the price drops again [fe1] in February, before the Year 1 statements come out? [y1] [y1b] Year 1's loss is measured on December 31, so it's [y1c] $18,000. [y2] The price on [y2b] February 15 is news about February, [y3] so that drop belongs [y3b] to Year 2.

## The day the cedar comes (arrive)

```screen
# __@vv March 1__: cedar is __@v0 still at $5.10__
eq @v5 20,000 feet | @v5+0.4 × $5.10 | @v5+0.8 = $102,000
journal March 1, Year 2
- @v1 Dr __@v1b* Inventory__ | 102,000
- @v2 Dr __@v2b Estimated liability on purchase commitment__ | 18,000
- @v3 Cr __@v3b Cash__ | 120,000
text @v4 Year 2 has __@v4b no loss__. Year 1 took it already
--- @lo
# What if cedar is __@lo1=yellow down to $4.80__?
journal March 1, Year 2
- @w1 Dr __@w1b* Inventory__ | 96,000
- @w2 Dr __@w2b Estimated liability on purchase commitment__ | 18,000
- @w3 Dr __@w3b=yellow* Loss on purchase commitment__ | 6,000
- @w4 Cr __@w4b Cash__ | 120,000
text @tt Each year takes __@tt1* its own part of the loss__
```

On [vv] March 1, the cedar comes, and Polar pays the $120,000 that it promised. Say that cedar is [v0] still worth $5.10 a foot. [v5] So 20,000 feet are worth $102,000. [v1] Debit [v1b] inventory for that, and not for what Polar pays. [v2] Debit [v2b] the liability for $18,000, because it's done its job. [v3] And credit [v3b] cash for the $120,000. [v4] So Year 2 has [v4b] no loss, because Year 1 already took it. [lo] Now say that cedar [lo1] is down to $4.80. [w1] The wood is worth only $96,000, so that's what goes in [w1b] inventory. [w2] The liability [w2b] still goes away, with the same $18,000. [w4] Credit [w4b] cash for $120,000. [w3] And this time, $6,000 is missing. That's [w3b] a loss in Year 2. [tt] So each year takes [tt1] its own part of the loss.

## A sale that protects you (protect)

```screen
# A second promise, __@o0 this time for oak__
stack max=200000 Polar Lumber Co. will pay $200,000
- @o2 gray 170000 __@o2b $170,000__ ;; What the oak is worth on December 31
- @o3 dark 30000 __@o3b=yellow $30,000__ ;; A loss?
--- @sa
# But the oak is __@sa1 already sold__
[left 34]
image builder 1:1 w=440
[right]
table Oak beams for a builder | Amount
- @p1 Firm sales contract | @p1+0.2 $260,000
- @p2 Cost to cut and deliver | @p2+0.2 (40,000)
- @p3 (total) What the oak brings in | ((@p3b $220,000))
- @p4 What the oak costs | __@p4b $200,000__
text @p5 All of the money comes back, // so there is __@p5b* no loss__
--- @hf
# What if the sale covers __@hf1=yellow only half__?
buckets h=200
- @h1 ![builder] The half that is sold
  - @h1b __@h1c No loss__
- @h2 ![sawmill] The half that is not
  - @h2b Half of $30,000 // is __@h2c=yellow* a $15,000 loss__
--- @up
# And what if the price __@up1 goes up__?
[left 38]
image handshake 1:1 w=500
[right]
big @u1 The contract is now a bargain
list plain
- @u2 There is __@u2b=yellow no gain__ to book yet
- @u3 The profit comes __@u3b when the goods are sold__
```

Does a lower price always mean a loss? No. There's one exception. [o0] Polar has also promised to buy some oak, for $200,000, and it can't cancel that, either. [o2] On December 31, the oak is worth [o2b] $170,000, [o3] so that looks like [o3b] a $30,000 loss. [sa] But Polar has [sa1] already sold that oak. [p1] A builder has signed a firm contract to buy it as beams, for $260,000. [p2] Cutting and delivering them will cost $40,000, [p3] so the oak brings in [p3b] $220,000. [p4] And it costs only [p4b] $200,000. [p5] Polar gets all of its money back, so there's [p5b] no loss, and the oak will go into inventory at its full price. [hf] What if the builder had ordered [hf1] only half as much? [h1] [h1b] Then the sale protects [h1c] that half, and nothing else. [h2] The other half has no buyer, [h2b] so half of the $30,000 [h2c] is a loss now. [up] And what if the price of oak [up1] goes up? [u1] Then Polar has a bargain, [u2] but there's [u2b] no gain to book. [u3] The profit comes later, [u3b] when it sells the goods.

## Goods behind a loan (pledge)

```screen
# Polar Lumber Co. __@g0 borrows from a bank__
[left 42]
image pledged-inventory-crate 1:1 w=520
[right]
list plain
- @g1 December 31: __@g1b a $100,000 loan__
- @g2 If it isn't repaid, the bank can take // __@g2b lumber that cost $140,000__
- @g3 That is called __@g3b* pledging__ the lumber
--- @ow
# Polar Lumber Co. __@ow1* still owns the lumber__
table December 31 | Where it goes | Amount
- @i1 The lumber | __@i1b Inventory__ | ((@i1c $140,000))
- @i2 The loan | __@i2b Notes payable__ | ((@i2c=black $100,000))
text @i3 The notes say __@i3b which goods are pledged__
```

The third kind of deal starts out simple. On December 31, [g0] Polar borrows [g1] [g1b] $100,000 from a bank. [g2] If Polar doesn't pay, the bank can take [g2b] some lumber that cost $140,000. [g3] That's called [g3b] pledging the lumber. [ow] So whose lumber is it? [ow1] It's still Polar's. [i1] It stays [i1b] in inventory, [i1c] at $140,000. [i2] The loan goes [i2b] in notes payable, [i2c] at $100,000. You show both, and never take one from the other. [i3] Then the notes to the statements say [i3b] which goods are pledged.

## The sale that isn't one (back)

```screen
# Polar Lumber Co. "sells" __@m0 some lumber__
timeline pad=0 0..7.0 w=340
- @m1 year gray 0..3.5 Year 1
- @m1 year green 3.5..7.0 Year 2
- @m1 1.4 __@m1b November 1__ ;; Gets __@m1c* $150,000__ for lumber // that cost $120,000
- @m2 5.9 __@m2b April 30__ ;; Has to buy it back // for __@m2c=yellow* $159,000__
text @mk It looks like __@mk1=yellow a sale with a $30,000 profit__
--- @pw
# It works like __@pw0 a pawnshop__
[left 48]
image guitar-pawn 4:3 w=660
[right]
list plain
- @pw1 You hand over __@pw1b your guitar__
- @pw2 You get __@pw2b cash__
- @pw3 You pay back __@pw3b a little more__
- @pw4 And you __@pw4b take it home__
big @pw5 You __@pw5b* borrowed money__
--- @ct
# So this is __@ct0 a loan, not a sale__
buckets h=200
- @ct1 ![forklift] Who controls the lumber?
  - @ct2 The finance company has to // __@ct2b give it back__
  - @ct3 So control __@ct3b* never passed__
- @ct4 ![coins] What is the extra $9,000?
  - @ct5 More to pay back // __@ct5b than it got__
  - @ct6 So that is __@ct6b* interest__
text @ct7 It is called __@ct7b a financing arrangement__
--- @nv
# November 1: __@nv1 cash in, and a debt__
journal November 1, Year 1
- @n1 Dr __@n1b Cash__ | 150,000
- @n2 Cr __@n2b* Liability to buy back the lumber__ | 150,000
text @n3 No revenue, and the lumber __@n3b stays in inventory, at $120,000__
--- @de
# December 31: __@de1 two months of interest__
eq @i1 $9,000 | @i1+0.4 ÷ 6 months | @i2 = $1,500 a month | @i3 × 2 = ((@i3b $3,000))
journal December 31, Year 1
- @i4 Dr __@i4b Interest expense__ | 3,000
- @i5 Cr __@i5b Liability to buy back the lumber__ | 3,000
text @i6 The liability is now __@i6b* $153,000__
--- @ap
# April 30: __@ap1 the loan is paid off__
journal April 30, Year 2
- @r1 Dr __@r1b Interest expense__ (four months) | 6,000
- @r2 Dr __@r2b Liability to buy back the lumber__ | 153,000
- @r3 Cr __@r3b Cash__ | 159,000
```

Now the deal that fools people. [m0] [m1] On [m1b] November 1, Polar ships lumber that cost $120,000 to a finance company, and gets [m1c] $150,000. [mk] So it looks like [mk1] a sale with a $30,000 profit. But the contract also says that [m2] on [m2b] April 30, Polar has to buy the lumber back, for [m2c] $159,000. [pw] Think of [pw0] a pawnshop. [pw1] You hand over [pw1b] your guitar, [pw2] and you get [pw2b] some cash. [pw3] Later, you pay back [pw3b] a little more, [pw4] and you [pw4b] take the guitar home. [pw5] You didn't sell it. You [pw5b] borrowed money. [ct] Polar's deal is [ct0] the same. [ct1] The finance company can't use the lumber, or sell it on, [ct2] because it has to [ct2b] give it back. [ct3] So control [ct3b] never passed, and without that, there's no sale. [ct4] And what's the extra $9,000? [ct5] Polar pays back [ct5b] more than it got, [ct6] so that's [ct6b] interest. [ct7] It's called [ct7b] a financing arrangement. [nv] So on November 1, [nv1] here's all that happens. [n1] Debit [n1b] cash for $150,000, [n2] and credit [n2b] a liability. [n3] There's no revenue, and the lumber [n3b] stays in inventory, at the $120,000 that it cost. [de] By December 31, [de1] two months have gone by. [i1] Spread the $9,000 over six months, [i2] and it's $1,500 a month, [i3] so [i3b] $3,000 so far. [i4] Debit [i4b] interest expense, [i5] and add it to [i5b] the liability. [i6] Now Polar owes [i6b] $153,000. [ap] And on April 30, [ap1] it all ends. [r1] Four more months of [r1b] interest make $6,000. [r2] The [r2b] liability goes away, [r3] and Polar pays [r3b] $159,000.

## The whole balance sheet (sheet)

```screen
# December 31: first, __@s0 all of the inventory__
bridge h=390 max=700000 $
- @s1 (start) In its own // warehouse | 500,000
- @s2 At the finance // company | 120,000
- @s3 (total) Inventory | ((@s3b 620,000))
--- @li
# Then __@li0 what it owes__
statement Polar Lumber Co. ;; Balance Sheet (part), December 31, Year 1 | Amount
- @c1 (label) Assets |
- @c1 > __@c1b Inventory__ | $620,000
- @c2 (label) Liabilities |
- @c2 > __@c2b Notes payable__ | 100,000
- @c3 > __@c3b Liability to buy back the lumber__ | 153,000
- @c4 > __@c4b Estimated liability on purchase commitment__ | 18,000
--- @ex
# And __@ex0 what it cost Year 1__
statement Polar Lumber Co. ;; Income Statement (part), Year 1 | Amount
- @e1 __@e1b Purchase discounts lost__ | $1,600
- @e2 __@e2b Estimated loss on purchase commitment__ | 18,000
- @e3 __@e3b Interest expense__ | 3,000
text @e4 Nothing for the oak, and __@e4b=yellow no sale to the finance company__
```

Let's put all three deals on Polar's statements, at December 31, Year 1. [s0] Inventory first. [s1] The goods in its own warehouse cost $500,000, and that has the flooring and the pledged lumber in it. [s2] Add the $120,000 at the finance company, [s3] and it's [s3b] $620,000. [li] Then come [li0] the debts. [c1] Under that [c1b] inventory, [c2] there's the bank loan, in [c2b] notes payable, $100,000. [c3] There's [c3b] the buyback, $153,000. [c4] And there's [c4b] the promise to buy cedar, $18,000. [ex] On the income statement, [ex0] Year 1 takes three costs. [e1] [e1b] The missed discount, $1,600. [e2] [e2b] The loss on the cedar, $18,000. [e3] And two months of [e3b] interest, $3,000. [e4] There's nothing for the oak, and [e4b] no sale to the finance company.

## Three deals in six lines (recap)

```screen
# Three deals, __@z0 in six lines__
recap
- @y1 :calendar: Pay late, net method | Discount lost is __@y1b* an expense__
- @y2 :truck: Freight in | __@y2b* Part of inventory__
- @y3 :file-signature: Firm promise to buy, and the price falls | __@y3b* Loss now__
- @y4 :shield: A firm sale covers the cost | __@y4b* No loss__
- @y5 :lock: Pledged goods | __@y5b* Still your inventory__
- @y6 :undo-2: You must buy it back for more | __@y6b* A loan, not a sale__
```

Let's go over it [z0] once more. [y1] Under the net method, a discount that you miss is [y1b] an expense, not part of the cost. [y2] Freight to your door [y2b] is part of it. [y3] When you've promised to buy, and the price falls, take the loss [y3b] right away, at year-end prices. [y4] If a firm sale covers what you'll pay, there's [y4b] no loss. [y5] Goods that you pledge are [y5b] still yours. [y6] And if you have to buy the goods back for more than you got, it's [y6b] a loan, not a sale.

## Where to next (outro)

[links] The Inventory chapter on CPA Bear has all three deals, with practice questions on each. [next] In the next video, we'll move on to the things a company keeps and uses, and see what goes into the cost of an asset.
