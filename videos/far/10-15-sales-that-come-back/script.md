---
number: 10.15
title: Sales that come back
subtitle: Buybacks, material rights, points, and gift cards
bear: balloons
voice: Rob
spoken: shine
strip: Buybacks | Put options | Options & points | Gift cards
links: Revenue: Contract Costs and Special Arrangements: the chapter and practice questions
---

## When a sale is not really finished (hook)

```screen
# Some sales stay open __@ti1 after cash arrives__
[left 42]
image gift-card-breakage-tray 4:3 w=540
[right]
big @h1 Under ASC 606, cash in hand does not // guarantee revenue today
list plain
- @h2 Goods may __@h2b come back__ under a buyback
- @h3 Customers return with __@h3b* vouchers or points__
- @h4 Prepaid __@h4b gift cards__ sit unused
--- @map
# Four arrangements, __@ti2 one core question__
cards h=190
- @m1 ![bike-shop] __@m1b Buybacks__ ;; Forward or call
- @m2 ![handover] __@m2b Put options__ ;; Buyer decides
- @m3 ![customer-cards] __@m3b Material rights__ ;; Vouchers and points
- @m4 ![gift-card] __@m4b Gift cards__ ;; Breakage rules
text @m5 How much control transferred, and how much __@m5b* obligation stays__?
```

Not every transaction ends when cash hits the register. [h1] Under ASC 606, collecting cash does not guarantee revenue today, because [ti1] some sales stay wide open. [h2] Sometimes the goods themselves may [h2b] come back under a repurchase agreement. [h3] Sometimes shoppers come back later with [h3b] discount vouchers or loyalty points. [h4] And prepaid [h4b] gift cards wait in drawers until someone spends them. [map] All four arrangements turn on [ti2] one core question: [m5] how much control transferred today, and how much [m5b] obligation stays on the balance sheet? [m1] We will examine seller [m1b] buybacks, [m2] customer [m2b] put options, [m3] vouchers and points that give [m3b] material rights, [m4] and [m4b] gift card breakage. [title] In this video, we'll trace Panda Retail through [buybacks] forwards and call options, [puts] all four put option rules, [points] vouchers and loyalty points, and [giftcards] two years of gift card breakage.

## Forwards and call options (buybacks)

```screen
strip 1
# Seller buyback rights mean __@ti1=yellow no sale__
[left 38]
image bike-shop 1:1 w=460
[right]
big @b0 Panda Retail Inc. transfers e-bikes for $200,000
list plain
- @b1 Inventory cost: __@b1b $140,000__
- @b2 Forward (must buy back) or // __@b2b call option__ (may buy back)
- @b3 Customer __@b3b=yellow never gets control__
--- @pr
# Compare repurchase price to __@ti2 original price__
stack max=220500 Buyback at $160,000 (below $200,000): __@p1* a lease__
- @p1a gray 160000 $160,000 ;; Paid back
- @p1b green 40000 __@p1c $40,000__ ;; Two-year rent
stack max=220500 Buyback at $220,500 (above $200,000): __@p2* a loan__
- @p2a gray 200000 $200,000 ;; Borrowed
- @p2b green 20500 __@p2c $20,500__ ;; Interest at 5%
--- @ls
# Below original price means __@ti7 a lease__
[left 38]
image calendar 1:1 w=430
[right]
big @ls0 Repurchase price $160,000 < $200,000
list plain
- @ls1 Net $40,000 paid to __@ls1b use the e-bikes__
- @ls2 Panda Retail Inc. is the __@ls2b* lessor__
- @ls3 Spreads rent over __@ls3b two years__ ($20,000/yr)
--- @j1
# Day one of financing: __@ti3 keep the inventory__
[left 36]
image loan 1:1 w=430
[right]
journal January 1, Year 1
- @c1 Dr __@c1b Cash__ | 200,000
- @c2 Cr __@c2b* Financing liability__ | 200,000
text @c3 Revenue is __@c3b=yellow $0__; e-bikes stay in inventory at $140,000
--- @j1b
# Year 1 accrues __@ti8 interest expense at 5%__
journal December 31, Year 1
- @i1 Dr __@i1b* Interest expense__ | 10,000
- @i2 Cr __@i2b Financing liability__ | 10,000
text @i3 Liability climbs from $200,000 to __@i3b $210,000__
--- @tc
# Watch the __@ti4 financing liability__ grow
tacct Financing liability (5% annual rate)
- @t1 right Jan 1, Year 1 cash received | 200,000
- @t2 right Year 1 interest (5%) | 10,000
- @t3 right Year 2 interest (5% on $210,000) | 10,500
- @t4 right (total) Dec 31, Year 2 payoff | ((@t4b 220,500))
--- @j2
# Pay off the loan when __@ti5 bikes return__
journal December 31, Year 2
- @d1 Dr __@d1b Interest expense__ | 10,500
- @d2 Cr __@d2b Financing liability__ | 10,500
- @d3 Dr __@d3b Financing liability__ | 220,500
- @d4 Cr __@d4b Cash__ | 220,500
--- @trp
strip done 1 @x3 Loan or lease
# Market value __@ti6=yellow does not matter__ here
[left 38]
image keys 1:1 w=440
[right]
big @x1 Expected Year 2 market value: $150,000
list plain
- @x2 Ignore it for a __@x2b forward or call__
- @x3 Only __@x3b* repurchase vs. selling price__ // decides lease or financing
```

Start with repurchase agreements where the seller calls the shots. [b0] On January 1, Year 1, Panda Retail transfers commercial e-bikes to a resort for $200,000. [b1] The bikes cost [b1b] $140,000. [b2] If Panda must buy them back under a forward, or may buy them back under a [b2b] call option, [b3] the resort [b3b] never gains control. That means [ti1] no sale occurs. [pr] Instead, compare the repurchase price against [ti2] the original selling price. [p1a] Buying the bikes back in two years for $160,000 means [p1b] the resort paid [p1c] $40,000 to use them, [p1] making it a lease. [p2a] Buying them back for $220,500 means [p2b] Panda borrowed cash and pays [p2c] $20,500 of interest at 5%, [p2] making it a loan. [ls] When the buyback sits [ti7] below the original price, [ls0] the economics are pure rent: [ls1] the resort pays to [ls1b] use the bikes, [ls2] Panda accounts for it as a [ls2b] lessor, [ls3] and recognizes rent over [ls3b] two years. [j1] Now trace financing day one. [c1] Debit [c1b] cash [c2] and credit [c2b] financing liability. [c3] Revenue stays [c3b] zero, and Panda [ti3] keeps the e-bikes on its books in inventory. [j1b] At Year 1 end, [i1] debit [i1b] interest expense for $10,000 [i2] and credit [i2b] financing liability, [i3] lifting the debt to [i3b] $210,000 for [ti8] Year 1. [tc] Watch [ti4] the T account grow: [t1] start with cash, [t2] add Year 1 interest, [t3] add Year 2 interest at 5%, [t4] reaching [t4b] $220,500. [j2] On December 31, Year 2, [d1] record Year 2 [d1b] interest [d2] into [d2b] the liability, then when [ti5] the bikes return, [d3] clear [d3b] the liability [d4] and credit [d4b] cash. [trp] Watch one classic distractor. [x1] Suppose the question gives an expected Year 2 market value of $150,000. [x2] Ignore it for a [x2b] forward or call; market value [ti6] does not matter there. [x3] Only [x3b] repurchase price against selling price decides lease or financing.

## Customer put options (puts)

```screen
strip 2
# With a put option, __@ti1 the buyer decides__
[left 38]
image handover 1:1 w=470
[right]
big @u0 The resort holds the right // to force a buyback
list plain
- @u1 Now __@u1b* expected market value__ matters
- @u2 Ask whether the buyer has a // __@u2b* significant economic incentive__ // to exercise
--- @lo
# Put price __@ti2 below $200,000__ (at $160,000)
buckets h=190
- @l1 ![coins-down] Market value is $110,000
  - @l1b Buyer gains $50,000 by returning
  - @l1c Strong incentive: __@l1d* a lease__
- @l2 ![coins] Market value is $180,000
  - @l2b Better to keep or resell
  - @l2c No incentive: __@l2d* sale with return__
--- @hi
# Put price __@ti3 at or above $200,000__ (at $220,500)
buckets h=190
- @r1 ![coins-down] Market value is $170,000
  - @r1b Put price beats market value
  - @r1c Buyer exercises: __@r1d* financing__
- @r2 ![coins] Market value is $250,000
  - @r2b Market beats the put price
  - @r2c Buyer keeps: __@r2d* sale with return__
--- @mat
strip done 2 @a4 Incentive decides
# All repurchase rules __@ti4 in one table__
table Type and price | Condition | Result
- @a1 Forward / call < orig. | Always | __@a1b Lease__
- @a2 Forward / call >= orig. | Always | __@a2b Financing__
- @a3 Put < original | Incentive / none | @a3b __@a3c* Lease__ / return
- @a4 Put >= original | > mkt / <= mkt | @a4b __@a4c* Loan__ / return
--- @fs
# How day one looks __@ti5 on the books__
table Day-one treatment ($200,000 cash) | Revenue | Inventory | Liability
- @f1 Financing arrangement | $0 | Stays ($140,000) | __@f1b Financing__
- @f2 Lease | $0 | Stays ($140,000) | __@f2b Lease__
- @f3 Sale with right of return | __@f3b* Expected kept__ | Moves to COGS/asset | __@f3c Refund__
```

Now hand the option to the customer. [u0] Under a put option, [ti1] the buyer holds the right to force Panda Retail to buy the bikes back. [u1] Now [u1b] expected market value matters, because [u2] you must decide whether the buyer has a [u2b] significant economic incentive to exercise. [lo] First, test a put price [ti2] below the original selling price, at $160,000. [l1] If expected market value is $110,000, [l1b] sending the bikes back beats the market by $50,000. [l1c] That strong incentive makes it [l1d] a lease. [l2] If expected market value is $180,000, [l2b] the resort is better off keeping or reselling them. [l2c] Without incentive, book a [l2d] sale with a right of return. [hi] Next, test a put price [ti3] at or above original price, at $220,500. [r1] If expected market value is $170,000, [r1b] the put exceeds market value, [r1c] so the resort will exercise: [r1d] financing arrangement. [r2] If market value is $250,000, [r2b] the open market beats the put, [r2c] so it is again a [r2d] sale with a right of return. [mat] Lock in [ti4] all four rules. [a1] Forward or call below original is always a [a1b] lease. [a2] At or above is always [a2b] financing. [a3] Put below original splits on incentive: [a3b] [a3c] lease or sale with return. [a4] Put at or above splits against market value: [a4b] [a4c] loan or sale with return. [fs] Compare day one [ti5] across all three outcomes: [f1] financing keeps inventory and records a [f1b] financing liability; [f2] a lease keeps the asset and records a [f2b] lease obligation; [f3] only a sale with return books [f3b] revenue expected to be kept plus a [f3c] refund liability.

## Options to buy more and loyalty points (points)

```screen
strip 3
# An option is a promise only if it is __@ti1 a material right__
[left 38]
image customer-cards 1:1 w=460
[right]
big @o0 Benefit earned only because // of this contract
list plain
- @o1 10% coupon given to every shopper: // __@o1b=yellow not a material right__
- @o2 35% voucher when others get 10%: // __@o2b* 25% incremental right__
--- @vc1
# Compute the voucher's __@ti2 incremental SSP__
big @v0 $360 helmet + __@v0b 35% voucher__ // on a $200 purchase (others get 10%)
eq @v1 Incremental discount: 35% - 10% | @v1a = ((@v1b=black 25%))
eq @v1c $200 × 25% × 80% redeem | @v1d = ((@v1e **$40 SSP**))
text @v1f Only the __@v1g* extra discount__ above normal offers counts
--- @vc2
# Allocate the $360 between __@ti7 helmet and voucher__
stack max=400 Relative SSP split ($360 + $40 = $400)
- @v2 green 360 __@v2b 90% ($324)__ ;; Helmet: revenue now
- @v3 gray 40 __@v3b* 10% ($36)__ ;; Voucher: contract liability
text @v4 Voucher stays a liability until __@v4b redeemed or expired__
--- @lp
# Now scale up to __@ti3 loyalty points__
[left 36]
image gift 1:1 w=430
[right]
big @q0 Panda Retail Inc. sells $90,000 of gear
list plain
- @q1 Awards __@q1b 12,500 points__ ($1 value each)
- @q2 Expects __@q2b* 80% redeemed__ (10,000 points)
- @q3 Points SSP: 10,000 × $1 = __@q3b $10,000__
--- @al
# Allocate the $90,000 __@ti4 by relative SSP__
table | SSP | Share | Allocated
- @k1 Gear sold today | $90,000 | @k3 90% | ((@k4 $81,000))
- @k2 Loyalty points | 10,000 | @k3 10% | ((@k5=black $9,000))
- (total) @k3 Total | $100,000 | 100% | $90,000
--- @jl1
# Defer the points __@ti5 on the day of sale__
journal Year 1 gear sales with points
- @g1 Dr __@g1b Cash__ | 90,000
- @g2 Cr __@g2b Sales revenue__ | 81,000
- @g3 Cr __@g3b* Contract liability__ | 9,000
--- @rd
# Measure Year 1 __@ti6 points redeemed__
[left 36]
image shopkeeper 1:1 w=430
[right]
big @y0 Customers redeem __@y0b 4,000 points__ in Year 1
eq @y1 4,000 ÷ 10,000 expected | @y1b = ((@y1c **40%**))
eq @y2 40% × $9,000 | @y2b = ((@y2c **$3,600 rev**))
text @y5 Never divide by all __@y5b=yellow 12,500 issued__
--- @rdj
strip done 3 @y4 $5,400 left
# Record points revenue __@ti8 and update the balance__
journal Year 1 loyalty point redemptions
- @h1 Dr __@h1b Contract liability__ | 3,600
- @h2 Cr __@h2b* Sales revenue__ | 3,600
text @y3 Contract liability drops from $9,000 to __@y4* $5,400__
```

Next, what if the customer comes back with an option to buy more? [o0] An option like a discount voucher or loyalty points is a separate performance obligation only when it gives [ti1] a material right, meaning a benefit the shopper would not get without this purchase. [o1] A 10% coupon available to every shopper is [o1b] not a material right. [o2] A 35% voucher when everyone else gets 10% creates a [o2b] 25% incremental right. [vc1] Compute its [ti2] standalone selling price, or {SSP|S S P}. [v0] Panda Retail sells a $360 helmet with a [v0b] 35% voucher on a future $200 purchase while regular shoppers get 10%. [v1] Subtract the normal offer [v1a] to isolate the [v1b] 25% incremental discount. [v1c] Multiply by the $200 purchase and an 80% redemption rate, [v1d] giving a [v1e] $40 {SSP|S S P}, because [v1f] only the [v1g] extra discount counts. [vc2] Now [ti7] split the $360 cash received over the $400 combined {SSP|S S P}: [v2] the helmet takes [v2b] 90%, or $324 today; [v3] the voucher defers [v3b] 10%, or $36, [v4] until [v4b] redeemed or expired. [lp] Scale that up to [ti3] loyalty points. [q0] Panda sells $90,000 of gear [q1] and awards [q1b] 12,500 points worth $1 each. [q2] It expects [q2b] 80%, or 10,000 points, to be redeemed, [q3] giving a points {SSP|S S P} of [q3b] $10,000. [al] Split the sale [ti4] by relative {SSP|S S P}: [k1] gear is 90% and [k2] points are 10% of the [k3] $100,000 total, allocating [k4] $81,000 to gear [k5] and $9,000 to points. [jl1] Record the sale [ti5] and defer the points: [g1] debit [g1b] cash, [g2] credit [g2b] sales revenue for $81,000, [g3] and credit [g3b] contract liability for $9,000. [rd] Now track [ti6] redemptions: [y0] shoppers use [y0b] 4,000 points in Year 1. [y1] Divide by the 10,000 expected redemptions [y1b] for [y1c] 40%. [y2] Forty percent of the liability [y2b] earns [y2c] $3,600. [y5] Never divide by all [y5b] 12,500 issued. [rdj] Book [ti8] that redemption: [h1] debit [h1b] contract liability [h2] and credit [h2b] sales revenue for $3,600, [y3] leaving [y4] $5,400 deferred at year-end.

## Gift cards and breakage (giftcards)

```screen
strip 4
# Selling gift cards creates __@ti1 a contract liability__
[left 42]
image gift-card-breakage-tray 4:3 w=540
[right]
big @c0 Panda Retail Inc. sells $200,000 // of gift cards on January 1, Year 1
list plain
- @c3 __@c3b=yellow No revenue__ on day one
- @c4 Panda Retail Inc. still owes __@c4b* future goods__
--- @jgc
# Record the __@ti9 day-one gift card sale__
journal January 1, Year 1
- @c1 Dr __@c1b Cash__ | 200,000
- @c2 Cr __@c2b* Contract liability__ | 200,000
text @c5 Every dollar sits in __@c5b unearned revenue__ until used
--- @br
# Split $200,000 into __@ti2 redeemed and breakage__
stack max=200000 Panda Retail Inc.'s historical estimate
- @s1 green 180000 __@s1b $180,000 (90%)__ ;; Expected to be redeemed
- @s2 gray 20000 __@s2b* $20,000 (10%)__ ;; Expected breakage
text @s3 No state unclaimed property claim applies
--- @y1
strip done 4 @w4 $80,000 rev
# Year 1 breakage follows __@ti3 actual redemptions__
big @w0 Year 1 redemptions: __@w0b $72,000__
eq @w1 $72,000 ÷ $180,000 | @w1b = ((@w1c **40%**))
eq @w2 Breakage: 40% × $20,000 | @w2b = ((@w2c **$8,000**))
eq @w3 Revenue: $72,000 + $8,000 | @w3b = ((@w4 **$80,000**))
--- @jg
# Record Year 1 redemptions __@ti4 and breakage together__
journal Year 1 gift card activity
- @j1 Dr __@j1b Contract liability__ | 80,000
- @j2 Cr __@j2b* Sales revenue__ | 80,000
text @j3 Year 1 ending contract liability: __@j3b $120,000__
--- @dn
# The denominator trap: __@ti5=yellow $200,000 vs. $180,000__
[left 36]
image scale 1:1 w=430
[right]
table Year 1 breakage on $72,000 used | Share | Breakage
- @n1 Wrong: ÷ $200,000 sold | 36% | __@n1b=yellow $7,200__
- @n2 Right: ÷ $180,000 expected | 40% | ((@n2b $8,000))
text @n3 Dividing by total sold misses __@n3b=yellow $800__ of revenue
--- @y2
# Track Year 1 and Year 2 __@ti6 in one rollforward__
table | Redeemed | Share | Breakage | Revenue | Ending liab.
- @e1 Year 1 | $72,000 | 40% | $8,000 | $80,000 | $120,000
- @e2 Year 2 | ((@e2b=black 63,000)) | ((@e2c 35%)) | ((@e2d 7,000)) | ((@e2e 70,000)) | ((@e2f $50,000))
text @e3 Final 25% ($5,000 breakage) arrives with the last $45,000 used
--- @es
# Three paths when cards __@ti7 go unused__
stairs
- @p1 Free of state // unclaimed laws? | @p1+1.2 No > Owed to state (never revenue)
- @p2 Expect to keep // predictable breakage? | @p2+1.2 No > Wait until remote
- @p3 (end) Recognize proportionally // with redemptions
--- @st
# Compare Year 1 if __@ti8 a state claims unused cards__
[left 34]
image statehouse 1:1 w=400
[right]
columns h=280 $
- (legend) green Year 1 revenue
- (legend) gray Ending Year 1 liability
- @z1 Entitled | ((@z1b 80000)) | 120000
- @z2 State law | ((@z2b=black 72000)) | ((@z2c 128000))
[full]
text @z3 Unused money owed to a state is __@z3b=yellow never revenue__
```

Finally, gift cards. [c0] On January 1, Year 1, Panda Retail sells $200,000 of gift cards at the counter. [c3] Selling a card creates [ti1] a contract liability with [c3b] zero revenue on day one, [c4] because Panda still owes [c4b] future merchandise. [jgc] Record [ti9] the sale: [c1] debit [c1b] cash [c2] and credit [c2b] contract liability for the full amount, [c5] parking every dollar in [c5b] unearned revenue. [br] Next, split the cards into [ti2] redeemed and breakage. [s1] From history, Panda expects [s1b] 90%, or $180,000, to be redeemed. [s2] The unused [s2b] 10%, or $20,000, is expected breakage, [s3] and no state law claims it. [y1] Breakage is recognized [ti3] proportionally as shoppers redeem cards. [w0] In Year 1, shoppers redeem [w0b] $72,000. [w1] Divide by expected redemptions [w1b] for [w1c] 40%. [w2] Forty percent of expected breakage [w2b] equals [w2c] $8,000. [w3] Add both pieces [w3b] for [w4] $80,000 of Year 1 revenue. [jg] Record both [ti4] together: [j1] debit [j1b] contract liability [j2] and credit [j2b] sales revenue for $80,000, [j3] leaving [j3b] $120,000 owed. [dn] Watch [ti5] the denominator trap. [n1] Dividing by all $200,000 sold gives 36% and [n1b] $7,200. [n2] Always divide by expected redemptions for 40% and [n2b] $8,000; [n3] the wrong denominator understates revenue by [n3b] $800. [y2] Carry it into [ti6] Year 2. [e1] Year 1 ended at $120,000 owed. [e2] In Year 2, shoppers redeem [e2b] $63,000, which is [e2c] 35% of $180,000, unlocking [e2d] $7,000 of breakage for [e2e] $70,000 of revenue and [e2f] $50,000 remaining. [e3] The final 25% arrives with the remaining redemptions. [es] Know all [ti7] three breakage paths. [p1] First, is it free of state unclaimed property laws? If not, remit unused cash to the state and never record revenue. [p2] Second, does the seller expect predictable breakage? If not, wait until redemption becomes remote. [p3] With two yeses, recognize breakage proportionally. [st] Compare Year 1 if [ti8] state law applies: [z1] entitled breakage earns [z1b] $80,000 with $120,000 owed, while [z2] state law limits revenue to [z2b] $72,000 and leaves [z2c] $128,000 owed, because [z3] unclaimed property owed to a state is [z3b] never revenue.

## Every rule on one screen (recap)

```screen
strip off
# Buybacks, rights, and gift cards __@ti1 on one screen__
recap
- @r1 :undo-2: Forward or call < original | @r1b Always __@r1c* a lease__
- @r2 :banknote: Forward or call >= original | @r2b Always __@r2c* financing__
- @r3 :handshake: Customer put option | @r3b Check __@r3c* economic incentive__ vs. market
- @r4 :tag: Material right option | @r4b Allocate __@r4c* incremental SSP__; defer until used
- @r5 :gift: Gift card breakage | @r5b Recognize __@r5c* proportionally__ to expected redemptions
- @r6 :landmark: State unclaimed law | @r6b Stays a __@r6c* liability__; never revenue
```

Here is the whole playbook [ti1] on one screen. [r1] A forward or call below the original price is always [r1b] [r1c] a lease. [r2] At or above the original price, it is always [r2b] [r2c] financing. [r3] For a customer put option, test [r3b] [r3c] economic incentive against expected market value; without it, record a sale with a right of return. [r4] An option or loyalty program giving a material right allocates [r4b] [r4c] incremental standalone selling price to a contract liability. [r5] Predictable gift card breakage is recognized [r5b] [r5c] proportionally over expected redemptions, not total cards sold. [r6] And unredeemed cards claimed by state law stay a [r6b] [r6c] liability forever.

## Where to go next (outro)

Whenever goods or customers can come back after cash changes hands, track who holds control and what obligation remains. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, One hard contract, all five steps, we'll run a complete multi-element deal from day one through year-end. [date] See you there.
