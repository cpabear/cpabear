---
number: 6.10
title: The basis of shares, // coins, and splits
subtitle: Lots, reinvested dividends, splits, and holding periods
bear: chart
voice: Rob
spoken: shine
links: Determination of Basis: the chapter, practice questions, and a simulation
---

## Why every batch needs its own tag (hook)

```screen
# Identical shares and coins carry __@ti1 different bases__
[left 40]
image stock-lots-drawer 1:1 w=500
[right]
big @h1 Every purchase creates __@h1b* its own lot__
list plain
- @h2 Each lot has __@h2b its own cost__
- @h3 And __@h3b its own start date__
- @h4 Selling part of a holding means // __@h4b* picking which lot left__
--- @dw
# Four events __@ti2 reshape your basis__
cards h=210
- @e1 ![stock-lots-drawer] __@e1b Lots__ ;; FIFO or specific // identification
- @e2 ![shares] __@e2b Reinvested // dividends__ ;; Taxed now, // __@e2c new lot__
- @e3 ![split-share] __@e3b Splits__ ;; Same basis, // __@e3c more shares__
- @e4 ![digital-asset-wallets] __@e4b Wallets__ ;; Tracked __@e4c* account // by account__
```

When you buy stock or crypto on different dates, every share or coin looks the same, yet carries [ti1] a different basis. [h1] Each purchase creates [h1b] its own lot, [h2] with [h2b] its own cost [h3] and [h3b] start date. [h4] Sell part of a position, and your gain depends on [h4b] which lot left. [dw] Four events [ti2] reshape basis: [e1] picking [e1b] lots when you sell, [e2] [e2b] reinvested dividends creating a [e2c] new lot, [e3] [e3b] splits spreading old basis over [e3c] more shares, [e4] and digital assets tracked [e4b] [e4c] wallet by wallet. [title] In this video, we'll follow one investor's brokerage drawer and crypto accounts. We'll track [lots] stock lots, add [reinvest] reinvested dividends, run [splits] a split across lots, and allocate [classes] preferred stock dividends. Then we'll sort [wallets] crypto wallets, cover [earned] coins acquired without buying, and check [clock] the holding clock.

## Stock lots: FIFO or specific identification (lots)

```screen
# Nora buys Grizzly Inc. stock in __@ti1 two lots__
[left 40]
image stock-lots-drawer 1:1 w=480
[right]
big @l0 Grizzly Inc. common stock
list plain
- @l1 Lot 1 (Feb 10, 2024): // 100 shares at $40 = __@l1b $4,000__
- @l2 Lot 2 (Aug 15, 2025): // 100 shares at $70 = __@l2b $7,000__
- @l3 Total: __@l3b 200 shares__ for $11,000
--- @sl
# In June 2026, she sells __@ti2 100 shares for $8,000__
columns h=370 $
- (legend) green Gain on sale
- (legend) gray Basis used
- @c1 FIFO (Lot 1) | ((@c1b 4000)) | 4000
- @c2 Specific ID (Lot 2) | ((@c2b=black 1000)) | 7000
small @ff FIFO: first in, first out
--- @tc
# Which lot leaves changes __@ti5 size and character__
table June 2026 sale of 100 shares | Basis | Gain | Character
- @k1 FIFO (Lot 1, Feb 2024) | $4,000 | ((@k1b $4,000)) | __@k1c* Long-term__ (> 1 yr)
- @k2 Specific ID (Lot 2, Aug 2025) | $7,000 | ((@k2b=black $1,000)) | __@k2c=yellow Short-term__ (<= 1 yr)
--- @ru
# Naming the lot __@ti3* must happen on time__
stairs
- @q1 Did Nora identify Lot 2 // __@q1b* at or before__ the sale? | @q1+1.5 No > Default to FIFO
- @q2 Does she keep records // __@q2b matching that lot__? | @q2+1.5 No > Default to FIFO
- @q3 (end) __@q3b* Specific identification__ // applies
--- @av
# Watch the __@ti4=yellow average cost__ trap
[left 38]
image share-price 1:1 w=460
[right]
big @a1 Do not average __@a1b=yellow* individual stocks__
list plain
- @a2 Average cost is $55 a share, // but __@a2b you cannot use $5,500__
- @a3 Use __@a3b* FIFO__ by default, or // __@a3c* contemporaneous specific ID__
```

Meet Nora. She buys [l0] Grizzly Inc. common stock in [ti1] two lots. [l1] Lot 1, bought February 10, 2024, is 100 shares at $40, or [l1b] $4,000. [l2] Lot 2, bought August 15, 2025, is 100 shares at $70, or [l2b] $7,000. [l3] Together, she owns [l3b] 200 shares for $11,000. [sl] Suppose in June 2026 she sells [ti2] 100 shares at $80 for $8,000. [ff] Under [c1] FIFO, first in, first out, Lot 1 leaves first for a [c1b] $4,000 gain. [c2] Under specific identification, she picks Lot 2 for only a [c2b] $1,000 gain. [tc] Notice how that choice shifts [ti5] size and character. [k1] FIFO gives [k1b] $4,000, yet it's [k1c] long-term from 2024. [k2] Specific ID cuts gain to [k2b] $1,000, yet makes it [k2c] short-term from 2025. [ru] To pick Lot 2, [ti3] timing is everything. [q1] She must name those exact shares [q1b] at or before the sale, never at tax time, [q2] and keep records [q2b] matching that lot. [q3] Two yeses let [q3b] specific identification apply; otherwise FIFO controls. [av] Skip the [ti4] average cost trap. [a1] Don't average lots of [a1b] individual company stock. [a2] Her shares average $55, yet [a2b] $5,500 is wrong. [a3] Use [a3b] FIFO or [a3c] contemporaneous specific ID.

## Taxable dividends and reinvested shares (reinvest)

```screen
# A reinvested dividend creates __@ti1 a brand-new lot__
svg h=420
<trail y="200" stops="t1 220, t2 790, t3 1360" />
<g data-at="t1"><icon name="coins" x="220" y="120" size="64" /><text x="220" y="280" text-anchor="middle" font-weight="500" hl="t1b">$1,200 dividend</text><text class="ax" x="220" y="330" text-anchor="middle">Taxable income in Dec 2025</text></g>
<g data-at="t2"><icon name="plus-circle" x="790" y="120" size="64" /><text x="790" y="280" text-anchor="middle" font-weight="500" hl="t2b">20 new shares</text><text class="ax" x="790" y="330" text-anchor="middle">Bought at $60 each</text></g>
<g data-at="t3"><icon name="calendar" x="1360" y="120" size="64" class="green" /><text x="1360" y="280" text-anchor="middle" font-weight="500" hl="t3b">New lot: $1,200 basis</text><text class="ax" x="1360" y="330" text-anchor="middle">Holding starts Dec 2, 2025</text></g>
--- @br
# Reinvested shares __@ti2 add to total basis__
bridge h=440 $
- @b0 (start) Lot 1 (100 sh) | ((@b0b=black 4000))
- @b1 Lot 2 (100 sh) | +7000
- @b2 Lot 3 reinvested // (20 sh) | ((@b2b +1200))
- @b3 (total) Basis of 220 shares | ((@b3b 12200))
--- @db
# Forgetting Lot 3 taxes $1,200 __@ti3=yellow twice__
table Selling all 220 shares for $15,000 | Right basis | Forgetting Lot 3
- @d1 Sale proceeds | $15,000 | $15,000
- @d2 Total basis | ((@d2a 12,200)) | ((@d2b=black 11,000))
- (total) @d3 Gain reported | ((@d3a $2,800)) | __@d3b=yellow $4,000__
--- @co
# Cash-option stock dividends work __@ti4 the same way__
[left 38]
image shares 1:1 w=460
[right]
big @d4 Could shareholders __@d4b* choose cash__ instead?
list plain
- @d5 __@d5b=yellow* Taxable dividend__ at distribution-date value
- @d6 That value becomes the __@d6b* new shares' basis__
- @d7 New holding period starts __@d7b the next day__
```

Back up before any sale: reinvesting a dividend [ti1] creates a brand-new lot. On December 1, 2025, Grizzly Inc. pays a [t1] [t1b] $1,200 dividend, taxable in 2025 even with no cash in hand. [t2] It buys [t2b] 20 new shares at $60 each. [t3] They become [t3b] Lot 3, starting a new holding clock on December 2. [br] Walk the bridge: reinvested shares [ti2] add to total basis. [b0] Lot 1 is [b0b] $4,000, [b1] Lot 2 adds $7,000, [b2] Lot 3 adds [b2b] $1,200, [b3] bringing 220 shares to [b3b] $12,200. [db] Forgetting Lot 3 taxes that dividend [ti3] twice. [d1] Sell all shares for $15,000: [d2] with [d2a] $12,200 basis, [d3] gain is [d3a] $2,800. [d2b] Drop Lot 3 to $11,000, and gain jumps to [d3b] $4,000, taxing the dividend again. [co] Taxable stock dividends work [ti4] the same way. [d4] Whenever shareholders could [d4b] choose cash instead, [d5] the shares are a [d5b] taxable dividend at fair market value, [d6] that value becomes [d6b] their basis, [d7] and holding starts [d7b] the next day.

## Stock splits spread basis across every lot (splits)

```screen
# A 2-for-1 split adds shares, __@ti1* never basis__
[left 38]
image split-share 1:1 w=470
[right]
big @s0 March 2026: Grizzly Inc. splits __@s0b 2 for 1__
list plain
- @s1 __@s1b* Not income__ to Nora
- @s2 Total basis stays __@s2b* $12,200__
- @s3 Same rule for a __@s3b nontaxable // common-on-common__ stock dividend
--- @st
# Lot 1 doubles in shares and __@ti2 halves per share__
stack @st max=4000 Before split: 100 shares at $40 each
- @x1 gray 4000 __@x1b $4,000__ ;; 100 shares
stack @x2 max=4000 After 2-for-1 split: 200 shares at $20 each
- @x2 green 2000 __@x2b $2,000__ ;; 100 old shares
- @x3 green 2000 __@x3b $2,000__ ;; 100 split shares
--- @tb
# Split __@ti3 each lot separately__
table Grizzly Inc. lot | Shares | Per share | Total | Start date
- @m1 Lot 1 | 200 | __@m1b $20__ | $4,000 | Feb 10, 2024
- @m2 Lot 2 | 200 | __@m2b $35__ | 7,000 | Aug 15, 2025
- @m3 Lot 3 (reinvested) | 40 | __@m3b $30__ | 1,200 | Dec 1, 2025
- (total) @m4 Total | ((@m4a 440)) | | ((@m4b $12,200)) | __@m4c* Tacks per lot__
--- @sm
# Same rule for a __@ti4 same-class stock dividend__
[left 38]
image equal-shares 1:1 w=460
[right]
big @q1 Example: __@q1b 20% common dividend__
list plain
- @q2 100 shares costing $6,000 ($60 each) // become __@q2b 120 shares__
- @q3 Basis stays $6,000: now __@q3b* $50 a share__
- @q4 New shares __@q4b* tack__ the old holding date
```

In March 2026, Grizzly Inc. declares [s0] a [s0b] 2-for-1 stock split. [ti1] A split adds shares, never basis. [s1] It's [s1b] not income, [s2] and Nora's total basis stays [s2b] $12,200. [s3] A [s3b] nontaxable common-on-common stock dividend works identically. [st] Watch Lot 1. [x1] Before the split, 100 shares cost [x1b] $4,000, or $40 each. [x2] Afterward, 100 old shares carry [x2b] $2,000 [x3] and 100 split shares carry [x3b] $2,000, [ti2] cutting basis per share in half to $20. [tb] With multiple lots, [ti3] split each lot separately so dates never mix. [m1] Lot 1 becomes 200 shares at [m1b] $20. [m2] Lot 2 becomes 200 shares at [m2b] $35. [m3] Lot 3 becomes 40 shares at [m3b] $30. [m4] She holds [m4a] 440 shares for [m4b] $12,200, and every split share [m4c] tacks its parent lot's date. [sm] It's the exact same math for a [ti4] same-class stock dividend: [q1] on a [q1b] 20% common stock dividend, [q2] 100 shares costing $6,000 become [q2b] 120 shares, [q3] dropping basis to [q3b] $50 a share, [q4] while [q4b] tacking the original holding period.

## Different classes: allocate by value (classes)

```screen
# Preferred stock on common cannot be __@ti1 divided evenly__
[left 38]
image unequal-shares 1:1 w=470
[right]
big @p0 Polar Co. stock, bought in 2023
list plain
- @p1 200 common shares cost __@p1b $24,000__
- @p2 Feb 2026: nontaxable dividend of // __@p2b 100 preferred shares__
- @p3 Split basis by __@p3b* fair market value__ // on the distribution date
--- @al
# Step 1: measure __@ti2 distribution-date value__
stack @al max=48000 Value on distribution date: $48,000
- @v1 gray 36000 __@v1b 75%__ ;; Common: 200 × $180 = $36,000
- @v2 green 12000 __@v2b 25%__ ;; Preferred: 100 × $120 = $12,000
text @v3 Use fair market value on the __@v3b distribution date__, never par value
--- @bs
# Step 2: split Nora's __@ti4 $24,000 basis__ the same way
stack @bs max=24000 Allocated basis: $24,000 total
- @u1 gray 18000 __@u1b $18,000__ ;; Common (75%)
- @u2 green 6000 __@u2b* $6,000__ ;; Preferred (25%, or $60 a share)
text @u3 Total basis stays $24,000; only the __@u3b split between classes__ changes
--- @sl
# Then she sells the preferred shares in __@ti3 April 2026__
[left 54]
doc Sale of 100 Polar Co. preferred shares
- @k1 Sale price | $13,000
- @k2 Allocated basis | ((@k2b=black (6,000)))
- (total) @k3 Long-term gain | ((@k3b $7,000))
[right]
list plain
- @k4 Common is $200 now: // __@k4b=yellow ignore sale-date value__
- @k5 Holding period // __@k5b* tacks to 2023__
```

What if the new shares are a different class? [p0] Nora also owns Polar Co. stock from 2023: [p1] 200 common shares costing [p1b] $24,000. [p2] In February 2026, Polar Co. pays a nontaxable dividend of [p2b] 100 preferred shares. [ti1] You can't divide $24,000 evenly across two different classes. [p3] Allocate basis by [p3b] fair market value on the distribution date. [al] Step 1: measure [ti2] distribution-date value. [v1] Common is $36,000, [v1b] 75% of the $48,000 total. [v2] Preferred is $12,000, [v2b] 25%. [v3] Always lock weights on the [v3b] distribution date, never par value. [bs] Step 2: apply those percentages to [ti4] Nora's $24,000 basis. [u1] [u1b] $18,000 stays on common, [u2] and [u2b] $6,000 moves to preferred, or $60 a share. [u3] Total basis never grows; only the [u3b] split between classes changes. [sl] In [ti3] April 2026, she sells the preferred shares for [k1] $13,000. [k2] Subtract [k2b] $6,000, [k3] leaving a [k3b] $7,000 gain. [k4] Even if common rose to $200 by April, [k4b] ignore sale-date values. [k5] And the gain is long-term because preferred shares [k5b] tack back to 2023.

## Digital assets: wallet by wallet (wallets)

```screen
# Digital assets are tracked __@ti1* wallet by wallet__
[left 44]
image digital-asset-wallets 3:2 w=540
[right]
big @d0 Starting __@d0b* January 1, 2025__
list plain
- @d1 Crypto, stablecoins, and __@d1b NFTs__ are property
- @d2 Cost basis includes __@d2b* fees and commissions__
- @d3 Never pool lots across __@d3b=yellow different wallets__
--- @ac
# Nora holds coins in __@ti2 two separate places__
table Where the coins sit | Acquired | Cost + fees
- @w1 Wallet A (self-custody) | 2023 (1 coin) | __@w1b $10,000__
- @w2 Account B (exchange) | __@w2a Feb 2026__ (1 coin) | __@w2b $18,200__ ($18,000 + $200 fee)
- @w3 Account B (exchange) | June 2026 (1 coin) | __@w3b $24,000__
--- @sb
# Inside Account B: FIFO vs. __@ti3 specific ID__
columns h=370 $
- @g1 green FIFO (Feb coin) | ((@g1b 7800))
- @g2 green Specific ID (June coin) | ((@g2b 2000))
text @g5 Without contemporaneous specific ID, __@g5b* FIFO inside Account B__ applies
--- @tr
# Two classic crypto basis __@ti6=yellow traps__
table Wrong approach on the $26,000 sale | Wrong gain | Why wrong
- @g3 Dropping the $200 fee | $8,000 | Acquisition fees belong in __@g3b basis__
- @g4 Pooling Wallet A ($10,000) | __@g4b=yellow $16,000__ | Never cross __@g4c* wallet boundaries__
--- @da
# Brokers report sales on __@ti5 Form 1099-DA__
table Sales year | Gross proceeds | Cost basis on 1099-DA
- @y1 2025 sales | __@y1a Reported__ | __@y1b=yellow Not required yet__
- @y2 2026+ sales (covered coins) | __@y2a Reported__ | __@y2b* Reported__ (bought in account 2026+)
--- @fm
# You still report __@ti4 every sale__ yourself
svg h=380
<trail y="190" stops="f1 220, f2 790, f3 1360" />
<g data-at="f1"><icon name="file-text" x="220" y="110" size="64" /><text x="220" y="270" text-anchor="middle" font-weight="500" hl="f1b">Form 1099-DA</text><text class="ax" x="220" y="320" text-anchor="middle">+ your own wallet records</text></g>
<g data-at="f2"><icon name="list-checks" x="790" y="110" size="64" /><text x="790" y="270" text-anchor="middle" font-weight="500" hl="f2b">Form 8949</text><text class="ax" x="790" y="320" text-anchor="middle">Every taxable disposition</text></g>
<g data-at="f3"><icon name="file-spreadsheet" x="1360" y="110" size="64" class="green" /><text x="1360" y="270" text-anchor="middle" font-weight="500" hl="f3b">Schedule D</text><text class="ax" x="1360" y="320" text-anchor="middle">Net capital gain or loss</text></g>
```

Switch to digital assets: crypto, stablecoins, and [d1] [d1b] {NFTs|N F T's}. [d0] Starting [d0b] January 1, 2025, basis is tracked [ti1] wallet by wallet or account by account. [d2] Cost basis includes [d2b] fees and commissions, [d3] and you never pool across [d3b] different wallets. [ac] Look at Nora's [ti2] two accounts. [w1] Wallet A holds one coin from 2023 costing [w1b] $10,000. [w2] Account B holds one coin from [w2a] February 2026 costing $18,000 plus a $200 fee, or [w2b] $18,200, [w3] and one coin from June costing [w3b] $24,000. [sb] In November, she sells one Account B coin for $26,000, testing FIFO against [ti3] specific ID. [g5] Without naming the unit on time, [g5b] FIFO inside Account B controls. [g1] The February coin sells first for a [g1b] $7,800 short-term gain. [g2] Naming the June coin on time cuts gain to [g2b] $2,000. [tr] Dodge two [ti6] crypto traps. [g3] Dropping the $200 fee wrongly yields $8,000 because fees belong in [g3b] basis. [g4] Pulling Wallet A wrongly yields [g4b] $16,000, because you never cross [g4c] wallet boundaries. [da] Custodial brokers report sales on [ti5] {Form 1099-DA|Form ten ninety-nine D A}: [y1] for 2025, [y1a] gross proceeds only, [y1b] no basis yet; [y2] from 2026 on, [y2a] proceeds plus [y2b] cost basis for covered coins. [fm] Even with no {1099-DA|ten ninety-nine D A}, you report [ti4] every sale: [f1] pair [f1b] {1099-DA|ten ninety-nine D A} with your records, [f2] list each sale on [f2b] Form 8949, [f3] and carry totals to [f3b] Schedule D.

## Coins acquired without buying (earned)

```screen
# Rewards and payments are __@ti1 ordinary income__ first
[left 38]
image coin-sprout 1:1 w=470
[right]
big @r0 Services, mining, staking, // and __@r0b hard-fork airdrops__
list plain
- @r1 Taxed at fair market value on // __@r1b* dominion and control__
- @r2 That value becomes __@r2b* initial basis__
- @r3 Holding period starts __@r3b the next day__
--- @ex
# Nora receives 1 staking coin worth __@ti2 $15,000__
table Step | Tax result | Amount
- @e1 On receipt (dominion and control) | Ordinary income | __@e1b $15,000__
- @e2 Initial cost basis | Same value | ((@e2b=black $15,000))
- @e3 Sold 6 months later for $17,000 | Short-term capital gain | ((@e3b $2,000))
--- @sw
# Swapping or spending crypto is __@ti4=yellow a taxable sale__
[left 38]
image scale 1:1 w=460
[right]
big @s0 No __@s0b=yellow like-kind exchange__ for crypto
list plain
- @s1 Trading one coin for another // triggers __@s1b capital gain or loss__
- @s2 Paying for goods or services with // crypto is also a __@s2b taxable disposition__
--- @gf
# Gifted coins follow the __@ti3 dual-basis rule__
[left 38]
image gift 1:1 w=460
[right]
list plain
- @g1 __@g1b* Carryover basis__ if fair value // equals or exceeds donor's basis
- @g2 __@g2b=yellow Dual-basis rule__ if value dropped
- @g3 Holding __@g3b tacks__ with donor's basis, // or starts on gift date for a loss
--- @ih
# Inherited coins reset to __@ti5 value at death__
[left 38]
image estate 1:1 w=460
[right]
list plain
- @h1 Steps __@h1b* up or down__ to value at death // (or alternate valuation date)
- @h2 Holding period is __@h2b* always long-term__
```

What if Nora gets coins without buying them? [r0] Services, mining, staking, and [r0b] hard-fork airdrops are all [ti1] ordinary income. [r1] Measure income at fair market value when she gains [r1b] dominion and control, able to sell or move the units. [r2] That value becomes her [r2b] initial basis, [r3] and holding starts [r3b] the next day. [ex] If she receives a staking coin worth [ti2] $15,000, [e1] she reports [e1b] $15,000 of ordinary income, [e2] takes a [e2b] $15,000 basis, [e3] and a sale six months later for $17,000 yields a [e3b] $2,000 short-term gain. [sw] Remember that [ti4] swapping or spending crypto is taxable. [s0] There's no [s0b] like-kind exchange for crypto: [s1] trading one coin for another triggers [s1b] capital gain or loss, [s2] and paying for goods or services with crypto is also a [s2b] taxable disposition. [gf] Gifted coins follow [ti3] standard gift rules: [g1] [g1b] carryover basis when value equals or beats donor's basis, [g2] or the [g2b] dual-basis rule when value dropped, [g3] [g3b] tacking with donor's basis or starting on the gift date for a loss. [ih] Inherited coins reset to [ti5] value at death: [h1] basis steps [h1b] up or down to death value or the alternate date, [h2] and holding is [h2b] always long-term.

## The holding period clock (clock)

```screen
# Purchased property starts the __@ti1* day after__ you buy
timeline 0..24 pad=0
- @y1 year gray 0..12 2025
- @y2 year gray 12..24 2026
- @d1 2 March 1 ;; Bought
- @d2 14 March 1 ;; Exactly 1 year
- @sp1 span gray 2..14 __@sp1b=yellow Short-term__ (1 year or less)
- @sp2 span green 14..24 __@sp2b* Long-term__ (more than 1 year)
text @d3 Sell on March 1, 2026: short-term. Wait until __@d3b* March 2, 2026__: long-term.
--- @nr
# Apply the clock to __@ti3 Nora's June 2026 sale__
table Grizzly Inc. lot | Acquired | Held in June 2026 | Character
- @n1 Lot 1 | Feb 10, 2024 | Over 1 year | __@n1b* Long-term__
- @n2 Lot 2 | Aug 15, 2025 | 10 months | __@n2b=yellow Short-term__
- @n3 Lot 3 (reinvested) | Dec 1, 2025 | 6 months | __@n3b=yellow Short-term__
--- @tb
# Every holding period rule __@ti2 on one table__
table How acquired | Holding clock starts
- @k1 Cash purchase | __@k1b Day after__ purchase
- @k2 Reinvested dividend or earned coin | __@k2b Day after__ receipt or control
- @k3 Nontaxable split or stock dividend | __@k3b* Tacks__ to old shares
- @k4 Gift | __@k4b Tacks__ (or gift date for FMV loss)
- @k5 Inheritance | __@k5b* Always long-term__
```

Finish with the holding clock, because one day shifts tax rates. [y1] Across 2025 [y2] and 2026, purchased stock or crypto starts [ti1] the day after acquisition and includes the sale day. [d1] Buy March 1, 2025, and day one is March 2. [d2] Sell March 1, 2026: exactly one year, [sp1] still [sp1b] short-term. [d3] Wait until [d3b] March 2, 2026, [sp2] and you cross into [sp2b] long-term, more than one year. [nr] Check [ti3] Nora's Grizzly Inc. lots in June 2026. [n1] Lot 1 is [n1b] long-term. [n2] Lot 2 is [n2b] short-term. [n3] And reinvested Lot 3 is [n3b] short-term, too. [tb] Keep all five rules [ti2] on one table. [k1] Cash purchases start the [k1b] day after buying. [k2] Reinvested dividends and earned coins start the [k2b] day after receipt or control. [k3] Nontaxable splits and stock dividends [k3b] tack onto old shares. [k4] Gifts [k4b] tack with donor's basis, or start on the gift date for a fair market value loss. [k5] Inheritances are [k5b] always long-term.

## Shares and coins on one screen (recap)

```screen
# Track __@ti1 every lot__ and its clock
recap
- @r1 :layers: Stock lots | __@r1b* FIFO__ default; name specific lot by sale time
- @r2 :plus-circle: Reinvested | Taxed now, creating a __@r2b* new lot__ and clock
- @r3 :scissors: Same-class split | Spread old basis over total shares; __@r3b* holding tacks__
- @r4 :pie-chart: Different class | Allocate basis by __@r4b* distribution-date value__
- @r5 :wallet: Digital assets | Track __@r5b* wallet by wallet__ (fees in); use Form 8949
- @r6 :clock: Holding clock | Purchased starts __@r6b* day after__; inherited is long-term
```

Track [ti1] every lot and its clock. [r1] Stock and digital sales default to [r1b] FIFO unless you specifically identify the lot at or before sale. [r2] Reinvested or cash-option dividends are taxed now and start a [r2b] new lot. [r3] Same-class splits and nontaxable dividends spread old basis over more shares, and [r3b] holding periods tack. [r4] Different-class stock dividends allocate basis by [r4b] distribution-date fair market value. [r5] Digital assets are tracked [r5b] wallet by wallet with fees in basis, reported on Form 8949 and Schedule D. [r6] Purchased clocks start the [r6b] day after buying, while inheritances are always long-term.

## Where to go next (outro)

Whenever shares split or coins sit across accounts, keep each lot's cost and start date together, and every gain falls into place. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we tackle the hardest inherited-basis traps: jointly owned property, community property, the six-month alternate valuation date, and income that gets no step-up. [date] See you there.
