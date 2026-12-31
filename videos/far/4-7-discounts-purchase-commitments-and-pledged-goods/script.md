---
number: 4.7
title: Discounts, purchase commitments, // and pledged goods
subtitle: Gross and net, a contract gone bad, and a sale that is really a loan
bear: flag
voice: Rob
spoken: shine
strip: Gross vs. net | Commitments | Sales protection | Pledged goods
links: Inventory: the chapter, practice questions, and simulations
---

## Three inventory traps beyond the count (hook)

```screen
# Cash paid is __@ti1 not always__ what inventory costs
[left 40]
image pledged-inventory-crate 1:1 w=490
[right]
big @h1 Three ASC 330 exam favorites
list plain
- @h2 __@h2b* Purchase discounts__: gross vs. net method
- @h3 __@h3b* Purchase commitments__: losses before delivery
- @h4 __@h4b* Pledged and buyback goods__: loans, not sales
--- @h2s
# Each rule tests __@ti2 timing and classification__
cards h=175
- @c1 ![calendar] __@c1b Cash discounts__ ;; Cost vs. late fee
- @c2 ![contract] __@c2b Firm contracts__ ;; Loss at year-end
- @c3 ![loan] __@c3b Buyback deals__ ;; Debt, not revenue
--- @h3s
# One principle links __@ti3 all three rules__
buckets h=190
- @b1 ![warehouse] Balance sheet
  - @b1b Keep inventory at __@b1c* true cost__, // and keep pledged goods on the books
- @b2 ![receipts] Income statement
  - @b2b Book late fees, contract losses, // and interest in __@b2c* the right year__
```

Counting boxes in a warehouse is only half of inventory accounting under ASC 330. [ti1] Cash paid is not always what inventory costs, and a paper labeled a sale is not always a sale. [h1] Today we work three exam favorites end to end: [h2] [h2b] gross and net purchase discounts, [h3] [h3b] firm purchase commitments when prices fall, [h4] and [h4b] pledged inventory plus repurchase deals that are really loans. [h2s] Each rule tests [ti2] timing and classification: [c1] [c1b] keeping a missed discount out of asset cost, [c2] [c2b] accruing a contract loss before goods arrive, [c3] and [c3b] booking a buyback deal as debt rather than revenue. [h3s] [ti3] One principle links all three. [b1] On the balance sheet, [b1b] carry inventory at [b1c] true cost and leave pledged goods right where they belong. [b2] On the income statement, [b2b] record late fees, contract losses, and interest in [b2c] the right year. [title] We will follow [grossnet] Polar Lumber Co. through gross and net discounts, accrue [commit] a loss on a firm cedar order, trace [settle] three delivery outcomes and the recovery ceiling, test [protect] a contract protected by firm sales, and close with [pledged] pledged lumber and a repurchase loan.

## Gross and net purchase discounts (grossnet)

```screen
strip 1
# __@ti1 Polar Lumber Co.__ buys $80,000 of flooring
[left 38]
image packages 1:1 w=450
[right]
table November 10, Year 1 purchase | Amount
- @p1 Invoice price (2/10, n/30) | $80,000
- @p2 Early-pay discount (2%) | ((@p2b $1,600))
- @p3 Freight-in (FOB shipping point) | 2,400
- @p4 Advertising to sell flooring | __@p4b=yellow 1,000__
--- @trd
# Trade discounts vs. __@ti2 cash discounts__
buckets h=190
- @t1 ![price-list] Trade discount
  - @t1b Cuts the list price upfront
  - @t1c __@t1d* Never recorded__ in the ledger
- @t2 ![calendar] Cash discount (2/10, n/30)
  - @t2b 2% off within 10 days; full in 30
  - @t2c Recorded by __@t2d* gross or net__
--- @buy
# Day 1 entry under __@ti3 the net method__
journal November 10, Year 1 (net method)
- @n1 Dr __@n1b Inventory__ | 78,400
- @n2 Cr __@n2b Accounts payable__ | 78,400
note @n3 How does gross start? ;; Gross books both lines at the full __@n3b $80,000__ invoice price.
--- @cmp
# Paying on time vs. __@ti4 paying late__
table Payment date | Gross method | Net method
- @m1 Day 8 (on time) | Cuts to $78,400 | @m1b Stays $78,400
- @m2 Day 25 (late) | Stays $80,000 | @m2b __@m2c* $78,400__ + $1,600 expense
--- @late
# Paid late on Day 25: __@ti5 net method entry__
journal December 5, Year 1 (Day 25)
- @j1 Dr __@j1b Accounts payable__ | 78,400
- @j2 Dr __@j2b* Purchase discounts lost__ | 1,600
- @j3 Cr __@j3b Cash__ | 80,000
note @j4 Why expense the $1,600? ;; It is the financing cost of __@j4b paying late__, never a cost of lumber.
--- @ontime
# Paid on time on Day 8: __@ti6 gross method entry__
journal November 18, Year 1 (Day 8)
- @o1 Dr __@o1b Accounts payable__ | 80,000
- @o2 Cr __@o2b Inventory (or purchase discounts)__ | 1,600
- @o3 Cr __@o3b Cash__ | 78,400
text @o4 Under gross, paying late simply clears payable and credits Cash for __@o4b $80,000__
--- @inv
strip done 1 @s4 $80,800
# Ending inventory if paid late: __@ti7* $80,800__ under net
stack max=82400 Net method inventory cost (paid Day 25)
- @s1 green 78400 __@s1b $78,400__ ;; Net invoice price
- @s2 gray 2400 __@s2b $2,400__ ;; Freight-in (FOB shipping point)
eq @s3 $78,400 + $2,400 | @s4 = ((@s4b $80,800))
--- @gcomp
# Compare methods and __@ti8 exclude selling costs__
buckets h=190
- @g1 ![ledger] Gross vs. net (paid late)
  - @g1b Gross reports __@g1c $82,400__ inventory
  - @g1d Net reports __@g1e* $80,800__ plus $1,600 expense
- @g2 ![megaphone] Advertising ($1,000)
  - @g2b Selling cost under __@g2c=yellow* both methods__
  - @g2d Never added to inventory
```

Start with purchase discounts. [ti1] Polar Lumber Co. buys hardwood flooring on November 10, Year 1. [p1] The bill is $80,000 with terms {2/10, n/30|two ten, net thirty}, [p2] offering a [p2b] $1,600 discount if paid within ten days. [p3] Polar pays $2,400 of freight-in under FOB, or free on board, shipping point terms, [p4] plus [p4b] $1,000 to advertise the goods. [trd] Keep two discounts apart. [t1] [t1b] A trade discount cuts list price upfront and is [t1c] [t1d] never recorded in the books. [t2] [ti2] A cash discount [t2b] rewards early payment and follows [t2c] [t2d] either the gross or net method. [buy] Start on purchase day under [ti3] the net method. [n1] Debit [n1b] Inventory and [n2] credit [n2b] Accounts payable for $78,400, assuming Polar pays on time. [n3] The gross method starts at [n3b] the full invoice instead. [cmp] Now compare payment dates when [ti4] bills come due. [m1] Paid on Day 8, gross cuts inventory to the net price, [m1b] while net stays put. [m2] Paid late on Day 25, gross stays at the full bill, [m2b] while net keeps inventory at [m2c] the net price and expenses the missed discount. [late] Look at [ti5] that late net entry. [j1] Clear [j1b] Accounts payable, [j2] debit [j2b] Purchase discounts lost for $1,600, [j3] and credit [j3b] Cash for the full bill. [j4] The net method exposes what [j4b] paying late costs management. [ontime] Under [ti6] the gross method, paying on Day 8 [o1] clears [o1b] the full payable, [o2] reduces [o2b] inventory or purchase discounts, [o3] and credits [o3b] Cash for the net amount. [o4] If Polar pays late under gross, it just pays [o4b] the full bill and hides the missed discount inside inventory. [inv] Check December 31 inventory when Polar pays late under net. [s1] Take [s1b] the net price [s2] plus [s2b] freight-in, [s3] [s4] reaching [s4b] [ti7] $80,800. [gcomp] Compare both methods and [ti8] watch selling costs. [g1] Paying late gives [g1b] [g1c] $82,400 under gross versus [g1d] [g1e] $80,800 plus late expense under net. [g2] Meanwhile, advertising is a [g2b] selling cost under [g2c] both methods and [g2d] never enters inventory.

## When a purchase commitment turns bad (commit)

```screen
strip 2
# A noncancelable contract __@ti1 locks in the price__
[left 38]
image contract 1:1 w=450
[right]
big @k1 October, Year 1 cedar contract
list plain
- @k2 __@k2b 20,000 board feet__ at $6.00 = $120,000
- @k3 Delivery: __@k3b March 1, Year 2__ (noncancelable)
- @k4 Dec 31 market price: __@k4b=yellow $5.10__ ($102,000)
--- @when
# Two conditions trigger __@ti2 a Year 1 loss__
buckets h=190
- @w1 ![plan] Firm and noncancelable
  - @w1b Buyer cannot walk away // without a heavy penalty
- @w2 ![trend] Market below contract
  - @w2b Unprotected decline is __@w2c* booked now__, // not deferred to delivery
--- @loss
# Measure the loss at __@ti3 December 31__
stack max=120000 Noncancelable cedar contract: $120,000
- @l1 gray 102000 __@l1b $102,000__ ;; Dec 31 market ($5.10/ft)
- @l2 green 18000 __@l2b* $18,000__ ;; Unavoidable Year 1 loss
eq @l3 20,000 × ($6.00 - $5.10) | @l4 = ((@l4b $18,000))
--- @cje
strip done 2 @j2 -$18,000
# Accrue the loss __@ti4 before the lumber arrives__
journal December 31, Year 1
- @j1 Dr __@j1b* Estimated loss on purchase commitment__ | 18,000
- @j2 Cr __@j2b* Purchase commitment liability__ | 18,000
note @j3 Never book $120,000 yet ;; No cedar has arrived, so record __@j3b only the loss__.
--- @feb
# What if prices fall again __@ti5 in February__?
timeline pad=0 0..6.8 w=310
- @f1 year gray 0..3.0 Year 1
- @f2 year green 3.0..6.8 Year 2
- @f3 3.0 __@f3b Dec 31__ ;; Market $5.10: // __@f3c* $18,000 loss__
- @f4 4.8 ^ __@f4b Feb 15__ ;; Market $4.80 before // statements issue
- @f5 6.2 __@f5b Mar 1__ ;; Delivery date
text @f6 Measure Year 1 at Dec 31; the extra __@f6b=yellow* $6,000 drop__ belongs to Year 2
```

Second topic: firm purchase commitments. [k1] In October of Year 1, Polar signs a noncancelable contract that [ti1] locks in its price: [k2] [k2b] twenty thousand board feet of cedar at $6.00 a foot, $120,000 total, [k3] arriving [k3b] March 1, Year 2. [k4] By December 31, market drops to [k4b] $5.10 a foot, worth $102,000. [when] Two conditions trigger [ti2] a Year 1 loss. [w1] First, the contract is firm and noncancelable, so [w1b] Polar cannot walk away cleanly. [w2] Second, market sits below contract price, so the loss is [w2b] [w2c] booked now instead of waiting for delivery. [loss] Measure the loss at [ti3] December 31. [l1] Market is [l1b] $102,000 against the contract total, [l2] leaving an unavoidable [l2b] $18,000 loss. [l3] Twenty thousand feet times ninety cents [l4] equals [l4b] $18,000. [cje] Accrue it in Year 1 [ti4] before the lumber arrives. [j1] Debit [j1b] Estimated loss on purchase commitment, [j2] and credit [j2b] Purchase commitment liability for $18,000. [j3] Never book $120,000 of inventory or debt yet: accrue [j3b] only the loss. [feb] Now catch a timing trap: what if cedar drops again to $4.80 [ti5] on February 15, before Year 1 statements issue? [f1] [f3] [f3b] Year 1 is measured at December 31, locking in [f3c] $18,000. [f2] [f4] That [f4b] February drop happened after year-end, [f5] ahead of [f5b] March 1 delivery, [f6] so the extra [f6b] $6,000 decline belongs to Year 2.

## Delivery and the recovery ceiling (settle)

```screen
# Outcome 1: price stays at __@ti1 $5.10__ at delivery
journal March 1, Year 2 (market $102,000)
- @a1 Dr __@a1b Inventory__ | 102,000
- @a2 Dr __@a2b Purchase commitment liability__ | 18,000
- @a3 Cr __@a3b Cash__ | 120,000
text @a4 The liability absorbs Year 1's loss: __@a4b* no second loss__ in Year 2
--- @low
# Outcome 2: price falls further to __@ti2 $4.80__
journal March 1, Year 2 (market $96,000)
- @b1 Dr __@b1b Inventory__ | 96,000
- @b2 Dr Purchase commitment liability | 18,000
- @b3 Dr __@b3b* Loss on purchase commitment__ | 6,000
- @b4 Cr Cash | 120,000
text @b5 Combined loss across both years: $18,000 + $6,000 = __@b5b $24,000__
--- @rec
# Outcome 3: price recovers to __@ti3 $5.50__ at delivery
journal March 1, Year 2 (market $110,000)
- @c1 Dr __@c1b Inventory__ | 110,000
- @c2 Dr Purchase commitment liability | 18,000
- @c3 Cr __@c3b* Recovery of commitment loss__ | 8,000
- @c4 Cr Cash | 120,000
--- @ceil
# A recovery stops at __@ti4* the prior loss__
table If March 1 price hits | Inventory booked | Year 2 recovery
- @d1 $5.50 ($110,000) | $110,000 | @d1b ((@d1c $8,000))
- @d2 $6.20 ($124,000) | ((@d2b=black $120,000)) | @d2c ((@d2d $18,000 cap))
text @d3 Inventory never exceeds __@d3b* original contract cost ($120,000)__
--- @norev
# Do not mix up __@ti5 recoveries and write-downs__
buckets h=190
- @v1 ![contract] Purchase commitment
  - @v1b Goods not yet delivered
  - @v1c Recovery allowed __@v1d* up to prior loss__
- @v2 ![warehouse] Inventory on hand
  - @v2b Goods already in stock
  - @v2c Annual write-downs __@v2d=yellow* never reverse__
```

See what happens on March 1, Year 2 under three prices. [a1] First, suppose cedar stays at [ti1] $5.10. Debit [a1b] Inventory for $102,000, [a2] clear the [a2b] commitment liability, [a3] and credit [a3b] Cash for the contract price. [a4] Year 1 already took the hit, so Year 2 books [a4b] no second loss. [low] Second, suppose cedar fell to [ti2] $4.80, worth $96,000. [b1] Debit [b1b] Inventory for $96,000, [b2] clear the $18,000 liability, [b3] debit [b3b] a Year 2 loss for the extra $6,000, [b4] and credit Cash. [b5] Combined loss across both years is [b5b] $24,000. [rec] Third, suppose cedar rebounds to [ti3] $5.50, or $110,000, before delivery. [c1] Debit [c1b] Inventory for $110,000, [c2] clear the liability, [c4] credit Cash, [c3] and credit [c3b] an $8,000 recovery of the prior loss. [ceil] Watch the ceiling. [d1] At $5.50, Polar recovers [d1b] [d1c] $8,000. [d2] If cedar jumps above contract price to $6.20, Polar records inventory at [d2b] $120,000 [d2c] and caps recovery at [d2d] [ti4] the $18,000 prior loss. [d3] Inventory never exceeds [d3b] contract cost. [norev] Keep [ti5] two U.S. GAAP rules separate. [v1] For a purchase commitment [v1b] before delivery, [v1c] a rebound can be reversed [v1d] up to the prior loss. [v2] Once inventory is [v2b] on hand, [v2c] annual write-downs [v2d] never reverse.

## Commitments protected by sales contracts (protect)

```screen
strip 3
# A firm sales contract __@ti1 eliminates the loss__
[left 38]
image shield 1:1 w=450
[right]
big @p1 Second Dec 31 order: __@p1b oak lumber__
list plain
- @p2 Contract price: __@p2b $200,000__
- @p3 Dec 31 market price: __@p3b=yellow $170,000__
- @p4 Firm sales contract for oak panels: // __@p4b* $260,000__ (less $40,000 to finish)
--- @pb
# Polar Lumber Co. recovers __@ti2 more than cost__
bridge h=360 max=280000 $
- @b1 (start) Firm sales // price | 260,000
- @b2 Finish and // deliver | -40,000
- @b3 (total) Net realized | ((@b3b 220,000))
text @b4 $220,000 exceeds the $200,000 contract: __@b4b* zero loss__ on the oak
--- @oakok
# When protected oak __@ti3 arrives at delivery__
[left 38]
image truck 1:1 w=450
[right]
big @q1 Protected order rules
list plain
- @q2 Dec 31 entry: __@q2b* none__ (no commitment loss)
- @q3 Delivery cost: full __@q3b $200,000__ contract price
- @q4 Shield covers __@q4b=yellow only the units__ tied to firm sales
--- @both
strip done 3 @t2b $0 on oak
# Test every commitment __@ti4 on its own__
table December 31, Year 1 orders | Contract | Market | Year 1 loss
- @t1 Cedar (unprotected) | $120,000 | $102,000 | @t1b ((@t1c $18,000))
- @t2 Oak (firm sales contract) | 200,000 | 170,000 | @t2b __@t2c* $0__
- @t3 Pine (favorable price) | 80,000 | 95,000 | @t3b __@t3c=yellow $0 (no gain)__
- @t4 (total) __@t4b=arrow Total Year 1 loss__ | | | ((@t4c $18,000))
```

Now add one big exception: [ti1] firm sales contracts. [p1] Suppose Polar also holds a noncancelable December 31 order for [p1b] oak lumber. [p2] Contract price is [p2b] $200,000, [p3] and market fell to [p3b] $170,000. [p4] Yet Polar already holds a firm sales contract to sell finished oak panels for [p4b] $260,000, with $40,000 left to finish and ship them. [pb] Check the recovery math. [b1] Start with locked-in sales, [b2] subtract finishing and delivery costs, [b3] and Polar nets [b3b] $220,000. [b4] Because Polar [ti2] recovers more than its contract cost, there is [b4b] zero loss on the oak. [oakok] Watch what happens when that protected oak [ti3] arrives. [q1] [q2] Polar books [q2b] no loss on December 31, [q3] records inventory at the full [q3b] $200,000 contract price at delivery, [q4] and applies that shield [q4b] only to units backed by firm sales. [both] Put three contracts side by side and test each [ti4] on its own. [t1] Unprotected cedar takes [t1b] [t1c] an $18,000 loss. [t2] Protected oak takes [t2b] [t2c] zero, and never shields the cedar. [t3] A third order for pine priced below market takes [t3b] [t3c] zero too: a favorable contract never creates a gain and never offsets cedar's loss. [t4] [t4b] Total Year 1 loss stays [t4c] $18,000.

## Pledged goods and repurchase loans (pledged)

```screen
strip 4
# Pledging lumber __@ti1 keeps it on the balance sheet__
[left 40]
image pledged-inventory-crate 1:1 w=490
[right]
big @g1 Standard collateral pledge
list plain
- @g2 Bank loan: __@g2b $100,000__ (Notes payable)
- @g3 Collateral: __@g3b $140,000__ of warehouse lumber
- @g4 Inventory __@g4b* stays on the books__; // __@g4c* disclose the pledge__ in the notes
--- @repo
# A sale with a buyback promise is __@ti2* really a loan__
timeline pad=0 0..7.0 w=310
- @r0 year gray 0..3.5 Year 1
- @r0 year green 3.5..7.0 Year 2
- @r1 1.6 __@r1b Nov 1__ ;; Ships $120,000 lumber // for __@r1c $150,000 cash__
- @r2 3.5 ^ __@r2b Dec 31__ ;; Balance sheet // date
- @r3 6.1 __@r3b Apr 30__ ;; Must buy back // for $159,000
--- @ctrl
# Under ASC 606, __@ti3 control never left__ the seller
[left 38]
image keys 1:1 w=450
[right]
big @k1 Why this is not a sale
list plain
- @k2 Polar Lumber Co. has a __@k2b* forward obligation__ to reacquire
- @k3 The finance firm cannot freely direct the lumber
- @k4 Cash received is __@k4b* debt__, and lumber stays in inventory
--- @rule
# Repurchase price splits __@ti4 financing from lease__
fork
- @f1 Must or may seller __@f1b buy goods back__? | @f1+1.1 No > Test as a sale
- @f2 Is buyback price __@f2b* at least selling price__? | @f2+1.2 No > Account as a lease
- @f3 (end) __@f3b* Financing arrangement__ (a loan)
--- @rje1
# November 1: book __@ti5 cash and a liability__
journal November 1, Year 1
- @j1 Dr __@j1b Cash__ | 150,000
- @j2 Cr __@j2b* Liability under repurchase agreement__ | 150,000
note @j3 Zero revenue, zero cost of goods sold ;; The __@j3b $120,000 lumber__ stays in Polar Lumber Co.'s inventory.
--- @rje2
# December 31: accrue __@ti6 two months of interest__
eq @i1 ($159,000 - $150,000) ÷ 6 months = $1,500/mo | @i2 × 2 = ((@i2b $3,000))
journal December 31, Year 1
- @e1 Dr __@e1b Interest expense__ | 3,000
- @e2 Cr __@e2b Liability under repurchase agreement__ | 3,000
--- @bs
strip done 4 @s3 $620k inv.
# December 31 statements: __@ti7 both lines rise__
statement Polar Lumber Co. ;; December 31, Year 1 (warehouse count $500,000) |
- @s1 (label) __@s1b Balance sheet__ |
- @s2 > Inventory ($500,000 + $120,000) | ((@s3 $620,000))
- @s4 > Liability under repurchase agreement | ((@s4b $153,000))
- @s5 (label) Income statement |
- @s6 > Interest expense (Nov and Dec) | ((@s6b=black $3,000))
--- @apr
# April 30: pay $159,000 and __@ti8 finish the interest__
journal April 30, Year 2 (4 months)
- @u1 Dr __@u1b Liability under repurchase agreement__ | 153,000
- @u2 Dr __@u2b Interest expense__ | 6,000
- @u3 Cr __@u3b Cash__ | 159,000
--- @traps
# Two wrong December 31 __@ti9 liability balances__ to skip
cards h=165
- @x1 ![bills] __@x1b=yellow $150,000__ ;; Misses 2 months of interest
- @x2 ![calendar] __@x2b=yellow $159,000__ ;; Books Year 2 interest early
- @x3 ![plan] __@x3b* $153,000__ ;; Principal plus Nov-Dec interest
```

Third topic: pledged goods and repurchase deals. [g1] Start with a plain pledge. [g2] Polar borrows [g2b] $100,000 on a bank note [g3] backed by [g3b] $140,000 of lumber. [g4] That lumber [ti1] [g4b] stays in inventory, and Polar [g4c] discloses the pledge in the notes. [repo] Now watch a disguise: a repurchase agreement that is [ti2] really a loan. [r0] [r1] On [r1b] November 1, Year 1, Polar ships $120,000 of lumber to a finance firm for [r1c] $150,000 cash, [r3] promising to buy it back six months later on [r3b] April 30, Year 2, for $159,000. [r2] What belongs on the [r2b] December 31 balance sheet? [ctrl] [k1] Under ASC 606, [ti3] control never left Polar. [k2] Because Polar holds a [k2b] forward obligation to take the lumber back, [k3] the finance firm cannot direct it as a true buyer. [k4] The cash is [k4b] debt, and the lumber never leaves inventory. [rule] Check the two-step fork that [ti4] splits financing from a lease. [f1] Does the seller have an obligation or call option to [f1b] buy the goods back? [f2] If yes, is the buyback price [f2b] at least the original price? A lower price creates a lease. [f3] Here, the higher buyback makes it [f3b] a financing arrangement. [rje1] On November 1, book [ti5] cash and a liability: [j1] debit [j1b] Cash [j2] and credit [j2b] Liability under repurchase agreement. [j3] Book zero revenue, and leave the [j3b] lumber in inventory. [rje2] On December 31, accrue [ti6] two months of interest. [i1] The $9,000 gap over six months is $1,500 a month; [i2] two months equal [i2b] $3,000. [e1] Debit [e1b] Interest expense [e2] and credit [e2b] the liability for $3,000. [bs] On December 31, [ti7] both lines rise. [s1] [s1b] With $500,000 in the warehouse, [s2] inventory reaches [s3] $620,000, [s4] the liability stands at [s4b] $153,000, [s5] [s6] and Year 1 reports [s6b] $3,000 of interest. [apr] On April 30, Polar settles up and [ti8] finishes the interest: [u1] clear [u1b] the liability, [u2] book [u2b] $6,000 for four more months, [u3] and pay [u3b] $159,000 cash. [traps] Skip two wrong December 31 [ti9] liability distractors: [x1] [x1b] $150,000 forgets accrued interest, [x2] [x2b] $159,000 books Year 2 interest early, [x3] and [x3b] $153,000 is right on target.

## The whole thing on one screen (recap)

```screen
strip off
# Discounts, commitments, __@ti1 and pledged goods__
recap
- @r1 :percent: Cash discounts | Net books __@z1* discounts lost__ as expense
- @r2 :tag: Trade discounts | Cut list price upfront; __@z2* never recorded__
- @r3 :file-signature: Firm commitment | Accrue __@z3* Dec 31 loss__ when market drops
- @r4 :arrow-up-from-line: Recovery ceiling | Reverse up to __@z4* prior loss__ (cap at cost)
- @r5 :shield-check: Sales protection | Covered units take __@z5* zero loss__
- @r6 :lock: Pledged & buyback | Keep inventory; buyback is __@z6* a loan__
```

Here are discounts, commitments, [ti1] and pledged goods on one screen. [r1] Under the net method, a missed cash discount is [z1] an expense, never inventory cost. [r2] Trade discounts cut list price upfront and are [z2] never recorded. [r3] Accrue a loss on an unprotected noncancelable purchase commitment at [z3] December 31 when market falls below contract price. [r4] If prices rebound before delivery, cap any recovery at [z4] the prior loss booked. [r5] Units backed by a firm sales contract take [z5] zero loss. [r6] Keep pledged goods in inventory with note disclosure, and treat a buyback obligation at or above selling price as [z6] a loan with accrued interest.

## Where to go next (outro)

Look past the invoice and the contract title to who holds control and what the goods truly cost, and every inventory trap disappears. [links] The full Inventory chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we open property, plant, and equipment with the one test that decides what goes into the cost of an asset. [date] See you there.
