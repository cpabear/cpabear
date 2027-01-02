---
number: 4.6
title: Inventory rollforward // and count differences
subtitle: The count is short. How much of it is really gone?
bear: checklist
voice: Boyd
spoken: shine
links: Reconciling Inventory, PP&E, and Payables: the chapter, exercises, and practice questions
---

## When the count doesn't match (hook)

```screen
# The count and the books __@ti1 rarely match__
[left 40]
image patio-count 1:1 w=500
[right]
list plain
- @sta Staff count the goods, // and compare them __@sta2 with the books__
- @dif Every difference __@dif2* has a cause__
- @fnd Find it, and the books get fixed. // __@fnd2=yellow* Guess, and they get worse.__
--- @cra
# And the count __@ti2 has to be honest__
[left 40]
image old-tv-shop 1:1 w=480
[right]
big @cra __@ce Crazy Eddie__, an electronics chain // in the 1980s
list plain
- @mar __@mar2 March 2, 1986__: it counts its inventory
- @hi It comes out about __@hi2* $10 million__ too high
- @fal The cause: "falsification of // __@fal2=line count sheets or inventory tickets__"
small SEC Litigation Release No. 15251, February 10, 1997
```

At year-end, a company counts its inventory, and the count [ti1] rarely matches the books. [sta] So the staff compare [sta2] the two. [dif] Every difference [dif2] has a cause. [fnd] If you find it, the books get fixed. [fnd2] If you guess, they get worse. [cra] And the count itself [ti2] has to be honest. In the 1980s, there was a chain of electronics stores called [ce] Crazy Eddie. [mar] It counted its inventory on [mar2] March 2, 1986, [hi] and the total came out about [hi2] $10 million too high. [fal] Its founder later admitted why: [fal2] count sheets or inventory tickets had been falsified. [title] In this video, we'll see [profit] what a wrong count does to profit. Then we'll take [three] an honest count that doesn't match, and work through [sheet books left entries] every dollar of the difference. After that, we'll do [roll] the rollforward, [hurt] damaged goods, and [periodic] a company with no records to compare.

## A wrong count changes profit (profit)

```screen
# The count __@ti0 fills in the cost__
[left 40]
image register 1:1 w=460
[right]
list plain
- @z1 A store had __@z1b $100__ of goods to sell
- @z2 The count finds __@z2b $20__ on the shelves
- @z3 So __@z3b* $80 must have been sold__: // that is __@z3c cost of goods sold__
--- @fake
# Now __@ti1 only the count__ is different
stack max=100 A true count
- @a1 gray 80 $80 ;; Cost of goods sold
- @a2 green 20 __@a20 $20__ ;; Ending inventory
stack max=100 An inflated count
- @b1 gray 70 __@b70 $70__ ;; Cost of goods sold
- @b2 green 30 __@b30 $30__ ;; Ending inventory
text @pf Profit is __@pf2=yellow* $10 higher__, and nothing extra was sold
--- @nex
# Next year, __@ti2 it turns around__
table If nobody finds it | Year 1 | Year 2
- @n1b Beginning inventory | Right | @n1b __@n1c $10 too high__
- @n2 Ending inventory | __@n2b $10 too high__ | Right
- @n3 Cost of goods sold | __@n3b $10 too low__ | @n4 __@n4b $10 too high__
- @n5 (total) Profit | __@n5b* $10 too high__ | @n6 __@n6b* $10 too low__
--- @can
# Two mistakes can __@cn1 cancel out__
text @ck $10 of goods arrive on December 31. // They are __@ck2=yellow not counted, and not recorded__.
table | December 31
- @cp Purchases, and ending inventory | __@cp2 Both $10 too low__
- @cg Cost of goods sold, and profit | __@cg2* Right__
- @cb Inventory, and accounts payable | __@cb2=yellow* Both $10 too low__
```

Why would anybody change a count sheet? [z1] Say that a store had [z1b] $100 of goods to sell this year. [z2] The count finds [z2b] $20 on the shelves, [z3] so [z3b] $80 must have been sold. That's [z3c] cost of goods sold. Nobody worked it out from the sales. [ti0] The count filled it in. [fake] Now somebody changes [ti1] only the count, [a2] [b2] from [a20] $20 to [b30] $30. [a1] [b1] Cost of goods sold drops from $80 to [b70] $70. [pf] So profit goes up by [pf2] $10, and nothing extra was sold. [nex] But next year, [ti2] it turns around. [n2] This year's ending inventory is [n2b] $10 too high, [n3] so cost is [n3b] too low, [n5] and [n5b] profit is too high. [n1b] That same number starts next year, so the beginning inventory [n1c] is too high. [n4] Then cost is [n4b] too high, [n6] and [n6b] profit is too low. After two years, it evens out. [can] Sometimes two mistakes [cn1] cancel out. [ck] Say that $10 of goods arrive on December 31, and nobody [ck2] counts them or records the purchase. [cp] Then purchases are [cp2] $10 too low, and so is ending inventory. [cg] One lowers the cost of goods sold, and the other raises it, so the cost is [cg2] right, and so is profit. [cb] But on the balance sheet, inventory and accounts payable are [cb2] both $10 too low.

## Three numbers for the same goods (three)

```screen
# What does __@ti0 Sun Bear Co.__ have __@ti1 on December 31__?
cards h=200
- @t1 ![ledger] ((@t1b=black $204,000)) ;; General ledger
- @t2 ![laptop] ((@t2b=black $203,000)) ;; Perpetual records
- @t3 ![patio-count] ((@t3b $190,000)) ;; Count
--- @eas
# Do not write off __@ti2 all $14,000__
[left 38]
image shrug 1:1 w=480
[right]
big @eas The count is __@s14 $14,000 short__
list numbers
- @o1 Fix __@o1b the count__
- @o2 Fix __@o2b the books__
- @o3 __@o3b* What is left__ is shrinkage
```

Now let's take an honest count. [ti0] Sun Bear Co. sells patio furniture, and it has three numbers [ti1] for December 31. [t1] The general ledger says [t1b] $204,000. [t2] Its perpetual records, which list every item, add up to [t2b] $203,000. [t3] And the staff count everything in the warehouse, and get [t3b] $190,000. [eas] So the count is [s14] $14,000 short of the ledger. It would be easy to say that it was all stolen or broken, and write off [ti2] all $14,000. Don't do that. Work in this order. [o1] First, fix [o1b] the count. [o2] Then fix [o2b] the books. [o3] And [o3b] what's left is shrinkage, the goods that are really missing.

## Fix the count first (sheet)

```screen
# The count shows what is there, __@ti1 not what is owned__
[left 40]
image patio-umbrellas 1:1 w=500
[right]
big @u1 __@u1b $5,000 of umbrellas__ in the warehouse
list plain
- @u2 They are __@u2b on consignment__
- @u3 So they __@u3b=yellow* belong to Cub Co.__
- @u4 __@u4b* Take out $5,000__
--- @oth
# Some goods are __@ti2 somewhere else__
buckets h=220
- @c1 ![delivery-truck] __@c1b Chairs, on a truck__
  - @c2 FOB shipping point: // __@c2b* already owned__
  - @c3 __@c3b Add $7,000__
- @g1 ![garden-shop] __@g1b Tables, at a garden shop__
  - @g2 On consignment: // __@g2b* still owned__
  - @g3 __@g3b Add $8,000__
--- @own
# Sun Bear Co. owns $200,000
bridge h=440 $
- @w0 (start) Count | ((@w0b=black 190000))
- @w1 Umbrellas | -5000
- @w2 Chairs | +7000
- @w3 Tables | +8000
- @w4 (total) Owned | ((@w4b 200000))
text @noe __@noe2=yellow* No journal entries__: the books already had these right
```

A count tells you what's in the building, and [ti1] that isn't the same as what's owned. [u1] There are [u1b] $5,000 of umbrellas in Sun Bear's warehouse, and the staff counted them. [u2] But they're only there [u2b] on consignment. [u3] They still [u3b] belong to Cub Co., another company, [u4] so [u4b] take them out. [oth] It works the other way, too. Some of Sun Bear's goods [ti2] are somewhere else, so nobody could count them. [c1] [c1b] Some chairs are on a truck, [c2] bought FOB shipping point, so they're [c2b] already Sun Bear's. [c3] [c3b] Add $7,000. [g1] And [g1b] some of its tables are at a garden shop, [g2] on consignment, so they're [g2b] still Sun Bear's, too. [g3] [g3b] Add $8,000. [own] [w0] So start with [w0b] the $190,000, [w1] take out the umbrellas, [w2] add the chairs [w3] and the tables, [w4] and Sun Bear owns [w4b] $200,000. [noe] There are [noe2] no journal entries here. The books already had all three of these right.

## Then fix the books (books)

```screen
# The ledger is $1,000 higher __@ti1 than the records__
[left 40]
image boxed-lamp 1:1 w=500
[right]
list plain
- @k1 Sun Bear Co. sent back __@k1b $1,000__ of lamps
- @k2 The records __@k2b took them out__
- @k3 The ledger __@k3b=yellow did not__
- @k4 __@k4b* The debit memo__ shows the return, // so the ledger is wrong
--- @ben
# The benches were __@ti2 still on the road__
timeline pad=0 0..14
- @ben year green 0..8 Year 1
- @ben year gray 8..14 Year 2
- @b1 3 w=380 __@b1b December 27__ ;; The invoice comes, // and __@b1c $4,000 is recorded__
- @b2 8 ^ w=380 __@b2b=yellow December 31__ ;; Still on a truck, // __@fd=yellow FOB destination__
- @b3 11 w=320 __@b3b January 3__ ;; The benches arrive
text @b4 Take __@b4b* $4,000__ out of the ledger and the records
--- @csh
# The cushions came __@ti3 with no invoice__
[left 40]
image packages 1:1 w=460
[right]
list plain
- @c1 December 30: __@c1b $3,000__ of cushions arrive
- @c2 They are counted, but __@c2b=yellow not recorded__
- @c3 __@c3b* The receiving report__ shows the date
- @c4 Put them in the ledger and the records
--- @sum
# Now the books __@ti4 agree__
table | Ledger | Records
- @k0 Balance | $204,000 | $203,000
- @x1 __@x1+0.2 Lamps__ | (1,000) | Already out
- @x2 __@x2+0.2 Benches__ | (4,000) | (4,000)
- @x3 __@x3+0.2 Cushions__ | 3,000 | 3,000
- @x4 (double) Corrected | ((@x4b $202,000)) | $202,000
```

Now the books. The ledger is $1,000 higher [ti1] than the perpetual records, so start there. [k1] Sun Bear sent back [k1b] $1,000 of lamps to the supplier. [k2] The records [k2b] took them out, [k3] but the ledger [k3b] didn't. Which one is right? [k4] Ask the document. [k4b] The debit memo is Sun Bear's record of the return, so the ledger comes down. [ben] The next problem is in both. [b1] On [b1b] December 27, an invoice came for $4,000 of benches, and Sun Bear [b1c] recorded it. [b2] But on [b2b] December 31, they were [ti2] still on the road, and the terms were [fd] FOB destination. [b3] They weren't Sun Bear's until [b3b] they arrived, [b4] so take [b4b] $4,000 out of both. [csh] The last one goes the other way. [c1] On December 30, [c1b] $3,000 of cushions arrived, [ti3] with no invoice. [c2] They were counted, but [c2b] nobody recorded them. [c3] [c3b] The receiving report shows that they came before year-end, [c4] so put them in both. [sum] [k0] So start with the two balances. [x1] The lamps come out of the ledger, for $1,000. [x2] The benches come out of both, for $4,000. [x3] And the cushions go in, for $3,000. [x4] Now the books [ti4] agree. They both say [x4b] $202,000.

## What is left is shrinkage (left)

```screen
# Only __@ti1 $2,000__ is really missing
table | Inventory
- @e1 The corrected books | ((@e1b=black $202,000))
- @e2 What Sun Bear Co. owns | ((@e2b=black (200,000)))
- @e3 (double) Shrinkage | ((@e4 $2,000))
text @e5 Goods that were __@e5b* stolen, broken, or lost__
--- @spl
# Where did the $14,000 __@ti4 come from__?
stack @spl max=14000 What needed fixing
- @s1 gray 10000 __@s1b $10,000__ ;; The count
- @s2 dark 2000 __@s2b $2,000__ ;; The books
- @s3 green 2000 __@s3b* $2,000__ ;; Shrinkage
text @s4 Most of it was __@s4b* never missing__
--- @all
# What if they __@ti3=yellow wrote off all $14,000__?
[left 38]
image careless 1:1 w=480
[right]
list plain
- @all1 Cost of goods sold: __@all2=yellow $12,000 too high__
- @all3 A bill for benches that __@all4=yellow had not arrived__
- @all5 Inventory: $190,000, which is __@all6=yellow* $10,000 too low__
--- @tgt
# Target __@ti2 estimates shrink__ during the year
logo target
big @tgt "Our shrink estimate is __@q1=line based on historical losses__ // and is __@q2=line adjusted to reflect results__ of actual // physical inventory counts."
text @thf Shrink is __@thf2* theft, damage, and errors__, all together
small Target's Form 10-K for 2025, Management's Discussion and Analysis
```

[e1] The books should say [e1b] $202,000. [e2] Sun Bear owns [e2b] $200,000. [e3] Nothing explains the last [e4] $2,000, so that's shrinkage: [e5] goods that were [e5b] stolen, broken, or lost. [ti1] Only that much is really missing. [spl] So look at where the $14,000 [ti4] came from. [s1] [s1b] $10,000 of it came from fixing the count. [s2] Another [s2b] $2,000 came from fixing the books. [s3] And only [s3b] $2,000 was shrinkage. [s4] Most of it was [s4b] never missing. [all] What if the staff had [ti3] written off all $14,000? [all1] Cost of goods sold would be [all2] $12,000 too high. [all3] The books would still show a bill for benches that [all4] hadn't arrived. [all5] And inventory would be $190,000, [all6] $10,000 too low. [tgt] A large store can't wait for the count, so Target [ti2] estimates its shrink during the year. It says that the estimate is, quote, [q1] "based on historical losses and is [q2] adjusted to reflect results of actual physical inventory counts." [thf] For Target, shrink is [thf2] theft, damage, and errors, all together.

## One entry for each cause (entries)

```screen
# The first two lower __@ti1 accounts payable__
journal Lamps, sent back
- @p1 Dr __@p1b Accounts payable__ | 1,000
- @p2 Cr Inventory | 1,000
journal Benches, recorded too early
- @p3 Dr __@p3b Accounts payable__ | 4,000
- @p4 Cr Inventory | 4,000
--- @cus
# Only shrinkage __@ti2 is an expense__
journal Cushions, with no invoice
- @p5 Dr Inventory | 3,000
- @p6 Cr __@p6b Goods received not invoiced__ | 3,000
journal Shrinkage
- @p7 Dr __@p7b* Cost of goods sold__ | 2,000
- @p8 Cr Inventory | 2,000
--- @tac
# Now the ledger is __@ti3 what Sun Bear Co. owns__
tacct Inventory
- @v0 left Ledger balance | ((@v0b=black 204,000))
- @v3 left Cushions | 3,000
- @v1 right Lamps | 1,000
- @v2 right Benches | 4,000
- @v4 right Shrinkage | 2,000
- @v5 left (total) Balance | ((@v5b 200,000))
```

Each cause gets an entry of its own. [p1] For the lamps, debit [p1b] accounts payable, because Sun Bear won't pay for them, [p2] and credit inventory. [p3] The benches come out of [p3b] accounts payable, too, [p4] and out of inventory. [ti1] So the first two only lower what it owes. [cus] The cushions go the other way. [p5] Debit inventory, [p6] and credit a liability called [p6b] goods received not invoiced. [p7] And for the shrinkage, debit [p7b] cost of goods sold, [p8] and credit inventory. That's the only one of the four that [ti2] is an expense. [tac] So here's the inventory account. [v0] It starts at [v0b] $204,000. [v1] The lamps [v2] and the benches come out, [v3] the cushions go in, [v4] and the shrinkage comes out. [v5] That leaves [v5b] $200,000, exactly [ti3] what Sun Bear owns.

## The rollforward (roll)

```screen
# From January 1 __@ti1 to December 31__
statement Inventory rollforward ;; Year 1 | As recorded | Corrected
- @f1 __@f1b Beginning balance__ | $180,000 | $180,000
- @f2 __@f2d Purchases__ | 960,000 | @f2b __@f2c 959,000__
- @f3 __@f3d Returns to suppliers__ | (5,000) | @f3b __@f3c (6,000)__
- @f4 Cost of goods sold | (931,000) | (931,000)
- @f5 __@f5b Shrinkage__ | | (2,000)
- @f6 (double) Ending balance | $204,000 | ((@f6b $200,000))
--- @plu
# Every line __@ti2 comes from a document__
[left 40]
image three-folders 1:1 w=480
[right]
list plain
- @l1 Purchases: __@l1b* invoices and receiving reports__
- @l2 Returns: __@l2b* debit memos__
- @l3 Cost of goods sold: __@l3b* sales records__
- @l4 Never fill in a line // __@l4b=yellow* just to make the total work__
```

Now you can do the rollforward. It explains how the balance got [ti1] from January 1 to December 31. [f1] Start with [f1b] last year's ending balance, $180,000. [f2] [f2d] Purchases were $960,000. [f2b] Take out the benches, put in the cushions, and that's [f2c] $959,000. [f3] [f3d] Returns to suppliers [f3b] go up by the $1,000 of lamps, [f3c] to $6,000. [f4] Cost of goods sold comes off, [f5] and [f5b] shrinkage gets a line of its own. [f6] That ends at [f6b] $200,000. [plu] Every line [ti2] comes from a document. [l1] Purchases come from [l1b] invoices and receiving reports, [l2] returns from [l2b] debit memos, [l3] and cost of goods sold from [l3b] the sales records. [l4] Never fill in a line [l4b] just to make the total work. That only hides the error.

## Damaged is not missing (hurt)

```screen
# These goods __@ti1 are still there__
[left 40]
image rusty-loungers 1:1 w=500
[right]
table __@h40 40 lounge chairs__, at FIFO | Each
- @h1 What they cost | ((@h1b=black $150))
- @h2 Selling price now | __@h2b $70__
- @h3 New paint | __@h3b (10)__
- @h4 (total) Net realizable value | ((@h4b $60))
--- @hen
# So it is a write-down, __@ti2 not shrinkage__
eq @hen $150 - $60 = $90 each | @h5 × 40 chairs | @h6 = ((@h6b $3,600))
journal December 31
- @h7 Dr __@h7b* Loss on inventory write-down__ | 3,600
- @h8 Cr Inventory | 3,600
text @h9 Inventory goes from $200,000 to __@h9b* $196,400__
--- @two
# Two lines, because there are __@ti3 two causes__
buckets h=210
- @m1 ![magnifier] Missing: shrinkage
  - @m2 Points to __@m2b* a problem with control__
- @m3 ![rusty-loungers] Still there: a write-down
  - @m4 Points to goods __@m4b* stored badly, // or not selling__
```

Now a different problem. The staff also find [h40] 40 lounge chairs with rust on them. They aren't missing. [ti1] They're still there, and they were counted at [h1] what they cost, [h1b] $150 each. [h2] But now, Sun Bear can sell one for only [h2b] $70, [h3] and it needs [h3b] $10 of new paint first. [h4] So its net realizable value is [h4b] $60. Sun Bear uses FIFO, so it reports the lower of the two. [hen] That's $90 less for each chair, [h5] and for 40 chairs, [h6] it's [h6b] $3,600. [h7] Debit [h7b] a loss, [h8] and credit inventory. [h9] That takes it to [h9b] $196,400. This is a write-down, [ti2] not shrinkage. [two] In the rollforward, the two get separate lines, because they have [ti3] two causes. [m1] [m2] Shrinkage points to [m2b] a problem with control. [m3] [m4] A write-down points to goods that were [m4b] stored badly, or didn't sell.

## No records to compare (periodic)

```screen
# Panda Industries has __@ti0=yellow no perpetual records__
[left 40]
image in-charge 1:1 w=500
[right]
big @per It uses __@per2 a periodic system__
list plain
- @no1 No item-by-item records // to compare with the count
- @no2 The count __@no2b* sets ending inventory__
--- @y0
# Cost of goods sold is __@ti1 whatever is left__
bridge h=440 $
- @y1 (start) Beginning | ((@y1b=black 50000))
- @y2 Net purchases | ((@y2b=black +400000))
- @y3 Ending, by count | ((@y3b=black -60000))
- @y4 (total) Cost of goods sold | ((@y4b 390000))
text @y5 Missing goods are __@y5b=yellow* already in that cost__
--- @siz
# How much is missing? __@ti2 Estimate it__
table | Cost
- @i1 Goods available for sale | ((@i1b=black $450,000))
- @i2 Cost of goods sold, at __@i64 64% of $600,000 sales__ | __@i2b (384,000)__
- @i3 (total) What should be there | ((@i3b=black $66,000))
- @i4 What was counted | (60,000)
- @i5 (double) Probably missing | ((@i5b $6,000))
```

Last, what if a company [ti0] has no perpetual records? [per] Panda Industries uses [per2] a periodic system. [no1] It has nothing to compare with the count, [no2] so the count [no2b] sets ending inventory. [y0] And cost of goods sold is [ti1] whatever is left. [y1] Panda started with [y1b] $50,000, [y2] and bought [y2b] $400,000 more. [y3] The count found [y3b] $60,000, [y4] so the rest, [y4b] $390,000, is cost of goods sold. [y5] Anything that's missing is [y5b] already in that cost, so don't record it again. [siz] But you can [ti2] estimate it, with the gross profit method. [i1] [i1b] $450,000 was available. [i2] Sales were $600,000, and cost is [i64] usually 64% of sales, so take off [i2b] $384,000. [i3] There should be [i3b] $66,000. [i4] The count found $60,000, [i5] so about [i5b] $6,000 is probably missing.

## The whole thing on one screen (recap)

```screen
# From three numbers to one
recap
- @r1 :clipboard-list: Fix the count | __@r1b* Only what is owned__
- @r2 :book-open: Fix the books | __@r2b* Ask the document__
- @r3 :search-x: Compare the two | __@r3b* What is left is shrinkage__
- @r4 :list-checks: Make the entries | __@r4b* One for each cause__
- @r5 :calendar-range: Roll it forward | __@r5b* No made-up lines__
- @r6 :paint-roller: Damaged goods | __@r6b* A write-down__, on its own line
```

Here it is on one screen, and the order matters. [r1] Fix the count, so that it has [r1b] everything that's owned, and nothing else. [r2] Fix the books, and [r2b] let the documents tell you what's right. [r3] Compare the two, and [r3b] what's left is shrinkage. [r4] Make [r4b] one entry for each cause. [r5] Roll the balance forward, [r5b] with no made-up lines. [r6] And if goods are damaged, that's [r6b] a write-down, on a line of its own.

## Where to go next (outro)

[links] So when a count comes up short, don't ask how much to write off. Ask what happened to each dollar. [next] In the next video, we'll finish inventory with three deals that are easy to get wrong: a discount for paying early, a promise to buy, and goods that are sold with a promise to buy them back.
