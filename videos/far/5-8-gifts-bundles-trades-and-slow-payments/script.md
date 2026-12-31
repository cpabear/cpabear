---
number: 5.8
title: Gifts, bundles, trades, // and slow payments
subtitle: What a plant asset costs when nobody paid cash for it
bear: trophy
voice: Rob
spoken: shine
strip: Gifts | Bundles | Trades | Slow payments
links: Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Four ways to acquire plant assets without plain cash (hook)

```screen
# Not every plant asset comes with __@ti1 one cash check__
[left 38]
image factory 1:1 w=460
[right]
big @h1 ASC 360: property, plant, // and equipment (PP&E)
list plain
- @h2 Historical cost is easy when you // write __@h2b one check for one asset__
- @h3 Four non-cash deals require // __@h3b* their own valuation rules__
--- @four
# Four non-cash ways to __@ti2 acquire PP&E__
cards h=160
- @c1 ![gift] __@c1b Gifts__ ;; Fair value as income
- @c2 ![farmland] __@c2b Bundles__ ;; Split by fair value
- @c3 ![truck-sale] __@c3b Trades__ ;; Commercial substance
- @c4 ![truck-loan] __@c4b Slow notes__ ;; Present value
--- @why
# Initial cost drives __@ti3 years of financial statements__
buckets h=190
- @w1 ![ledger] Balance sheet
  - @w1b Sets carrying value of land, // buildings, and __@w1c* equipment__
- @w2 ![calendar] Income statement
  - @w2b Drives future depreciation, // gains, losses, and __@w2c* interest__
```

Under ASC 360, property, plant, and equipment, or PP&E, enters the books at historical cost. [h1] [h2] That is easy when a firm writes [h2b] one check for one machine, because one invoice sets the cost. [h3] Yet [ti1] not every plant asset arrives with one simple check. [h3b] Four non-cash deals carry their own exam rules. [four] Here are all four ways to [ti2] acquire PP&E without plain cash: [c1] [c1b] a donated gift, [c2] [c2b] a lump-sum bundle of assets, [c3] [c3b] a nonmonetary trade, [c4] and [c4b] a multi-year deferred payment note. [why] Get day-one cost right because it drives [ti3] years of statements. [w1] On the balance sheet, [w1b] it sets carrying amounts for land, buildings, and [w1c] equipment. [w2] On the income statement, [w2b] it controls depreciation, gains, losses, and [w2c] interest expense. [title] We will walk Panda Equipment Corp. through [gifts] a donated office building, [bundles] a three-asset basket purchase, [substance] trades with and without commercial substance, [boot] cash boot received and the 25% rule, and [deferred] buying a heavy press on deferred payments.

## Donated assets (gifts)

```screen
strip 1
# A foundation gives __@ti1 Panda Equipment Corp.__ a building
[left 38]
image gift 1:1 w=450
[right]
table March 1, Year 2 office building | Amount
- @g1 Foundation's carrying amount | __@g1b=yellow $300,000__
- @g2 Property tax assessed value | __@g2b=yellow 420,000__
- @g3 Fair value on donation date | ((@g3b $500,000))
--- @gje
strip done 1 @j2 $500,000
# Record fair value and __@ti2* contribution revenue__
journal March 1, Year 2
- @j1 Dr __@j1b Building__ | 500,000
- @j2 Cr __@j2b* Contribution revenue__ | 500,000
note @j3 Never leave it at $0 ;; Panda Equipment Corp. controls the building, so __@j3b* fair value__ goes on the books.
--- @gtrap
# Why not __@ti3=yellow additional paid-in capital__?
buckets h=190
- @t1 ![office] Private foundation (not an owner)
  - @t1b Credit __@t1c* contribution revenue__ // or a gain in income
- @t2 ![report] Owners investing capital
  - @t2b Credit common stock and // __@t2c additional paid-in capital (APIC)__
--- @gdep
# After donation day: __@ti4 depreciate like any asset__
[left 38]
image office 1:1 w=450
[right]
big @d1 Donated building follow-up
list plain
- @d2 Depreciate __@d2b* $500,000__ over useful life // just like a purchased building
- @d3 Incidental costs to get it ready // are __@d3b capitalized__ too
- @d4 Government grants to businesses follow // __@d4b separate rules__ outside current testing
```

Start with gifts. On March 1, Year 2, a private foundation donates an office building to [ti1] Panda Equipment Corp. with no strings attached, so revenue is recognized right away. [g1] The prompt hands you three figures: the donor's carrying amount, [g1b] [g2] a tax assessed value, [g2b] [g3] and donation-date fair value of [g3b] $500,000. Ignore the first two; only fair value measures what Panda received. [gje] Book the entry. [j1] Debit [j1b] Building, [j2] and credit [j2b] [ti2] Contribution revenue, or a gain, for that fair value. [j3] Even with zero cash paid, Panda controls the building, so [j3b] fair value goes on the books. [gtrap] Catch the favorite distractor: [ti3] why not additional paid-in capital, or APIC? [t2] [t2b] [t2c] APIC tracks capital invested by owners. [t1] A private foundation is not an owner, so U.S. GAAP sends the credit to [t1b] [t1c] income. [gdep] [d1] After donation day, [ti4] depreciate the building like any bought asset: [d2] spread [d2b] that fair value over its useful life, [d3] [d3b] capitalize necessary setup costs, [d4] and remember government grants to businesses follow [d4b] separate rules outside current testing.

## Basket purchases (bundles)

```screen
strip 2
# One lump price for __@ti1 three assets together__
cards h=175
- @b1 ![farmland] __@b1b Land__ ;; Appraised $360,000
- @b2 ![office] __@b2b Building__ ;; Appraised $840,000
- @b3 ![factory-machine] __@b3b Equipment__ ;; Appraised $240,000
text @b4 Total paid: $1,200,000 + $60,000 closing costs = __@b4b* $1,260,000__
--- @bwhy
# Why __@ti2 relative fair value__ matters
[left 38]
image scale 1:1 w=440
[right]
big @w1 Appraised total: __@w1b $1,440,000__
list plain
- @w2 Panda Equipment Corp. paid less: // __@w2b $1,260,000__
- @w3 Land is __@w3b* never depreciated__; // building and equipment have different lives
- @w4 Ignore __@w4b=yellow the seller's book values__ // ($300k, $400k, $100k)
--- @balloc
# Add closing costs first, then __@ti3 split $1,260,000__
table tight Relative fair value allocation | Appraised FV | Share | Allocated cost
- @a1 Land | $360,000 | 3/12 (25%) | @a1b $315,000
- @a2 Building | 840,000 | 7/12 | @a2b ((@a2c $735,000))
- @a3 Equipment | 240,000 | 2/12 | @a3b 210,000
- @a4 (total) __@a4b=arrow Total__ | $1,440,000 | 100% | ((@a4c $1,260,000))
--- @bje
strip done 2 @j4 $1,260,000
# Record each asset at __@ti4 its allocated cost__
journal Basket purchase
- @j1 Dr __@j1b Land__ | 315,000
- @j2 Dr __@j2b Building__ | 735,000
- @j3 Dr __@j3b Equipment__ | 210,000
- @j4 Cr __@j4b Cash__ | 1,260,000
--- @btrap
# Two basket traps to __@ti5=yellow avoid on exam day__
table Shortcut for the building | Building cost | Why it fails
- @r1 Seller's book value (400 ÷ 800) | ((@r1b=black $630,000)) | __@r1c=yellow Wrong base__
- @r2 $1,200,000 without closing costs | ((@r2b=black $700,000)) | __@r2c=yellow Missed $60,000__
- @r3 (total) __@r3b=arrow Relative fair value × $1,260,000__ | ((@r3c $735,000)) | __@r3d* Correct__
```

Next, bundles. [ti1] Panda Equipment Corp. buys three assets together in one deal: [b1] [b1b] land appraised at $360,000, [b2] [b2b] a building at $840,000, [b3] and [b3b] equipment at $240,000. [b4] Panda pays $1,200,000 plus closing costs, [b4b] reaching $1,260,000 total. [bwhy] [w1] Those appraisals total [w1b] $1,440,000, [w2] yet Panda paid [w2b] less. [w3] Splitting by [ti2] relative fair value matters because land is [w3b] never depreciated while buildings and equipment wear out over different lives. [w4] Always ignore [w4b] the seller's old book values. [balloc] Include closing costs first since they help ready all three assets, then [ti3] split the lump sum. [a1] Land is three-twelfths, or 25%, taking [a1b] $315,000. [a2] Building is seven-twelfths, [a2b] taking [a2c] $735,000. [a3] Equipment is two-twelfths, taking [a3b] $210,000. [a4] [a4b] All three foot cleanly to [a4c] the total paid. [bje] Record [ti4] each asset at its allocated share: [j1] debit [j1b] Land, [j2] debit [j2b] Building, [j3] and debit [j3b] Equipment, [j4] then credit [j4b] Cash for the full lump sum. [btrap] Skip [ti5] two exam traps. [r1] Splitting by seller book values lands at [r1b] $630,000 on the [r1c] wrong base. [r2] Omitting closing costs lands at [r2b] $700,000 and [r2c] misses those fees. [r3] [r3b] Relative fair value applied to the full lump sum gives [r3c] $735,000, [r3d] the true cost.

## Trades and commercial substance (substance)

```screen
strip 3
# First question on a trade: __@ti1* commercial substance__
fork
- @f1 Do future cash flows change __@f1b significantly__? | @f1no No > Lacks substance: // full loss; defer gain
- @f2 (end) __@f2b* Has commercial substance__: // fair value, full gain or loss
--- @csdef
# What changes __@ti2 future cash flows__?
cards h=165
- @s1 ![shield] __@s1b Risk__ ;; Different uncertainty
- @s2 ![calendar] __@s2b Timing__ ;; Faster or slower cash
- @s3 ![cash] __@s3b Amount__ ;; Higher output or savings
--- @csa
# Case A: __@ti3 commercial substance__ (boot paid)
[left 34]
image factory-machine 1:1 w=420
[right]
table Old machine + $8,000 cash | Amount
- @a1 Book value ($100k - $60k) | $40,000
- @a2 Fair value of old machine | $52,000
- @a3 Realized gain | ((@a3b $12,000))
- @a4 New machine ($52k + $8k) | ((@a4b $60,000))
--- @csje
# With commercial substance, __@ti4 book the full $12,000 gain__
journal Exchange with commercial substance
- @j1 Dr __@j1b Equipment (new)__ | 60,000
- @j2 Dr __@j2b Accumulated depreciation__ | 60,000
- @j3 Cr __@j3b Equipment (old)__ | 100,000
- @j4 Cr Cash | 8,000
- @j5 Cr __@j5b* Gain on exchange__ | 12,000
--- @ncs
# Case B: __@ti5 lacks commercial substance__ (boot paid)
[left 38]
image three-trucks 1:1 w=450
[right]
big @n1 Same facts, trading similar trucks
list plain
- @n2 Boot paid: $8,000 ÷ $60,000 = __@n2b 13.3%__ (under 25%)
- @n3 __@n3b=yellow* Defer the entire $12,000 gain__
- @n4 New truck: $40,000 BV + $8,000 cash = __@n4b* $48,000__
--- @ncsje
# No gain booked: __@ti6 carryover basis plus cash__
journal Lacks substance (gain, boot paid)
- @k1 Dr __@k1b Equipment (new)__ | 48,000
- @k2 Dr Accumulated depreciation | 60,000
- @k3 Cr Equipment (old) | 100,000
- @k4 Cr Cash | 8,000
--- @nlosswhy
# Case C: a __@ti7* loss never waits__ for substance
[left 38]
image truck-sale 1:1 w=450
[right]
big @m1 Old truck fair value drops to $34,000
list plain
- @m2 Book value ($40,000) exceeds fair value ($34,000)
- @m3 Immediate loss: __@m3b* $6,000__
- @m4 Even without substance, __@m4b* never carry an asset above fair value__
--- @nloss
# Case C entry: __@ti8 recognize the full $6,000 loss__
journal Lacks substance, old FV $34,000
- @l1 Dr __@l1b Equipment (new)__ ($34,000 + $8,000) | 42,000
- @l2 Dr Accumulated depreciation | 60,000
- @l3 Dr __@l3b* Loss on exchange__ | 6,000
- @l4 Cr Equipment (old) | 100,000
- @l5 Cr Cash | 8,000
```

Third topic: nonmonetary trades. [f1] Ask one question first: do the firm's future cash flows change [f1b] significantly? [f2] If yes, the trade [ti1] [f2b] has commercial substance, so use fair value and book the full gain or loss. [f1no] If no, it lacks substance: still book any loss at once, yet defer gains unless cash boot comes in. [csdef] Check all three ways [ti2] future cash flows can shift: [s1] [s1b] risk, [s2] [s2b] timing, [s3] or [s3b] amount. Look at real economic impact, not cosmetic swaps of twin machines. [csa] Work [ti3] Case A, with commercial substance. [a1] Panda trades an old machine with $40,000 book value [a2] and $52,000 fair value, plus $8,000 cash, for a faster machine. [a3] Realized gain is [a3b] $12,000, [a4] and the new machine costs [a4b] $60,000. [csje] [j1] Debit [j1b] new equipment $60,000, [j2] clear [j2b] accumulated depreciation, [j3] remove [j3b] old equipment, [j4] credit cash, [j5] and [ti4] credit [j5b] Gain on exchange for $12,000. [ncs] Now flip to [ti5] Case B: [n1] same numbers, trading similar delivery trucks with unchanged cash flows. [n2] Cash paid is [n2b] 13.3%, below 25%. [n3] Panda [n3b] defers the whole gain, [n4] setting new basis at carryover plus cash: [n4b] $48,000, or fair value minus deferred gain. [ncsje] [k1] Debit [k1b] new equipment for [ti6] $48,000, [k2] clear depreciation, [k3] remove the old truck, [k4] and credit cash, with zero gain booked. [nlosswhy] What about Case C, a loss? [m1] Suppose the old truck's fair value fell to $34,000 [m2] below book value. [m3] That [m3b] $6,000 [ti7] loss never waits, [m4] because U.S. GAAP [m4b] never carries a plant asset above fair value. [nloss] Book [ti8] the full loss: [l1] debit [l1b] new equipment for $42,000, [l2] clear accumulated depreciation, [l3] debit [l3b] Loss on exchange for $6,000, [l4] remove old equipment, [l5] and credit cash.

## When cash boot comes in (boot)

```screen
# Case D: lacking substance with __@ti1 cash boot received__
[left 34]
image excavator 1:1 w=420
[right]
table Old crane trade (+ $10,000 cash) | Amount
- @d1 Book value ($120k - $70k) | $50,000
- @d2 Fair value of old crane | $80,000
- @d3 Realized gain | ((@d3b $30,000))
- @d4 New crane + __@d4b* $10,000 cash__ | $80,000
--- @brule
# Under 25% boot, __@ti2 direction of cash__ sets the rule
buckets h=190
- @r1 ![bills] Boot paid (Case B)
  - @r1b Defer __@r1c* 100% of the gain__
  - @r1d Paying cash is buying, not selling
- @r2 ![cash] Boot received (Case D)
  - @r2b Recognize __@r2c* cash fraction__ of the gain
  - @r2d Receiving cash means you sold a slice
--- @bpct
# Recognize __@ti3 the cash fraction__ of the gain
stack max=80000 Total consideration received: $80,000
- @p2 gray 70000 __@p2b $70,000__ ;; New crane (87.5%)
- @p1 green 10000 __@p1b $10,000__ ;; Cash boot (12.5%)
eq @p3 $30,000 × ($10,000 ÷ $80,000) | @p4 = ((@p4b $3,750))
text @p5 Deferred gain: $30,000 - $3,750 = __@p5b $26,250__
--- @bbas
# Two ways to check __@ti4 the $43,750 new basis__
buckets h=190
- @u1 ![calculator-tape] Fair value less deferred gain
  - @u1b $70,000 - $26,250 = __@u1c* $43,750__
- @u2 ![ledger] Book value minus cash plus gain
  - @u2b $50,000 - $10,000 + $3,750 = __@u2c* $43,750__
--- @bje
# Entry when boot received is __@ti5 under 25%__
journal Lacks substance (12.5% boot)
- @e1 Dr __@e1b Cash__ | 10,000
- @e2 Dr __@e2b* Equipment (new)__ | 43,750
- @e3 Dr Accumulated depreciation | 70,000
- @e4 Cr Equipment (old) | 120,000
- @e5 Cr __@e5b* Gain on exchange__ | 3,750
--- @b25
strip done 3 @t3c 25% flips it
# At __@ti6* 25% boot or more__, the deal is monetary
table $80,000 trade lacking substance | 12.5% ($10k) | 25% ($20k)
- @t1 Treatment | Nonmonetary | @t1b __@t1c* Monetary (both sides)__
- @t2 Gain recognized | ((@t2b=black $3,750)) | @t2c ((@t2d $30,000 full))
- @t3 New crane basis | $43,750 | @t3b ((@t3c $60,000 FV))
```

Now reverse the cash: Case D, lacking commercial substance with [ti1] cash boot received. [d1] Panda trades an old crane with $50,000 book value [d2] and $80,000 fair value [d4] for a similar crane worth $70,000 plus [d4b] $10,000 cash. [d3] Realized gain is [d3b] $30,000. [brule] Below 25%, [ti2] the direction of cash sets the gain rule. [r1] Paying boot defers [r1b] [r1c] all gain because [r1d] paying cash is buying, not selling. [r2] Receiving boot books [r2b] [r2c] the cash slice because [r2d] you sold part of your asset. [bpct] Measure that fraction by dividing cash boot by total consideration received. [p2] Panda receives a [p2b] $70,000 crane [p1] plus [p1b] $10,000 cash, so cash is 12.5% of the deal. [p3] Multiply the gain by [ti3] that cash fraction: [p4] Panda books [p4b] $3,750 [p5] and defers [p5b] $26,250. [bbas] Check [ti4] the new basis two ways. [u1] Fair value minus deferred gain gives [u1b] [u1c] $43,750. [u2] Or book value minus cash plus recognized gain gives [u2b] [u2c] the exact same figure. [bje] Book the entry [ti5] under 25%: [e1] debit [e1b] Cash, [e2] debit [e2b] new equipment for $43,750, [e3] clear accumulated depreciation, [e4] credit old equipment, [e5] and credit [e5b] Gain on exchange for $3,750. [b25] Watch the 25% cliff: what if boot were $20,000, exactly 25%? [t1] At [ti6] 25% or more, the entire trade turns [t1b] [t1c] monetary for both sides, payer and receiver alike. [t2] Instead of [t2b] a partial gain, Panda books [t2c] [t2d] the full $30,000 gain [t3] and records the new crane at [t3b] [t3c] $60,000 fair value.

## Buying on deferred payment terms (deferred)

```screen
strip 4
# Zero interest over three years? __@ti1 It is in the price__
[left 38]
image truck-loan 1:1 w=450
[right]
big @q1 January 1, Year 1 press purchase
list plain
- @q2 Cash down today: __@q2b $50,000__
- @q3 Non-interest note: __@q3b $50,000__ // each December 31 for 3 years ($150,000)
- @q4 No cash price; market rate is __@q4b 10%__
--- @cashp
# First check if a __@ti2 cash selling price__ exists
buckets h=190
- @c1 ![price-list] Known cash price
  - @c1b Record asset directly at __@c1c* cash price__
  - @c1d Difference is the note's discount
- @c2 ![calculator-tape] No cash price (here)
  - @c2b Discount note at __@c2c* market rate (10%)__
  - @c2d Add down payment to present value
--- @dpv
# Discount the note as __@ti3* an ordinary annuity__
table Present value at 10% (3 periods) | Factor | Value
- @v1 Cash down payment (Jan 1) | 1.000000 | $50,000
- @v2 Three $50,000 year-end payments | __@v2b 2.486852__ | ((@v2c $124,343))
- @v3 (double) __@v3b=arrow Equipment cost__ | | ((@v3c $174,343))
note @v4 Ordinary annuity, not annuity due ;; Payments fall at year-end, so use 2.486852, __@v4b=yellow* never 2.735537__.
--- @dst
# Split the $200,000 into __@ti4 asset cost and interest__
stack max=200000 Total cash paid over three years: $200,000
- @s1 gray 50000 $50,000 ;; Cash down
- @s2 green 124343 __@s2b $124,343__ ;; Present value of note
- @s3 (hatch) 25657 __@s3b $25,657__ ;; Hidden interest (discount)
eq @s4 $50,000 + $124,343 | @s5 = ((@s5b $174,343))
--- @dje
strip done 4 @j1b $174,343
# January 1 entry: __@ti5 separate the $25,657 discount__
journal January 1, Year 1
- @j1 Dr __@j1b Equipment__ | 174,343
- @j2 Dr __@j2b* Discount on notes payable__ | 25,657
- @j3 Cr Cash | 50,000
- @j4 Cr __@j4b Notes payable__ | 150,000
--- @dy1
# December 31, Year 1: __@ti6 interest and installment__
journal December 31, Year 1 (10% of $124,343)
- @y1 Dr __@y1b Interest expense__ | 12,434
- @y2 Cr __@y2b Discount on notes payable__ | 12,434
- @y3 Dr __@y3b Notes payable__ | 50,000
- @y4 Cr Cash | 50,000
--- @dy1bs
# Year 1 statements: __@ti7 depreciate $174,343__
statement Panda Equipment Corp. ;; December 31, Year 1 |
- @b1 (label) Balance sheet |
- @b2 > Equipment (depreciable base) | ((@b2b $174,343))
- @b3 > Notes payable, net ($100,000 - $13,223) | ((@b3b=black $86,777))
- @b4 (label) Income statement |
- @b5 > Interest expense (Year 1) | $12,434
--- @dsched
# Effective interest clears __@ti8 all $25,657__ over three years
table tight 10% effective interest | Beg. note | Interest (10%) | Paid | End note
- @z1 Year 1 | $124,343 | @z1b $12,434 | $50,000 | $86,777
- @z2 Year 2 | 86,777 | @z2b 8,678 | 50,000 | 45,455
- @z3 Year 3 | 45,455 | @z3b 4,545 | 50,000 | ((@z3c $0))
- @z4 (total) Total interest | | ((@z4b $25,657)) | $150,000 |
```

Last topic: slow payments. [q1] On January 1, Year 1, Panda buys a heavy press with no stated cash price. [q2] It puts [q2b] $50,000 down [q3] and signs a zero-interest note paying [q3b] $50,000 each December 31 for three years, $200,000 total cash. [q4] Similar loans carry [q4b] 10%. Because nobody lends for free, interest [ti1] is baked into the price. [cashp] First check whether a [ti2] cash selling price exists. [c1] If it does, book the asset at [c1b] [c1c] that cash price [c1d] and treat the gap as discount. [c2] With no cash price here, [c2b] discount the note at [c2c] 10% [c2d] and add the down payment. [dpv] Discount the note [ti3] as an ordinary annuity. [v1] Today's down payment stays $50,000. [v2] Multiply $50,000 by [v2b] the three-year ordinary annuity factor for [v2c] $124,343. [v3] [v3b] Add them for an equipment cost of [v3c] $174,343. [v4] Because payments land at year-end, [v4b] never pick the annuity due factor. [dst] See the split clearly. [s1] Down payment [s2] plus [s2b] note present value [s4] [s5] builds [s5b] the [ti4] asset cost, [s3] leaving [s3b] $25,657 as hidden interest. [dje] On January 1, [j1] debit [j1b] Equipment, [j2] debit [j2b] [ti5] Discount on notes payable as a contra-liability, [j3] credit Cash, [j4] and credit [j4b] Notes payable for face value. [dy1] On December 31, Year 1, 10% of carrying value gives $12,434 of [ti6] interest. [y1] Debit [y1b] Interest expense [y2] and credit [y2b] Discount, [y3] then debit [y3b] Notes payable [y4] and credit Cash for the annual installment. [dy1bs] Check Year 1 statements: [b1] [b2] Panda [ti7] depreciates [b2b] $174,343, never total cash paid; [b3] net debt drops to [b3b] $86,777 after both interest and principal; [b4] [b5] and Year 1 reports $12,434 of interest. [dsched] Watch [ti8] effective interest clear the full discount over all three years: [z1] [z1b] Year 1, [z2] [z2b] Year 2, [z3] [z3b] and Year 3 bring the carrying balance cleanly down to [z3c] zero, [z4] amortizing [z4b] every dollar of hidden interest.

## The whole thing on one screen (recap)

```screen
strip off
# Plant asset cost __@ti1 without plain cash__
recap
- @r1 :gift: Donated asset | Record at __@z1* fair value__; credit revenue
- @r2 :chart-pie: Basket purchase | Add closing costs; __@z2* relative fair value__
- @r3 :git-compare: Has substance | Fair value and __@z3* full gain or loss__
- @r4 :trending-down: Trade loss | Always book __@z4* full loss__ right away
- @r5 :coins: Cash boot | Under 25%, __@z5* cash fraction__; 25%+ monetary
- @r6 :clock: Deferred payment | Down payment plus __@z6* present value__ of note
```

Here are all four rules [ti1] on one screen. [r1] Record a donated asset at [z1] fair value with contribution revenue, not paid-in capital. [r2] Add closing costs to a basket purchase and allocate by [z2] relative fair value. [r3] A trade with commercial substance uses fair value and books the [z3] full gain or loss. [r4] Without commercial substance, still recognize any [z4] full loss right away. [r5] Defer gains unless cash boot comes in: under 25%, book only [z5] the cash fraction; at 25% or more, both sides treat the deal as monetary. [r6] And on deferred payment terms, capitalize the down payment plus [z6] the note's present value.

## Where to go next (outro)

When nobody writes one plain check for a plant asset, follow fair value, commercial substance, or present value, and every depreciation schedule and balance sheet line starts right. [links] The full Property, Plant, and Equipment chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we stay with plant assets and natural resources to work component depreciation, composite rates, and depletion. [date] See you there.
