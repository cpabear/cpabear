---
number: 2.19
title: From a trial balance // to an income statement
subtitle: Sort every line, from net sales to net income
bear: chart
voice: Rob
spoken: shine
strip: Net sales | Cost of goods sold | Operating | Below the line
links: Income Statement: the chapter, practice questions, and a simulation
---

## Start from the trial balance (hook)

```screen
# One trial balance, __@ti1 one income statement__
[left 38]
image trial-balance-sorter 1:1 w=500
[right]
big @job Building a multiple-step statement
list plain
- @sort Sort __@sort2 every line__ into its place
- @keep Keep __@keep2* ongoing results__ apart from // one-time events
- @off Drop lines for __@off2 other statements__
--- @tb
# Grizzly Goods Co.'s __@ti2 trial balance__
[left 48]
table Year 2, selected |
- @l1 Gross sales | $1,600,000
- @l2 Purchases & freight | 955,000
- @l3 Operating expenses | 350,000
- @l4 Equipment gain | 30,000
[right]
table Mixed in |
- @l5 Interest & gains | $80,000
- @l6 Flood loss | 40,000
- @l7 Camping rentals | (20,000)
- @l8 __@l8b=yellow Deposits, dividends, OCI__ | 106,000
--- @four
# Four questions __@ti3 sort every line__
stairs
- @q1 Does it belong on // the income statement? | @q1+1.0 No > Leave it out
- @q2 Is it from the // __@q2b main business__? | @q2+1.0 No > Below operating
- @q3 Is it continuing // or discontinued? | @q3+1.0 Discontinued > Net of tax
- @q4 (end) Place it in // __@q4b* the right subtotal__
```

An adjusted trial balance lists every account at once, side by side. [job] [ti1] Building an income statement means [sort] putting [sort2] every line in its own spot, [keep] keeping [keep2] ongoing results apart from one-time items, [off] and dropping lines that belong on [off2] other statements. [tb] Here's [ti2] the Year 2 trial balance for Grizzly Goods Co., an outdoor gear seller with a 25% tax rate. [l1] Gross sales, [l2] purchases, [l3] operating costs, [l4] and a gear gain sit right next to [l5] interest and gains, [l6] a flood loss, [l7] a sold camping unit, [l8] and [l8b] three lines that stay off this page, plus other comprehensive income, or OCI. [four] [ti3] Four quick questions sort them all. [q1] Does it even belong on this statement? [q2] Did it come from [q2b] the main work? [q3] Is it staying or gone? [q4] Answer those three, and each item hits [q4b] the right subtotal. [title] In this video, we'll [leave] drop lines that stay off, find [sales] net sales and [cogs] cost of goods sold, sort items [above] above and [below] below operating, add [disc] discontinued results, and check [finish] the final statement.

## Sort out what stays off the statement (leave)

```screen
# Three trial balance lines __@ti1 stay off__
[left 38]
image three-folders 1:1 w=480
[right]
list
- (x@d1) @d1 __@d1b Customer deposits__, $32,000 ;; Balance sheet liability
- (x@d2) @d2 __@d2b Cash dividends__, $50,000 ;; Changes in equity
- (x@d3) @d3 __@d3b AFS unrealized gain__, $24,000 ;; Goes to OCI, net of tax
--- @why
# Why __@ti2 none of the three__ hits net income
buckets
- @w1 __@w1b Unearned revenue__
  - @w1c Cash came before // the gear shipped
  - @w1d Revenue waits // for __@w1e* delivery__
- @w2 __@w2b Owner payouts__
  - @w2c Dividends cut // __@w2d* retained earnings__
  - @w2e Never an expense
- @w3 __@w3b ASC 220: OCI__
  - @w3c Unrealized AFS // gains skip net income
  - @w3d __@w3e $18,000__ net of tax
--- @inv
# Ending inventory __@ti3 does two jobs__
[left 38]
image warehouse 1:1 w=480
[right]
big @e1 December 31 count: __@e1b $220,000__
list plain
- @e2 Balance sheet: __@e2b* current asset__
- @e3 Income statement: __@e3b subtracted__ // inside cost of goods sold
- @e4 Never listed as __@e4b=yellow its own expense__
```

First, pull out the three lines that [ti1] stay off this page. [d1] [d1b] Customer deposits of $32,000, [d2] [d2b] cash dividends of $50,000, [d3] and a $24,000 unrealized gain on available-for-sale, or [d3b] AFS, debt still held at year-end. [why] [ti2] None of the three hits net income. [w1] Deposits are [w1b] unearned revenue: [w1c] cash came in early, [w1d] so sales wait for [w1e] delivery. [w2] Dividends are [w2b] payouts to owners [w2c] that cut [w2d] retained earnings. [w2e] They're never a cost of sales. [w3] Under [w3b] ASC 220, [w3c] unrealized AFS debt gains go straight to OCI [w3d] at [w3e] $18,000 net of 25% tax. [inv] One more balance sheet item shows up in our facts: [e1] year-end stock of [e1b] $220,000. It [ti3] does two jobs. [e2] On the balance sheet, it's a [e2b] current asset. [e3] Here, we [e3b] subtract it in cost of goods sold, [e4] never as [e4b] its own cost line.

## Compute net sales first (sales)

```screen
strip 1
# Start at the top with __@ti1 net sales__
[left 38]
image register 1:1 w=480
[right]
big @s1 Gross sales: __@s1b $1,600,000__
list plain
- @s2 Less returns and allowances: // __@s2b ($45,000)__
- @s3 Less sales discounts: __@s3b ($15,000)__
- @s4 Both are __@s4b* contra-revenue__ accounts
--- @bar
# Contra-revenues cut __@ti2 the top line__
bridge h=360 min=1450000 $
- @b1 (start) Gross // sales | ((@b1b 1600000))
- @b2 Returns and // allowances | ((@b2b=black -45000))
- @b3 Sales // discounts | ((@b3b=black -15000))
- @b4 (total) Net // sales | ((@b4b 1540000))
text @b5 Putting returns or discounts in selling __@b5b=yellow* overstates gross profit__
--- @top
strip done 1 @t4 $1,540,000
# The top of __@ti3 Grizzly Goods Co.'s statement__
statement Grizzly Goods Co. ;; Year 2 |
- @t1 Gross sales | ((@t1b $1,600,000))
- @t2 Less: Sales returns and allowances | ((@t2b=black (45,000)))
- @t3 Less: Sales discounts | ((@t3b=black (15,000)))
- @t4 (total) __@t4b=arrow Net sales__ | ((@t4c $1,540,000))
```

Now start at the top with [ti1] net sales. [s1] Grizzly had [s1b] $1,600,000 in gross sales. [s2] Buyers had [s2b] $45,000 in returns and allowances [s3] and took [s3b] $15,000 in sales discounts. [s4] Both are [s4b] contra-revenue accounts, not expenses. [bar] Watch them step down [ti2] the top line. [b1] Start at [b1b] $1,600,000, [b2] take off [b2b] $45,000 for returns [b3] and [b3b] $15,000 for discounts, [b4] landing at [b4b] $1,540,000. [b5] Putting sales discounts in selling leaves net income the same, [b5b] but it overstates gross profit. [top] So [ti3] the top of Grizzly Goods Co.'s page shows [t1] [t1b] $1,600,000 gross, [t2] less [t2b] $45,000 returns, [t3] less [t3b] $15,000 discounts, [t4] for [t4b] net sales of [t4c] $1,540,000.

## Build cost of goods sold (cogs)

```screen
strip 2
# Freight-in and freight-out go to __@ti1 different lines__
svg h=340
<g data-at="r1"><picture name="factory" x="140" y="235" width="230" height="215" /><text x="140" y="298" text-anchor="middle">Supplier</text></g>
<g data-at="r2"><picture name="warehouse" x="790" y="235" width="230" height="215" /><text x="790" y="298" text-anchor="middle">Grizzly Goods Co.</text></g>
<g data-at="r3"><picture name="moving" x="1440" y="235" width="230" height="215" /><text x="1440" y="298" text-anchor="middle">Customer</text></g>
<road y="130" from="295" to="635" class="green" data-at="fi" /><g data-at="fi"><text x="465" y="88" text-anchor="middle" font-weight="500" hl="fi2">Freight-in: $35,000</text><text class="ax" x="465" y="186" text-anchor="middle">Part of cost of goods sold</text></g>
<road y="130" from="945" to="1285" data-at="fo" /><g data-at="fo"><text x="1115" y="88" text-anchor="middle" font-weight="500" hl="fo2">Freight-out: $25,000</text><text class="ax" x="1115" y="186" text-anchor="middle">Selling expense</text></g>
--- @np
# First compute __@ti2 net purchases__
table Periodic inventory, Year 2 |
- @p1 Purchases | ((@p1b $920,000))
- @p2 Add: __@p2b Freight-in__ | ((@p2c 35,000))
- @p3 Less: __@p3b Purchase returns__ | ((@p3c=black (25,000)))
- @p4 Less: __@p4b Purchase discounts__ | ((@p4c=black (10,000)))
- @p5 (total) __@p5b=arrow Net purchases__ | ((@p5c $920,000))
--- @avail
# What is not left at year-end __@ti3 was sold__
stack max=1100000 Goods available for sale: $1,100,000
- @a1 gray 180000 __@a1b $180,000__ ;; Beginning // inventory
- @a2 dark 920000 __@a2b $920,000__ ;; Net purchases
stack max=1100000 Where those goods went
- @a3 green 880000 __@a3b $880,000__ ;; __@a3c* Cost of goods sold__
- @a4 gray 220000 __@a4b $220,000__ ;; Ending inventory
--- @trap
# Two traps that __@ti4 skew gross profit__
buckets
- @tr1 __@tr1b Flipping the inventories__
  - @tr1c Add start, subtract end
  - @tr1d Swapping them swings the // cost by __@tr1e=yellow* $80,000__
- @tr2 __@tr2b Mixing up shipping__
  - @tr2c Freight-in buys stock
  - @tr2d Freight-out ships orders // __@tr2e=yellow* below gross profit__
--- @gp
strip done 2 @g3 $880,000
# That gives __@ti5 gross profit__
statement Grizzly Goods Co. ;; Year 2 |
- @g1 Net sales | $1,540,000
- @g2 Less: __@g2b Cost of goods sold__ | ((@g2c (880,000)))
- @g3 (total) __@g3b=arrow Gross profit__ | ((@g3c $660,000))
```

Next is cost of goods sold in a periodic system. First split shipping, since freight-in and freight-out hit [ti1] different lines. [r1] Bringing goods from the maker [r2] to Grizzly's dock is [fi] [fi2] freight-in, $35,000, part of cost of goods sold. [r3] Sending orders out to buyers is [fo] [fo2] freight-out, $25,000, a selling cost below gross profit. [np] Now find [ti2] net purchases. [p1] Take [p1b] $920,000 of purchases, [p2] add [p2b] freight-in of [p2c] $35,000, [p3] subtract [p3b] returns of [p3c] $25,000 [p4] and [p4b] discounts of [p4c] $10,000. [p5] That gives [p5b] net purchases of [p5c] $920,000. [avail] What isn't left at year-end [ti3] was sold. [a1] Start stock of [a1b] $180,000 [a2] plus [a2b] $920,000 of net purchases makes $1,100,000 ready to sell. [a4] Take out [a4b] $220,000 left on hand, [a3] and [a3b] $880,000 is [a3c] cost of goods sold. [trap] Watch two traps that [ti4] skew gross profit. [tr1] [tr1b] Flipping the inventories [tr1c] instead of taking out ending stock [tr1d] throws off the cost by [tr1e] $80,000. [tr2] And [tr2b] mixing shipping forgets [tr2c] freight-in buys stock while [tr2d] freight-out sits [tr2e] below gross profit. [gp] Put them together for [ti5] gross profit: [g1] $1,540,000 net sales [g2] minus [g2b] $880,000 [g2c] cost of goods sold [g3] gives [g3b] gross profit of [g3c] $660,000.

## Above the operating income line (above)

```screen
strip 3
# Operating costs pick up __@ti1 freight-out__
buckets
- @op1 __@op1b Selling expenses__
  - @op1c Staff and ads: $185,000
  - @op1d Add __@op1e* freight-out__: $25,000
  - @op1f Total selling: __@op1g $210,000__
- @op2 __@op2b Admin expenses__
  - @op2c Office pay, rent, // and depreciation
  - @op2d Total admin: __@op2e $140,000__
--- @net
# Equipment gains are __@ti2 reported net__
[left 38]
image truck-sale 1:1 w=470
[right]
stack max=80000 Cash received: $80,000
- @nt1 gray 50000 __@nt1b $50,000__ ;; Book value
- @nt2 green 30000 __@nt2b $30,000__ ;; __@nt2c* Net gain__
text @nt3 Revenues are gross, while gains and losses are __@nt3b* net__
--- @equip
# The journal entry for __@ti6 the gear sale__
journal Equipment sale, Year 2
- @j1 Dr __@j1b Cash__ | 80,000
- @j2 Dr __@j2b Accumulated depreciation__ | 60,000
- @j3 Cr Equipment | 110,000
- @j4 Cr __@j4b* Gain on sale of equipment__ | ((@j4c 30,000))
--- @inop
# Three items stay __@ti3 inside operating income__
cards h=190
- @k1 :truck: __@k1b Equipment gain__ ;; +$30,000, __@k1c* operating__
- @k2 :trending-down: __@k2b Asset impairment__ ;; ($20,000), held for use
- @k3 :cloud-rain: __@k3b Flood damage__ ;; ($40,000), __@k3c* before tax__
text @k4 GAAP has __@k4b=yellow* no extraordinary items__ category anymore
--- @flood
# Rare and unusual? Still __@ti4 continuing, before tax__
[left 46]
doc Trial balance ;; Flood loss
- @f1 Damaged yard | ($40,000)
- @f2 Rare for this area | Yes
- @f3 Tax rate | 25%
[right]
list
- (v@f4) @f4 Show __@f4b* before tax__ in continuing
- (v@f5) @f5 Give it __@f5b its own line__ or a note
- (x@f6) @f6 Never report __@f6b=yellow net of tax__
--- @oi
strip done 3 @o7 $280,000
# Arriving at __@ti5 operating income__
statement Grizzly Goods Co. ;; Year 2 |
- @o1 Gross profit | $660,000
- @o2 Selling expenses (with freight-out) | (210,000)
- @o3 General and administrative | (140,000)
- @o4 Gain on sale of equipment | ((@o4b 30,000))
- @o5 Impairment loss on equipment | (20,000)
- @o6 Flood loss on storage yard | (40,000)
- @o7 (total) __@o7b=arrow Operating income__ | ((@o7c $280,000))
```

Now step down to operating income. [op1] [op1b] Selling costs [ti1] pick up freight-out: [op1c] $185,000 for staff and ads [op1d] plus [op1e] $25,000 of freight-out [op1f] makes [op1g] $210,000. [op2] [op2b] Admin costs [op2c] for office pay, rent, and depreciation [op2d] add [op2e] $140,000. [net] Next, Grizzly sold warehouse gear for $80,000 cash. [nt1] Its book value was [nt1b] $50,000, [nt2] leaving a [nt2b] $30,000 [nt2c] gain. [nt3] Sales go on gross, while gains are [ti2] [nt3b] reported net, so only $30,000 hits the page. [equip] Here's the entry for [ti6] the gear sale: [j1] debit [j1b] cash $80,000, [j2] debit [j2b] accumulated depreciation $60,000, [j3] credit equipment $110,000, [j4] and credit a [j4b] gain of [j4c] $30,000. [inop] Three lines surprise people by staying [ti3] inside operating income whenever that line is shown. [k1] The $30,000 [k1b] gear gain is [k1c] operating. [k2] The $20,000 [k2b] impairment on gear held for use is operating. [k3] And the $40,000 [k3b] flood loss stays [k3c] before tax, [k4] since GAAP ended [k4b] extraordinary items. [flood] Even when [f1] a $40,000 yard flood is [f2] rare and unusual, it stays [ti4] continuing, before tax. [f4] Show $40,000 [f4b] before tax [f5] on [f5b] its own line or in a note. [f3] Its 25% tax break sits in tax expense, [f6] never [f6b] net of tax. [oi] Sum the section for [ti5] operating income: [o1] $660,000 gross profit, [o2] less $210,000 selling, [o3] less $140,000 admin, [o4] plus the [o4b] $30,000 gain, [o5] less $20,000 impairment, [o6] less $40,000 flood loss, [o7] gives [o7b] operating income of [o7c] $280,000.

## Below operating income (below)

```screen
strip 4
# Nonoperating items sit __@ti1 below operating__
[left 38]
image bank 1:1 w=480
[right]
table Financing and investments |
- @n1 __@n1b Interest & dividends__ | ((@n1c $16,000))
- @n2 __@n2b Realized gain__ | ((@n2c 14,000))
- @n3 __@n3b Interest expense__ | ((@n3c=black (50,000)))
- @n4 (total) Net other items | ((@n4b ($20,000)))
--- @two
# Two bond gains, __@ti2 two different homes__
buckets
- @tw1 __@tw1b Sold in Year 2__: $14,000
  - @tw1c Gain is __@tw1d* realized__
  - @tw1e Reported below operating income
- @tw2 __@tw2b AFS bonds still held__: $24,000
  - @tw2c Gain is __@tw2d=yellow* unrealized__
  - @tw2e Reported in OCI, $18,000 net
--- @tax
# Compute tax on __@ti3 continuing operations__
eq @tx1 $280,000 operating | @tx2 - $20,000 other | @tx3 = ((@tx3b $260,000)) pretax
stack max=260000 Income before income taxes: $260,000
- @tx4 green 195000 __@tx4b $195,000__ ;; __@tx4c* Continuing operations__
- @tx5 gray 65000 __@tx5b $65,000__ ;; Tax // (25%)
--- @cont
strip done 4 @c5 $195,000
# Income from __@ti4 continuing operations__
statement Grizzly Goods Co. ;; Year 2 |
- @c1 Operating income | $280,000
- @c2 Other income and expense, net | ((@c2b=black (20,000)))
- @c3 (total) Income before income taxes | ((@c3b $260,000))
- @c4 Income tax expense (25%) | ((@c4b=black (65,000)))
- @c5 (total) __@c5b=arrow Income from continuing operations__ | ((@c5c $195,000))
```

Financing and investments sit [ti1] below operating, still in continuing operations. [n1] [n1b] Interest and dividends of [n1c] $16,000, [n2] a [n2b] realized bond gain of [n2c] $14,000, [n3] and [n3b] interest cost of [n3c] $50,000 [n4] net to a loss of [n4b] $20,000. [two] Notice why two bond gains have [ti2] two homes. [tw1] The $14,000 gain came from bonds [tw1b] sold in Year 2, [tw1c] so it's [tw1d] realized [tw1e] and sits below operating. [tw2] The $24,000 gain is on [tw2b] AFS bonds still held, [tw2c] so it's [tw2d] unrealized [tw2e] and stays in OCI at $18,000 net. [tax] Now apply 25% tax to [ti3] continuing operations. [tx1] $280,000 operating [tx2] less $20,000 other [tx3] gives [tx3b] $260,000 pretax. [tx5] Tax takes [tx5b] $65,000, [tx4] leaving [tx4b] $195,000 from [tx4c] continuing operations. [cont] On the page: [c1] $280,000 operating, [c2] less [c2b] $20,000 other, [c3] gives [c3b] $260,000 pretax. [c4] Less [c4b] $65,000 tax, [c5] [c5b] income from [ti4] continuing operations is [c5c] $195,000.

## Discontinued operations at the bottom (disc)

```screen
strip off
# Only discontinued operations go __@ti1 below the line__
[left 38]
image handover 1:1 w=480
[right]
big @di1 Camping rentals division
list plain
- @di2 Component sold in // __@di2b a strategic shift__
- @di3 Reported separately, // __@di3b* below continuing operations__
- @di4 The __@di4b* only section__ net of tax
--- @dtab
# Both pieces carry __@ti2 their own 25% tax__
table Camping rentals, Year 2 | Before tax | Tax (25%) | Net of tax
- @dt1 __@dt1b Loss from operations__ | ($60,000) | $15,000 | ((@dt1c ($45,000)))
- @dt2 __@dt2b Gain on disposal__ | 40,000 | (10,000) | ((@dt2c 30,000))
- @dt3 (double) __@dt3b=arrow Discontinued operations__ | ($20,000) | $5,000 | ((@dt3c ($15,000)))
--- @dbridge
# From continuing operations to __@ti3 net income__
bridge h=380 min=130000 $
- @db1 (start) Continuing // operations | ((@db1b 195000))
- @db2 Operating // loss, net | ((@db2b -45000))
- @db3 Disposal // gain, net | ((@db3b +30000))
- @db4 (total) Net // income | ((@db4c 180000))
--- @comp
# Comparative years are __@ti4 reclassified too__
timeline 0..12 pad=140
- @cp1 year gray 0..6 Year 1
- @cp2 year green 6..12 Year 2
- @cp3 3 w=440 __@cp3b Year 1 results__ ;; Moved to discontinued operations
- @cp4 9 w=440 __@cp4b Year 2 disposal__ ;; Both pieces shown net of tax
note @cp5 Why reclassify? ;; So continuing operations compares __@cp5b* the same business__ across years.
```

Now turn to the very bottom of the page. [di1] Grizzly sold its camping rentals unit, [di2] a component sold in [di2b] a strategic shift. [di3] It goes [ti1] below the line, [di3b] below continuing operations, [di4] and it's [di4b] the only part shown net of tax. [dtab] Both parts [ti2] carry 25% tax. [dt1] The $60,000 [dt1b] operating loss saves $15,000 in tax, leaving [dt1c] a $45,000 net loss. [dt2] The $40,000 [dt2b] sale gain costs $10,000 in tax, adding [dt2c] $30,000. [dt3] Together, [dt3b] discontinued operations are a [dt3c] $15,000 net loss. [dbridge] Watch how that links to [ti3] net income: [db1] start at [db1b] $195,000, [db2] take off [db2b] $45,000, [db3] add [db3b] $30,000, [db4] and net income hits [db4c] $180,000. [comp] In two-year reports, [cp1] Year 1 is [ti4] moved down too. [cp3] Even though the [cp2] [cp4] [cp4b] sale fell in Year 2, [cp3b] Year 1's rentals move down too, [cp5] so continuing results compare [cp5b] the exact same firm in both years.

## The finished statement and single-step check (finish)

```screen
# From net sales to __@ti1 net income__, step by step
bridge h=420 $
- @br1 (start) Net // sales | 1540000
- @br2 Cost of // goods sold | -880000
- @br3 (total) green Gross // profit | ((@br3b 660000))
- @br4 Operating, // net | -380000
- @br5 (total) green Operating // income | ((@br5b 280000))
- @br6 Other // and tax | -85000
- @br7 Discont., // net | -15000
- @br8 (total) Net // income | ((@br8b 180000))
--- @full
# Grizzly Goods Co.'s __@ti2 multiple-step statement__
statement Grizzly Goods Co. ;; Year 2, in thousands |
- @fl1 Net sales | $1,540
- @fl2 Cost of goods sold | (880)
- @fl3 (total) __@fl3b Gross profit__ | 660
- @fl4 Operating expenses, net of equipment gain | (380)
- @fl5 (total) __@fl5b Operating income__ | 280
- @fl6 Other income and expense, net | (20)
- @fl7 Income tax expense (25%) | (65)
- @fl8 (total) __@fl8b Income from continuing operations__ | 195
- @fl9 Discontinued operations, net of tax | (15)
- @fl10 (double) __@fl10b=arrow Net income__ | ((@fl10c $180))
--- @ss
# Single-step reaches __@ti3 the same net income__
[left 38]
image report 1:1 w=470
[right]
statement Single-step ;; Year 2, in thousands |
- @ss1 Total revenues and gains | ((@ss1b $1,600))
- @ss2 Total expenses and losses | ((@ss2b=black (1,340)))
- @ss3 (total) Income before taxes | 260
- @ss4 Income tax expense (25%) | (65)
- @ss5 Continuing operations | 195
- @ss6 Discontinued operations, net | (15)
- @ss7 (double) __@ss7b Net income__ | ((@ss7c $180))
--- @err1
# Moves that leave __@ti4 net income unchanged__
table Subtotal moves on Grizzly Goods Co.'s draft | Subtotal off | Net income
- @er1 __@er1b Freight-out__ in cost of goods sold | Gross profit -$25,000 | ((@er1c=black $0))
- @er2 __@er2b Equipment gain__ below operating | Operating -$30,000 | ((@er2c=black $0))
text @er5 Moving an item between lines changes only the subtotals __@er5b* in between__
--- @err2
# Errors that __@ti6 change net income__
table Errors that move the bottom line | Subtotal off | Net income
- @er3 __@er3b Discontinued loss__ before tax | Discontinued -$5,000 | ((@er3c -$5,000))
- @er4 __@er4b AFS unrealized gain__ in income | Continuing +$18,000 | ((@er4c +$18,000))
text @er6 Omitting tax or adding an OCI item moves __@er6b=yellow* net income itself__
--- @chk
# Four checks __@ti5 before you submit__
[left 38]
image sorter 1:1 w=470
[right]
list
- (v@ck1) @ck1 __@ck1b Net sales__ deducts returns & discounts
- (v@ck2) @ck2 __@ck2b Operating__ keeps PP&E gains & losses
- (v@ck3) @ck3 __@ck3b Unusual losses__ stay before tax
- (v@ck4) @ck4 Only __@ck4b* discontinued__ sits net of tax
```

Watch the full drop to [ti1] net income. [br1] $1,540,000 sales [br2] less $880,000 cost [br3] leaves [br3b] $660,000 gross profit. [br4] Less $380,000 operating [br5] gives [br5b] $280,000 operating income. [br6] Less $85,000 other and tax [br7] and $15,000 discontinued [br8] ends at [br8b] $180,000. [full] Here's the full [ti2] multiple-step page, in thousands. [fl1] $1,540 sales [fl2] less $880 cost [fl3] gives [fl3b] $660 gross profit. [fl4] Less $380 net operating [fl5] gives [fl5b] $280. [fl6] Less $20 other [fl7] and $65 tax [fl8] gives [fl8b] $195 continuing. [fl9] Less $15 discontinued [fl10] leaves [fl10b] net income of [fl10c] $180 thousand. [ss] Single-step hits [ti3] the very same bottom line. [ss1] All ongoing inflows sum to [ss1b] $1,600, [ss2] and all costs sum to [ss2b] $1,340. [ss3] Pretax is still $260, [ss4] [ss5] continuing is still $195, [ss6] [ss7] and [ss7b] net income is [ss7c] $180 thousand, just with no middle subtotals. [err1] Notice which slips leave [ti4] net income alone. [er1] [er1b] Freight-out in cost of goods sold cuts gross profit, [er1c] with zero change to net income. [er2] Putting the [er2b] gear gain below operating cuts operating income, [er2c] again with zero change to net income. [er5] Moving lines only hits subtotals [er5b] in between. [err2] Now contrast errors that [ti6] move the bottom line. [er3] Showing the [er3b] discontinued loss before tax cuts net income by [er3c] $5,000, [er4] and putting the [er4b] AFS unrealized gain in income lifts it by [er4c] $18,000. [er6] Leaving out tax or adding OCI moves [er6b] net income itself. [chk] So run [ti5] four quick checks at the end. [ck1] [ck1b] Net sales drops returns and discounts. [ck2] [ck2b] Operating keeps PP&E gains and losses. [ck3] [ck3b] Rare losses stay before tax. [ck4] And only [ck4b] discontinued items sit net of tax.

## The whole thing on one screen (recap)

```screen
# From trial balance to __@ti1 income statement__
recap
- @r1 :folder-x: Leave out | @r1b Deposits, dividends, and __@r1c* AFS OCI gains__
- @r2 :receipt: Net sales | @r2b Gross sales less returns and __@r2c* discounts__
- @r3 :truck: Shipping | @r3b __@r3c* Freight-in__ in inventory; freight-out selling
- @r4 :factory: Operating | @r4b Keeps __@r4c* PP&E gains__, impairments, rare losses
- @r5 :landmark: Nonoperating | @r5b Interest, dividends, __@r5c* realized__ gains
- @r6 :scissors: Bottom line | @r6b Only __@r6c* discontinued operations__, net of tax
```

Here's the whole path from a trial balance to an [ti1] income statement. [r1] Leave out deposits, dividends, and [r1b] [r1c] AFS gains in OCI. [r2] Find net sales after returns and [r2b] [r2c] discounts. [r3] Put [r3b] [r3c] freight-in in stock cost and freight-out in selling. [r4] Keep [r4b] [r4c] PP&E gains, impairments, and rare losses before tax in operating. [r5] Put interest, dividends, and [r5b] [r5c] realized gains below operating. [r6] And save the bottom strictly for [r6b] [r6c] discontinued operations, net of tax.

## Where to go next (outro)

Sorting a trial balance in order turns one long list of accounts into clean subtotals you can trust on exam day. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on the income statement. [next] In the next video, we'll take a full year of stock events from the source papers and build the statement of changes in equity, column by column. [date] See you there.
