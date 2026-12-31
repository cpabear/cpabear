---
number: 10.9
title: Property in and out // after formation, and timing
subtitle: Moving assets into and out of a C corporation, and picking the right year
bear: scale
voice: Rob
spoken: shine
strip: Property in | Lease vs. buy | Property out | Timing tools
links: Tax Planning for C Corporations: the chapter, practice questions, and a simulation
---

## Moving property across the corporate wall, and timing (hook)

```screen
# Moving property through a C corp __@ti1 can cost thousands__
[left 38]
image handover 1:1 w=460
[right]
big @op Two walls surround a C corporation
list plain
- @in __@inb* Property in__ can lock up gains // or step down losses
- @ou __@oub* Property out__ triggers double tax // or erases a loss
- @tm Smart __@tmb* timing__ puts deductions // in higher-value years
--- @three
# Three planning fronts after formation
cards h=200
- @c1 ![assets] __@c1b Property in__ ;; Section 351, loss step-down, and leasing
- @c2 ![rental] __@c2b Property out__ ;; Appreciated double tax vs. selling loss assets
- @c3 ![tax-return] __@c3b Year-end timing__ ;; Bonuses, charity, methods, and capital losses
--- @warn
# Why C corps treat gains and losses __@ti2 unevenly__
buckets h=170
- @w1 ![wall] __@w1b Appreciated property__
  - @w2 Trapped in a __@w2b* double-tax__ system
  - @w3 21% corporate tax plus dividend tax
- @w4 ![bills] __@w4b Depreciated property__
  - @w5 Losses __@w5b=yellow* blocked or erased__ on transfers
  - @w6 Must sell to an __@w6b unrelated buyer__ to deduct
```

Forming a C corporation is only day one. Afterward, [ti1] moving property across the corporate wall can cost thousands. [op] [in] Moving [inb] property in can lock up gains or step down built-in losses. [ou] Taking [oub] property out triggers double tax on gains and wipes out losses completely. [tm] And year-end [tmb] timing shifts income and deductions into higher-value years. [three] We'll cover three fronts: [c1] [c1b] property in or leasing instead, [c2] [c2b] property out, [c3] and [c3b] timing tools. [warn] Notice why C corporations treat gains and losses [ti2] unevenly. [w1] [w1b] Appreciated property [w2] sits behind a [w2b] double-tax wall: [w3] 21% inside plus dividend tax on exit. [w4] [w4b] Depreciated property hits the opposite trap: [w5] losses are [w5b] blocked or erased, [w6] so you must sell to an [w6b] unrelated buyer to deduct them. [title] We'll follow Clara and Kodiak Corp. through [propin] loss contributions, [lease] leasing instead of contributing, [propout] property distributions, [bonuses] bonuses and [bunch] charitable bunching, [methods] accounting levers, and [caploss] capital loss timing.

## Contributing property after formation (propin)

```screen
strip 1
# Section 351 still requires __@ti1 80% control__ after formation
[left 40]
image section-351-control 6:5 w=480
[right]
big @s1 Clara owns 100% of Kodiak Corp.
list plain
- @s2 Transferors must hold __@s2b* 80% control__ right after
- @s3 Clara owns 100%, clearing __@s3b Section 351__ alone
- @s4 A minority owner alone triggers a __@s4b=yellow taxable sale__
--- @loss
# Contributing loss property triggers __@ti2 anti-loss-duplication__
[left 38]
image factory-machine 1:1 w=450
[right]
big @lo Clara contributes depreciated equipment
list plain
- @l1 Adjusted basis: __@l1b $120,000__
- @l2 Fair market value: __@l2b $80,000__ ($40,000 built-in loss)
- @l3 Clara recognizes __@l3b=yellow* $0 loss__ under Section 351
--- @step
# Default rule: corporate basis __@ti3 steps down__
stack max=120000 Clara's new stock basis (substituted)
- @b1 gray 120000 $120,000 ;; __@b1b Keeps the $40,000 loss__ in her stock
stack max=120000 Kodiak Corp.'s equipment basis (default)
- @b2 green 80000 $80,000 ;; __@b2b* Stepped down to fair market value__
- @b3 (hatch) 40000 $40,000 ;; __@b3b=yellow Removed__ to stop double loss
text @b4 Sold for $75,000: Kodiak Corp.'s loss is only __@b4b $5,000__
--- @best
strip done 1 @x3 Sell to stranger
# Do not sell to Kodiak Corp.: watch __@ti4 Section 267__
[left 38]
image signing-no 1:1 w=440
[right]
list plain
- @x1 Joint election: cut __@x1b stock basis__ to $80,000 so Kodiak Corp. keeps $120,000
- @x2 Selling loss property to a >50%-owned corp: __@x2b=yellow* disallowed__
- @x3 __@x3b* Better move__: sell to a stranger, deduct __@x3c $40,000__, contribute cash
small @x4 Under $1 million capital: take new __@x4b Section 1244__ shares so a later loss stays ordinary
```

Start with moving property into an existing C corporation. [s1] Clara owns 100% of Kodiak Corp. [s2] Section 351 applies after formation too, so transferors need [ti1] [s2b] 80% control right after. [s3] Clara clears [s3b] Section 351 alone, [s4] whereas a minority owner alone faces a [s4b] taxable exchange. [loss] Clara contributes [lo] depreciated equipment: [l1] [l1b] $120,000 basis, [l2] [l2b] $80,000 fair market value, a $40,000 built-in loss. [l3] Under Section 351, she recognizes [l3b] zero loss. [step] To prevent deducting the same loss twice, [ti2] anti-loss-duplication applies. [b1] Clara's stock keeps her $120,000 basis, [b1b] holding the loss once. [b2] By default, Kodiak's equipment basis [ti3] [b2b] steps down to $80,000, [b3] [b3b] removing the $40,000 loss. [b4] Sold for $75,000, Kodiak's loss is only [b4b] $5,000. [best] [x1] Together, they can elect to cut Clara's [x1b] stock basis to $80,000 so Kodiak keeps $120,000. Want the deduction today? Don't sell to Kodiak: because Clara owns over 50%, [ti4] Section 267 [x2] [x2b] disallows it. [x3] The [x3b] better move is selling to a stranger, deducting [x3c] $40,000 now, and contributing the cash. [x4] Under $1 million capital, take new [x4b] Section 1244 shares for cash so a later loss stays ordinary.

## Leasing property instead of contributing (lease)

```screen
strip 2
# Why lock an __@ti1 appreciating building__ in a C corp?
[left 38]
image office 1:1 w=450
[right]
big @ap Clara owns a building worth $300,000
list plain
- @a1 Her adjusted basis is __@a1b $180,000__
- @a2 Contributing gives Kodiak Corp. a __@a2b $180,000__ basis
- @a3 Every future dollar of growth faces __@a3b=yellow* double tax__
--- @rent
# Better plan: keep the building and __@ti2 lease it__
svg h=265
<building x="560" y="0" width="460" height="240" />
<g><text x="790" y="138" text-anchor="middle" font-weight="500">Kodiak Corp.</text><text class="ax" x="790" y="186" text-anchor="middle">Deducts $36,000 rent</text></g>
<g data-at="r1"><icon name="user-round" x="120" y="84" size="68" /><text x="120" y="200" text-anchor="middle" font-weight="500">Clara (or LLC)</text><text class="ax" x="120" y="242" text-anchor="middle">Owns building</text></g>
<g data-at="r2"><icon name="landmark" x="1460" y="84" size="68" /><text x="1460" y="200" text-anchor="middle" font-weight="500">Tax saved</text><text class="ax" x="1460" y="242" text-anchor="middle">$7,560 at 21%</text></g>
<road y="124" from="530" to="190" around="360" data-at="r1" class="green" />
<g data-at="r1"><icon name="banknote" x="360" y="90" size="60" class="green" /><text class="ax" x="360" y="200" text-anchor="middle">$36,000/yr rent</text></g>
<road y="124" from="1050" to="1390" around="1220" data-at="r2" />
<g data-at="r2"><icon name="receipt-text" x="1220" y="90" size="60" /><text class="ax" x="1220" y="200" text-anchor="middle">21% deduction</text></g>
text @r3 Rent pulls cash out __@r3b* taxed once__, with no FICA or SE tax
--- @exit
strip done 2 @ex2 One tax on exit
# On exit, leasing __@ti3 skips the corporate tax__
[left 38]
image keys 1:1 w=440
[right]
big @ex Suppose the building grows to $500,000
list plain
- @ex1 Clara sells personally: __@ex1b* one level of tax__
- @ex2 No 21% corporate tax and no __@ex2b dividend__ layer
- @ex3 Keep rent at __@ex3b=yellow fair market value__, or excess is a dividend
```

What about appreciated real estate? [ap] Clara owns an [ti1] appreciating building worth $300,000 [a1] with a [a1b] $180,000 basis. [a2] Contributing it gives Kodiak her [a2b] $180,000 basis, [a3] locking all growth inside [a3b] double tax. [rent] Instead, keep the building personally or in an LLC and [ti2] lease it to Kodiak at market rent, say $36,000 a year. [r1] Kodiak deducts $36,000 of rent instead of a nondeductible dividend, [r2] saving $7,560 at 21%. [r3] Clara reports rental income offset by depreciation, pulling cash out [r3b] taxed once with no FICA or SE tax. [exit] On exit, [ex] if the building hits $500,000, [ex1] Clara sells personally with [ex1b] one tax layer, [ex2] [ti3] skipping corporate tax and [ex2b] dividends. [ex3] Keep rent at [ex3b] fair market value, or excess rent becomes a constructive dividend.

## Distributing property out of the corp (propout)

```screen
strip 3
# Distributing appreciated property __@ti1 taxes it twice__
[left 38]
image deed 1:1 w=440
[right]
big @ap Kodiak Corp. distributes land to Clara
list plain
- @d1 Fair market value: __@d1b $300,000__
- @d2 Kodiak Corp.'s adjusted basis: __@d2b $180,000__
- @d3 Kodiak Corp. has ample __@d3b E&P__
--- @dbl
# The combined bill on that land: __@ti2 $96,600__
bridge h=300 max=110000 $
- @t1 (start) Kodiak Corp.: 21% × $120,000 gain | ((@tv1 25,200))
- @t2 Clara: 23.8% × $300,000 dividend | ((@tv2 +71,400))
- @t3 (total) Combined tax | ((@tv3 96,600))
text @t4 Clara takes a __@t4b $300,000__ basis, with zero cash changing hands
--- @dep
# Depreciated property: __@ti3 sell first__, then pay cash
columns h=320 max=70000 $
- (legend) gray Distribute equipment directly
- (legend) green Sell to stranger, distribute $40,000 cash
- @p1 Corporate loss deducted | ((@pv1=black 0)) | ((@pv2 60000))
- @p2 Corporate tax saved (21%) | ((@pv3=black 0)) | ((@pv4 12600))
small @p3 Equipment basis $100,000, fair market value $40,000; Clara's dividend is __@p3b $40,000__ either way
--- @mir
strip done 3 @m2 Sell loss first
# The mirror rule for __@ti4 property going out__
[left 38]
image scale 1:1 w=440
[right]
list plain
- @m1 __@m1b Appreciated property__: avoid distributing unless a capital loss offsets the gain
- @m2 __@m2b* Depreciated property__: never distribute directly; loss vanishes forever
- @m3 Always __@m3b* sell at the corporate level__ first, then distribute cash
```

Now move property out of the corporation. [ap] Kodiak Corp. distributes land [d1] worth [d1b] $300,000 [d2] with a [d2b] $180,000 basis [d3] and ample [d3b] E&P. Distributing appreciated property [ti1] taxes it twice. [dbl] [t1] First, Kodiak is taxed as if it sold the land: 21% of $120,000 is [tv1] $25,200. [t2] Second, Clara reports a $300,000 dividend at 23.8%, or [tv2] $71,400. [t3] Total tax: [ti2] [tv3] $96,600. [t4] Clara gets a [t4b] $300,000 basis, with zero cash changing hands. [dep] Now try depreciated equipment: [p3] $100,000 basis, worth $40,000. Distribute it directly, and Kodiak deducts [pv1] zero loss, [pv3] saving zero tax, while Clara takes a $40,000 basis and the $60,000 loss disappears forever. Instead, [ti3] sell first to an unrelated buyer for $40,000 and distribute the cash. [p1] Kodiak deducts [pv2] $60,000, [p2] saving [pv4] $12,600 at 21%, while Clara gets the same [p3b] $40,000 dividend. [mir] Remember the mirror rule for [ti4] property going out: [m1] avoid distributing [m1b] appreciated property unless an expiring capital loss absorbs the gain, [m2] and never distribute [m2b] depreciated property directly. [m3] [m3b] Sell at the corporate level first.

## Year-end bonuses and charitable gifts (bonuses)

```screen
strip 4
# Accrual-method bonuses: the __@ti1 2½-month rule__
[left 38]
image calendar 1:1 w=440
[right]
big @bn Fixed and accrued on December 31, 2026
list plain
- @b1 Paid by __@b1b* March 15, 2027__: deductible in 2026
- @b2 Paid __@b2b=yellow after March 15__: waits until 2027
- @b3 Owed to a __@b3b=yellow* >50% owner__: Section 267 defers until paid
--- @btab
# Four bonuses accrued on __@ti2 December 31, 2026__
table Recipient (cash-method) | Amount | Paid in 2027 | Deduct in
- @r1 Unrelated staff | $80,000 | March 10 | @d1 __@d1b* 2026__
- @r2 30% shareholder-manager | 50,000 | March 1 | @d2 __@d2b* 2026__
- @r3 Clara (60% owner-president) | ((@rv3 40,000)) | February 1 | @d3 __@d3b=yellow* 2027__
- @r4 Unrelated staff | ((@rv4 30,000)) | April 1 | @d4 __@d4b=yellow* 2027__
text @r5 Deduct __@r5b $130,000__ in 2026; __@r5c $70,000__ waits until 2027
--- @ch
# Charitable gifts: __@ti3 April 15__ and a __@ti4 1% floor__
[left 40]
image charitable-floor-lanes 4:3 w=470
[right]
big @ch1 Accrual-method C corporations
list plain
- @ch2 Board-authorized gift paid by __@ch2b* April 15__: deduct in 2026
- @ch3 Starting 2026: deductible only __@ch3b* above 1%__ up to __@ch3c 10%__ of modified taxable income
```

Now switch to year-end timing for an accrual, calendar-year C corporation. [bn] Start with bonuses fixed on December 31, 2026. [b1] Under the [ti1] two-and-a-half-month rule, bonuses to unrelated employees paid by [b1b] March 15, 2027 are deducted in 2026. [b2] Pay [b2b] after March 15, and the deduction waits until 2027. [b3] And under Section 267, a bonus owed to a [b3b] more-than-50% cash-method owner waits until paid, even if paid in January. [btab] Test four bonuses accrued [ti2] December 31, 2026. [r1] $80,000 to unrelated staff, paid March 10: [d1] [d1b] 2026. [r2] $50,000 to a 30% manager, paid March 1: not over 50%, so [d2] [d2b] 2026. [r3] [rv3] $40,000 to Clara, a 60% owner, paid February 1: Section 267 pushes it to [d3] [d3b] 2027. [r4] [rv4] $30,000 to staff paid April 1: past March 15, so [d4] [d4b] 2027. [r5] That's [r5b] $130,000 in 2026 and [r5c] $70,000 waiting. [ch] Next, charity. [ch1] Don't confuse the bonus date with charity: [ch2] a board-authorized gift counts for 2026 if paid by [ti3] [ch2b] April 15, the 15th day of the fourth month. [ch3] Starting in 2026, corporate gifts face a [ti4] [ch3b] 1% floor alongside the [ch3c] 10% cap.

## Bunching charity over the 1% floor (bunch)

```screen
# Bunching $80,000 into one year saves __@ti1 $4,200__
stack max=80000 Giving $40,000 each year ($20,000 floor twice)
- @s1 (hatch) 40000 $40,000 ;; __@s1b=yellow Lost under 1% floor__
- @s2 gray 40000 $40,000 ;; Deducted over 2 years
stack max=80000 Giving all $80,000 in 2026 ($20,000 floor once)
- @s3 (hatch) 20000 $20,000 ;; __@s3b Floor paid once__
- @s4 green 60000 $60,000 ;; __@s4b* Deducted in 2026__
eq @s5 Extra $20,000 deduction × 21% | @s6 = ((@sv6 **$4,200 saved**))
--- @fl
# Amounts below 1% are usually __@ti2=yellow lost forever__
[left 38]
image donation-jar 1:1 w=440
[right]
big @f1 On $2,000,000 of modified taxable income
list plain
- @f2 Floor is __@f2b $20,000__ (1%); cap is __@f2c $200,000__ (10%)
- @f3 Excess over 10% carries forward __@f3b 5 years__
- @f4 Under-floor amounts carry forward __@f4b=yellow* only__ if the 10% cap was exceeded
```

Watch how bunching beats that 1% floor. With $2,000,000 of modified taxable income each year, Kodiak's floor is $20,000. Giving $40,000 in 2026 and $40,000 in 2027 loses $20,000 twice: [s1] [s1b] $40,000 disappears under the floor, [s2] deducting just $40,000 total. Bunch all $80,000 into 2026: [s3] pay the [s3b] $20,000 floor once, [s4] and deduct [s4b] $60,000. [s5] That extra $20,000 times 21% [s6] saves [ti1] [sv6] $4,200. [fl] Why can't Kodiak carry forward the lost $20,000? [f1] On $2,000,000 of income, [f2] the floor is [f2b] $20,000 and the cap is [f2c] $200,000. [f3] Gifts above 10% carry forward [f3b] five years. [f4] Amounts below 1% carry forward [f4b] only from a year that also exceeded the 10% cap; otherwise they are [ti2] lost forever.

## Cash vs. accrual and cost recovery (methods)

```screen
# Cash vs. accrual: __@ti1 how much timing room__ you have
buckets h=180
- @m1 ![cash] __@m1b Cash method__
  - @m2 Smaller C corps under gross receipts test
  - @m3 Shift timing by __@m3b* billing or paying__ in Dec vs. Jan
- @m4 ![invoice] __@m4b Accrual method__
  - @m5 Income fixed when __@m5b shipped or earned__
  - @m6 Changing an invoice date alone __@m6b=yellow* fails__
--- @cr
# Accrual levers: __@ti2 depreciation, research, and interest__
[left 40]
image obbba-cost-recovery-flow 4:3 w=470
[right]
list plain
- @c1 __@c1b* 100% bonus depreciation__: permanent; elect out class by class
- @c2 __@c2b* Section 179__: expense chosen equipment up to the cap
- @c3 __@c3b Domestic research__: deduct now, or amortize over 60+ months
- @c4 __@c4b Section 163(j)__: 30% limit again adds back depreciation and amortization
--- @pre
# Prepaid expenses: the __@ti3 12-month rule__
[left 38]
image weigh-dates 4:3 w=470
[right]
big @pr Paid on December 1, 2026
list plain
- @p1 1-year policy ending __@p1b* Nov 30, 2027__: deduct in 2026
- @p2 1-year policy starting __@p2b=yellow Feb 1, 2027__: runs into 2028, capitalize
- @p3 2-year policy starting __@p3b=yellow Dec 1, 2026__: over 12 months, capitalize
--- @rt
# The basic rule when __@ti4 tax rates change__
table Expected rate shift | Income | Deductions
- @u1 __@u1b* Rates rising__ (say 21% to 28%) | __@u1c Accelerate now__ | __@u1d Defer to next year__
- @u2 __@u2b Rates falling__ | Defer to next year | Accelerate now
text @u3 Installment sales: __@u3b* elect out__ to pull gain into a low-rate year
```

Your accounting method sets [ti1] how much timing room you have. [m1] [m1b] Under the cash method, [m2] open to smaller C corporations meeting the gross receipts test, [m3] you shift timing by [m3b] billing or paying across year-end. [m4] [m4b] Under the accrual method, [m5] income fixes when goods are [m5b] shipped or services earned, [m6] so moving an invoice date alone [m6b] fails. [cr] Accrual C corporations still control [ti2] depreciation, research, and interest: [c1] elect out of permanent [c1b] 100% bonus depreciation class by class to defer deductions; [c2] pick assets under [c2b] Section 179; [c3] deduct or amortize [c3b] domestic research over 60+ months; [c4] and under [c4b] Section 163(j), the 30% interest limit again adds back depreciation and amortization. [pre] For prepaid bills, use [ti3] the 12-month rule. [pr] Pay on December 1, 2026: [p1] a one-year policy ending [p1b] November 30, 2027 is deductible now; [p2] one starting [p2b] February 1, 2027 runs into 2028, [p3] and a two-year policy starting [p3b] December 1 tops 12 months, so both are capitalized. [rt] Follow one rule when [ti4] tax rates change: [u1] [u1b] rates rising, [u1c] accelerate income and [u1d] defer deductions; [u2] [u2b] rates falling, flip both. [u3] On installment sales, [u3b] elect out when rates rise or carryforwards expire.

## Capital loss carrybacks and rate shifts (caploss)

```screen
# Corporate capital losses: __@ti1 3 years back, 5 forward__
[left 38]
image hourglass 1:1 w=440
[right]
big @cl Capital losses offset capital gains only
list plain
- @c1 __@c1b=yellow* Never__ offset a corporation's ordinary income
- @c2 Carried __@c2b* back 3 years__ first for a refund
- @c3 Remainder carries __@c3b forward 5 years__ as short-term capital loss
--- @shift
strip done 4 @sh3 Wait for 28%
# Timing a $100,000 capital loss when __@ti2 rates rise__
timeline 0..10 pad=0 w=360
- @sh1 year gray 0..4.8 Prior 3 yrs (21%)
- @sh2 year green 4.8..10 Next yr (28%)
- @sh1 2.4 __@sh1b Take loss now__ ;; Carryback at 21% = $21,000
- @sh2 7.4 __@sh2b* Wait for next year__ ;; Offsets 28% gain = $28,000
eq @sh3 Waiting for the higher-rate gain saves | @sh4 ((@sv4 **$7,000 more**))
small @sh5 The 28% rate is an exam illustration, not current law
--- @harv
# Expiring carryforward? __@ti3 Harvest a gain__ right away
[left 38]
image safe 1:1 w=440
[right]
list plain
- @h1 Sell appreciated stock and __@h1b* buy it right back__
- @h2 __@h2b Section 1091__ wash sales block only losses, __@h2c=yellow never gains__
- @h3 Net __@h3b Section 1231__ gains work too, after the 5-year lookback
```

Finish with corporate capital losses, because their special rules create two sharp timing moves. [cl] Unlike individuals, a C corporation uses capital losses only against capital gains, [c1] [c1b] never against ordinary income. [c2] A net loss goes [ti1] [c2b] back three years first for a tax refund, [c3] then carries [c3b] forward five years as a short-term capital loss before expiring. [shift] Watch how that meets a [ti2] rate increase from 21% to 28% on a $100,000 loss. [sh1] [sh1b] Take it now, and it carries back at 21% for a $21,000 refund. [sh2] [sh2b] Wait for a 28% capital gain next year, and it saves $28,000, [sh3] [sh4] [sv4] $7,000 more. [sh5] Again, 28% is just a rate-change exam illustration. [harv] Conversely, if an old five-year carryforward is about to expire, [ti3] harvest a gain before year-end: [h1] sell appreciated stock and [h1b] buy it right back the next day, stepping up basis tax-free, [h2] because [h2b] Section 1091 wash sales block only losses, [h2c] never gains. [h3] Net [h3b] Section 1231 gains on business property work too, once you clear the five-year lookback.

## Property and timing on one screen (recap)

```screen
# C corporation property and timing, in six moves
recap
- @r1 :arrow-down-circle: Loss property in | @r1b Basis __@z1* steps down__; sell to a stranger first
- @r2 :key-round: Lease, do not contribute | @r2b Deductible rent; __@z2* one tax on exit__
- @r3 :arrow-up-circle: Property out | @r3b Appreciated = double tax; __@z3* sell loss assets__ first
- @r4 :calendar: Bonuses vs. charity | @r4b Bonuses __@z4* March 15__ (not >50%); charity __@z4b* April 15__
- @r5 :heart-handshake: 1% charitable floor | @r5b __@z5* Bunch gifts__ into one year to save tax
- @r6 :clock: Methods and capital losses | @r6b Rates up: income now; __@z6* 3 back, 5 forward__
```

Here are all six moves on one screen. [r1] Don't contribute depreciated property to a C corporation: [r1b] anti-loss-duplication [z1] steps the corporation's basis down to fair market value, so sell to an unrelated buyer first instead of a >50%-owned corporation under Section 267. [r2] Lease appreciating buildings to the company instead of contributing them [r2b] for deductible rent and [z2] one level of tax on exit. [r3] Going out, appreciated property bears double tax, [r3b] and you should always [z3] sell depreciated assets at the corporate level before distributing cash. [r4] Know the accrual deadlines: [r4b] [z4] March 15 for bonuses to non-majority employees, and [z4b] April 15 for board-authorized charity. [r5] Under the 1% corporate charitable floor, [r5b] [z5] bunch charitable gifts into one year. [r6] And when rates rise, pull income forward and push deductions back, [r6b] tracking corporate capital losses [z6] three years back and five forward.

## Where to go next (outro)

That's C corporation property planning and year-end timing. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on C corporation planning. [next] In the next video, we look at leaving S corporation status, splitting the year, and pulling cash out tax-free during the transition window. [date] See you there.
