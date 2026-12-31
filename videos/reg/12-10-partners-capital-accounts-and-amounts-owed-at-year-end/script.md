---
number: 12.10
title: Partners' capital accounts, // and amounts owed at year-end
subtitle: Tax capital versus outside basis, and the accruals that wait
bear: idea
voice: Rob
spoken: shine
links: Reviewing Forms 1120-S and 1065: the chapter and its practice questions
---

## Two year-end checks on Form 1065 (hook)

```screen
# Two year-end checks on __@ti1 Form 1065__
buckets h=200
- @h1 ![ledger] __@h1+0.2 Partners' capital accounts__
  - @h1a Reported on __@h1b* K-1, item L__ on the tax basis
  - @h1c Can go __@h1d=yellow below zero__, unlike outside basis
- @h2 ![calendar] __@h2+0.2 Amounts owed to owners__
  - @h2a Year-end accruals to __@h2b cash-method partners__
  - @h2c Often __@h2d=yellow* wait until paid__ to be deducted
--- @kp
# Meet Kodiak Partners, __@ti2 a bakery__
[left 44]
image partners 4:3 w=600 | @be Ben | @ma Maya
[right]
big @k1 Calendar-year, accrual-method // general partnership
list plain
- @k2 Ben owns __@k2b 50%__, Maya owns __@k2c 40%__
- @k3 Leo is a __@k3b* 10% partner__
--- @ov
# What makes both checks __@ti3 easy to miss__
cards h=200
- @o1 ![two-books] Tax capital ;; Uses __@o1b* adjusted basis__, // never fair value
- @o2 ![bank] Partnership debt ;; In __@o2b* outside basis__, // never in item L
- @o3 ![check] Related owners ;; __@o3b* Every partner__ counts, // even at 10%
```

When you review a partnership's [ti1] Form 1065 at year-end, two items catch preparers off guard every season. [h1] First, partners' capital accounts. [h1a] Each Schedule K-1 reports them in [h1b] item L on the tax basis, [h1c] and unlike outside basis, they can drop [h1d] below zero with nothing wrong on the return. [h2] Second, amounts owed to owners at year-end. [h2a] When an accrual partnership accrues rent or interest to [h2b] cash-method partners, [h2c] those deductions often [h2d] have to wait until paid. [kp] We'll work both checks on Kodiak Partners, [ti2] an accrual-method bakery. [k1] It files on the calendar year. [be] Ben and [ma] Maya run the shop: [k2] Ben owns [k2b] 50%, Maya owns [k2c] 40%, [k3] and Leo owns just [k3b] 10%. [ov] Three rules make these checks [ti3] easy to miss. [o1] Tax capital uses [o1b] adjusted basis, never fair market value. [o2] Partnership debt sits in [o2b] outside basis, never in item L. [o3] And for year-end accruals, [o3b] every partner is related, even at 10%. [title] In this video, we'll build [capital] Ben's tax capital account, compare [basis] his outside basis, explain [negative] Maya's negative balance and Schedule {M-2|M two}, learn [matching] the related-party matching rule, test [accruals] five year-end accruals, and compare [entities] partnerships, S corporations, and C corporations.

## Building Ben's tax capital account (capital)

```screen
# Item L uses __@ti1* tax basis__, never fair value
[left 38]
image factory-machine 1:1 w=460
[right]
big @c1 Ben contributes a mixer in 2026
list plain
- @c2 Fair market value: __@c2b=yellow $32,000__ (ignored)
- @c3 Adjusted basis: __@c3b* $20,000__ (used)
- @c4 No loan assumed with the mixer
--- @ln
# What if the partnership __@ti5 assumed a loan__?
[left 38]
image loan 1:1 w=460
[right]
list plain
- @l1 Contributed property enters item L // at __@l1b* adjusted basis minus debt assumed__
- @l2 Ben had no debt on the mixer, // so item L adds the full __@l2b $20,000__
--- @it
# Every income and deduction item __@ti2 moves item L__
table Ben's 2026 K-1 items (50% share) | Effect on item L
- @i1 Ordinary business income | ((@i1b +$30,000))
- @i2 Tax-exempt interest | ((@i2b +2,000))
- @i3 Section 179 deduction | ((@i3b=black (5,000)))
- @i4 Nondeductible expenses | ((@i4b=black (2,000)))
- (total) @i5 Net income items | ((@i5b +$25,000))
--- @ds
# Distributions also use __@ti3* adjusted basis__
[left 38]
image farmland 1:1 w=460
[right]
table Distributed to Ben in 2026 | Reduces item L
- @d1 Cash | ($25,000)
- @d2 Land (fair value $28k; __@d2b* basis $15k__) | ((@d2c=black (15,000)))
- (total) @d3 Total distributions | ((@d3b ($40,000)))
--- @br
# Ben's 2026 __@ti4 tax capital rollforward__
bridge h=400 $
- @b1 (start) Beginning | ((@b1b=black 50000))
- @b2 Mixer (basis) | ((@b2b +20000))
- @b3 Net K-1 items | ((@b3b +25000))
- @b4 Distributions | ((@b4b=black -40000))
- @b5 (total) Ending item L | ((@b5b 55000))
```

Start with Ben's capital account in item L of his 2026 K-1. Because the IRS requires item L on the [ti1] tax basis, fair market values stay out of the calculation. [c1] Ben contributes a commercial mixer with [c4] no debt attached. [c2] It's worth [c2b] $32,000, [c3] yet his adjusted basis is [c3b] $20,000, so tax capital adds only $20,000. [ln] What if the partnership had [ti5] assumed a loan on contributed property? [l1] Tax capital adds [l1b] adjusted basis minus any liability the partnership assumes. [l2] Since Ben's mixer is debt-free, all [l2b] $20,000 goes in. [it] Next, [ti2] every K-1 income and deduction item moves item L. [i1] Ordinary business income adds [i1b] $30,000. [i2] Tax-exempt interest adds [i2b] $2,000, because tax-exempt income still increases partner capital. [i3] Section 179 subtracts [i3b] $5,000, [i4] and nondeductible expenses subtract [i4b] $2,000, [i5] netting to [i5b] plus $25,000. [ds] Distributions follow the same [ti3] adjusted basis rule. [d1] Ben takes $25,000 in cash [d2] plus a parcel of land worth $28,000 with a partnership [d2b] basis of $15,000. Item L subtracts [d2c] $15,000, [d3] totaling [d3b] $40,000. [br] Put Ben's [ti4] whole rollforward together. [b1] Start at [b1b] $50,000, [b2] add [b2b] $20,000 for the mixer, [b3] add [b3b] $25,000 net items, [b4] and subtract [b4b] $40,000 of distributions. [b5] Ben's ending item L is [b5b] $55,000.

## Tax capital versus outside basis (basis)

```screen
# Partnership debt is the __@ti1 missing piece__
[left 38]
image bank 1:1 w=460
[right]
big @d1 Kodiak Partners' bank loan // doubled to __@d1b $200,000__
list plain
- @d2 Ben's 50% share rose from // $50,000 to __@d2b* $100,000__
- @d3 Debt adds to __@d3b* outside basis__
- @d4 Debt is __@d4b=yellow* never__ in item L
--- @cm
# Ben's two balances at __@ti2 year-end__
columns h=340 $
- @c1 gray Tax capital (item L) | ((@c1b=black 55000))
- @c2 green Outside basis | ((@c2b 155000))
eq @c3 $55,000 | @c4 + $100,000 debt | @c5 **= $155,000**
--- @sm
# What moves both, and what moves __@ti3 only basis__
table Item | Tax capital | Outside basis
- @s1 Contributions, income, tax-exempt | Yes | Yes
- @s2 Losses, Section 179, nondeductibles, distributions | Yes | Yes
- @s3 Share of partnership liabilities | __@s3a=yellow* No__ | __@s3b* Yes__
--- @ck
# The quick __@ti4 bridge formula__
[left 38]
image scale 1:1 w=460
[right]
eq @k1 Tax capital | @k2 + Share of debt | @k3 **= Outside basis**
list plain
- @k4 Holds for every __@k4b founding partner__
- @k5 Can differ if a partner __@k5b=yellow bought or inherited__ // their interest at a different price
```

Tax capital is not outside basis. [ti1] Partnership debt is the missing piece between the two numbers. [d1] During 2026, Kodiak doubled its recourse bank loan from $100,000 to [d1b] $200,000. [d2] Ben's 50% share rose from $50,000 to [d2b] $100,000. [d3] That debt boosts his [d3b] outside basis, [d4] yet [d4b] never enters his item L capital account. [cm] Compare Ben's two balances at [ti2] year-end. [c1] Tax capital is [c1b] $55,000. [c2] Outside basis is [c2b] $155,000: [c3] $55,000 [c4] plus his $100,000 share of debt [c5] equals $155,000. [sm] Keep the map simple. [s1] Contributions, all income including tax-exempt interest, [s2] plus losses, Section 179, nondeductibles, and distributions, move both balances together. [s3] Only partnership liabilities sit [ti3] in outside basis alone: [s3a] no in tax capital, [s3b] yes in outside basis. [ck] Remember [ti4] this quick bridge formula: [k1] tax capital [k2] plus debt share [k3] equals outside basis. [k4] It holds cleanly for any [k4b] founding partner, [k5] though a partner who [k5b] bought or inherited an interest at a different price can have an extra gap.

## A negative capital account and Schedule M-2 (negative)

```screen
# Maya's item L drops __@ti1=yellow below zero__
doc Maya's Schedule K-1, item L ;; 40% partner, 2026
- @m1 Beginning tax capital | $10,000
- @m2 Net K-1 items (40% share) | 20,000
- @m3 Cash distribution (debt-financed) | (60,000)
- (total) @m4 Ending tax capital | ((@m4b=black ($30,000)))
text @m5 Software flags a warning. __@m5b Is anything wrong?__
--- @gp
# Why Maya's $30,000 guaranteed pay __@ti5 stays out__
[left 38]
image coins 1:1 w=460
[right]
list plain
- @g1 Guaranteed payments are __@g1b* compensation__, // never credited to item L
- @g2 Already deducted on page 1 // before __@g2b ordinary income__ splits
- @g3 Paid in cash, so __@g3b=yellow not__ a distribution
--- @ng
# Her outside basis is __@ti2 well above zero__
svg h=360
<text class="ax" x="360" y="34" text-anchor="middle" data-at="n0">$0</text>
<path d="M360 48V285" stroke="var(--text)" stroke-width="3" data-at="n0" />
<g data-at="n1"><bar x="120" y="75" width="240" class="gray" /></g>
<g data-at="n1"><text x="396" y="120" hl="n1b=yellow">-$30,000: item L capital account</text></g>
<g data-at="n2"><bar x="120" y="185" width="640" class="green" /></g>
<g data-at="n2"><text x="440" y="330" text-anchor="middle" hl="n2b">+$80,000: 40% of bank loan</text></g>
<g data-at="n3"><text x="796" y="232" ring="n3b">Outside basis: $50,000</text></g>
--- @rv
# What the reviewer __@ti3 does with the warning__
[left 38]
image preparer 1:1 w=460
[right]
list plain
- @r1 __@r1b=yellow Do not__ set item L to zero
- @r2 __@r2b=yellow Do not__ add the loan into item L
- @r3 __@r3b* Leave -$30,000__ and write a // workpaper note citing the bank loan
--- @sm2
# All partners' item L totals tie to __@ti4 Schedule M-2__
table Kodiak Partners, 2026 | Capital
- @e1 Beginning capital (all three partners) | $80,000
- @e2 Plus: Ben's mixer contribution (basis) | 20,000
- @e3 Plus: net income (__@e3b=yellow* without__ guaranteed pay) | 50,000
- @e4 Less: all distributions ($40k + $60k + $10k) | (110,000)
- (total) @e5 Ending Schedule M-2 | ((@e5b $40,000))
--- @ti
# Check the tie-out across __@ti6 all three partners__
cards h=190
- @p1 ![ledger] Ben (50%) ;; Ending item L: // __@p1b $55,000__
- @p2 ![ledger] Maya (40%) ;; Ending item L: // __@p2b=yellow ($30,000)__
- @p3 ![ledger] Leo (10%) ;; Ending item L: // __@p3b $15,000__
eq @p4 $55,000 | @p5 - $30,000 + $15,000 | @p6 **= $40,000** Schedule M-2
```

Now watch why that gap matters when reviewing a draft return. [ti1] Maya's item L drops below zero. [m1] She started at $10,000, [m2] added $20,000 of K-1 items, [m3] and took a $60,000 cash distribution funded by the new bank loan, [m4] ending at [m4b] negative $30,000. [m5] Tax software flags a warning. [m5b] Is anything wrong? [gp] Before answering, notice why Maya's $30,000 guaranteed payment [ti5] stays out of item L. [g1] Guaranteed payments are [g1b] compensation, never credited to partner capital. [g2] They were already deducted on page 1 before [g2b] ordinary income split, [g3] and paying them in cash is [g3b] not a capital distribution either. [ng] And no, nothing is wrong with Maya's negative balance, because [ti2] her outside basis is well above zero. [n0] Look at the zero line. [n1] Item L sits at [n1b] negative $30,000. [n2] Add her 40% share of the bank loan, [n2b] plus $80,000, [n3] and outside basis is [n3b] $50,000. Outside basis can never go below zero, but tax capital can. [rv] Know [ti3] what the reviewer does: [r1] [r1b] never force item L to zero, [r2] and [r2b] never add partnership debt into item L. [r3] [r3b] Leave negative $30,000 on the K-1 and add a workpaper note citing the bank loan. [sm2] Now tie out to [ti4] Schedule {M-2|M two}. [e1] Beginning capital is $80,000, [e2] plus Ben's $20,000 mixer, [e3] plus $50,000 net income [e3b] excluding guaranteed pay, [e4] minus $110,000 of distributions, [e5] ending at [e5b] $40,000. [ti] Verify [ti6] all three partners: [p1] Ben [p1b] $55,000, [p2] Maya [p2b] negative $30,000, [p3] Leo [p3b] $15,000. [p4] Together [p5] they sum [p6] right to $40,000.

## The related-party matching rule (matching)

```screen
# An accrual to a __@ti1 cash-method partner__ must wait
[left 38]
image calendar 1:1 w=460
[right]
big @a1 Accrual-method payer // + cash-method related owner
list plain
- @a2 Normally, an accrual business deducts // expenses __@a2b when incurred__
- @a3 Under the __@a3b* matching rule__, // wait until the owner __@a3c* includes it in income__
- @a4 For a cash-method individual, // that is __@a4b* the year paid__
--- @wh
# Who counts as __@ti2 related__?
fork
- @f1 Is the business a __@f1b partnership or S corporation__? | @f1n No > C corp: over-50% owners only
- @f2 Does the payee own __@f2b* any__ interest at all? | @f2n No > Unrelated employee (2.5-month rule)
- @f3 (end) __@f3b=yellow* Related__: // even a 1% or 10% owner
--- @ex
# One big exception: __@ti3* guaranteed payments__
[left 38]
image contract 1:1 w=460
[right]
list plain
- @x1 Guaranteed payments are __@x1b* excepted__ // from the matching rule
- @x2 Partnership deducts in the year __@x2b accrued__ (2026)
- @x3 Partner reports income in that __@x3b* same year__ (2026)
--- @df
# Rent or interest versus __@ti4 guaranteed payments__
buckets h=190
- @u1 ![bank] __@u1+0.2 Rent or interest to partner__
  - @u1a Subject to matching rule
  - @u1b Deducted __@u1c=yellow* when paid__ (2027)
- @u2 ![contract] __@u2+0.2 Guaranteed payment__
  - @u2a Excepted from matching rule
  - @u2b Deducted __@u2c* when accrued__ (2026)
```

Switch to the second year-end check: unpaid amounts owed to owners on December 31. [a1] Normally, [a2] an accrual business deducts expenses [a2b] when incurred, even if paid in January. [a3] Under the [a3b] matching rule, an accrual payer cannot deduct an amount owed to a [ti1] cash-method partner until the partner [a3c] includes it in income, stopping timing games between related parties. [a4] For a cash individual, that is [a4b] the year paid. [wh] So [ti2] who counts as related? [f1] First, is the business a [f1b] partnership or an S corporation? [f1n] For most C corporations, a shareholder is related only above 50%. [f2] For a partnership or S corporation, does the payee own [f2b] any interest at all? [f2n] If zero, they are an unrelated employee under the two-and-a-half-month bonus rule. [f3] If they own anything, they are [f3b] related, even at 1% or 10%. [ex] Partnerships have one major exception: [ti3] guaranteed payments. [x1] They are [x1b] excepted from the matching rule: [x2] deducted in the year [x2b] accrued, [x3] and taxed to the partner in that [x3b] same year. [df] Keep the contrast sharp. [u1] [u1a] Rent or loan interest owed to a partner waits [u1b] [u1c] until paid in 2027. [u2] [u2a] A [ti4] guaranteed payment stays [u2b] [u2c] in 2026, even if cash moves in January.

## Five year-end accruals tested (accruals)

```screen
# Five accruals on __@ti1 December 31, 2026__
timeline pad=0 0..12 h=380
- @t0 year gray 0..2.2 2026
- @t0b year gray 2.2..12 2027
- @t1 2.2 w=200 __@t1b Dec 31__ ;; Accrued
- @t2 4.4 w=220 __@t2b Jan 15-20__ ;; Owners paid
- @t3 6.7 w=200 __@t3b Feb 10__ ;; Nora paid
- @t4 9.0 w=220 __@t4b* Mar 15__ ;; 2.5-mo cutoff
- @t5 11.2 w=200 __@t5b Apr 20__ ;; Sam paid
text @t6 Every payee uses the __@t6b cash method__
--- @ow
# Two partner accruals that __@ti2=yellow must wait__
table Accrued Dec. 31, 2026, paid Jan. 2027 | 2026 deduction
- @o1 Rent to Leo (10% partner): $12,000 | ((@o1b=black $0))
- @o2 Interest to Ben (50% partner): $5,000 | ((@o2b=black $0))
text @o4 Leo owns only 10%, yet his rent still __@o4b=yellow* waits until 2027__
--- @my
# Maya's guaranteed payment stays __@ti5 in 2026__
[left 38]
image check 1:1 w=460
[right]
doc Guaranteed payment to Maya ;; 40% partner, paid Jan. 20, 2027
- @y1 Accrued on Dec. 31, 2026 | $30,000
- @y2 Kodiak Partners 2026 deduction | ((@y2b $30,000))
- @y3 Maya's 2026 K-1 income | ((@y3b $30,000))
--- @rl
# Unrelated employee bonuses: __@ti6 the 2.5-month rule__
[left 38]
image hourglass 1:1 w=460
[right]
list plain
- @r1 Paid within __@r1b* 2.5 months__ (by March 15): // deductible in the accrual year (2026)
- @r2 Paid after March 15: // treated as __@r2b=yellow deferred compensation__ (2027)
--- @em
# Nora versus Sam: __@ti3 March 15__ splits them
table Unrelated employees (0% owners) | Paid in 2027 | 2026 deduction
- @e1 Nora (baker): $8,000 bonus | __@e1b Feb. 10__ | ((@e1c $8,000))
- @e2 Sam (manager): $6,000 bonus | __@e2b Apr. 20__ | ((@e2c=black $0))
--- @tot
# Only two of the five are __@ti4 deductible in 2026__
stack @s0 max=61000 Total year-end accruals: $61,000
- @s1 green 38000 __@s1b* $38,000__ ;; 2026: Maya ($30k) + Nora ($8k)
- @s2 (hatch) 23000 __@s2b=yellow $23,000__ ;; 2027: Leo ($12k), Ben ($5k), Sam ($6k)
```

Test Kodiak Partners' five accruals on [ti1] December 31, 2026. [t6] Every payee uses the [t6b] cash method. [t0] [t1] All five are accrued [t1b] December 31. [t0b] [t2] The three partners are paid [t2b] January 15 to 20. [t3] Nora, an unrelated baker, is paid [t3b] February 10, [t4] before the [t4b] March 15 cutoff. [t5] Sam, an unrelated manager, is paid [t5b] April 20. [ow] Check the two partner accruals that [ti2] must wait. [o1] Leo's $12,000 rent gets [o1b] zero in 2026: [o4] even at 10%, every partner is related, so it [o4b] waits until 2027. [o2] Ben's $5,000 interest also gets [o2b] zero until 2027. [my] Maya's guaranteed payment is different: it stays [ti5] in 2026. [y1] Accrued December 31 for $30,000, [y2] Kodiak deducts [y2b] $30,000 in 2026 [y3] and Maya reports [y3b] $30,000 on her 2026 K-1. [rl] Now check unrelated employees under [ti6] the two-and-a-half-month rule. [r1] Bonuses paid by [r1b] March 15 are deducted in 2026; [r2] paid later, they become [r2b] deferred compensation deducted when paid. [em] Watch [ti3] March 15 split Nora and Sam. [e1] Nora was paid [e1b] February 10, so Kodiak deducts [e1c] $8,000 in 2026. [e2] Sam was paid [e2b] April 20, getting [e2c] zero until 2027. [tot] Out of [s0] $61,000 accrued, [ti4] only two pass: [s1] [s1b] $38,000 in 2026, [s2] and [s2b] $23,000 deferred to 2027.

## Comparing entities and fixing the draft (entities)

```screen
# C corp versus S corp for a __@ti3 10% owner__
buckets h=190
- @b1 ![safe] __@b1+0.2 C corporation (10% owner)__
  - @b1a Related only if owning __@b1b* over 50%__
  - @b1c Paid Jan. 20: deducted in __@b1d* 2026__
- @b2 ![tax-return] __@b2+0.2 S corporation (10% owner)__
  - @b2a __@b2b=yellow* Every__ shareholder is related
  - @b2c Paid Jan. 20: waits until __@b2d=yellow* 2027__
--- @en
# Same 10% owner, __@ti1 paid January 20, 2027__
table Accrued Dec. 31, 2026 to a 10% owner | Deducted in
- @c1 C corporation (bonus or rent) | ((@c1b 2026))
- @c2 S corporation (bonus or rent) | ((@c2b=black 2027))
- @c3 Partnership: rent or interest | ((@c3b=black 2027))
- @c4 Partnership: __@c4b* guaranteed payment__ | ((@c4c 2026))
--- @fx
# Removing __@ti2 $17,000 of owner accruals__ from the draft
[left 38]
image tax-return 1:1 w=460
[right]
doc Corrected draft Form 1065 ;; Removing Leo's $12k + Ben's $5k
- @f1 Ordinary business income (page 1) | ((@f1b +$17,000))
- @f2 Analysis of Net Income (Loss) | ((@f2b +$17,000))
- @f3 Schedule M-1 (temporary add-back) | ((@f3b +$17,000))
--- @rv2
# How that $17,000 __@ti4 reverses in 2027__
buckets h=190
- @v1 ![calendar] __@v1+0.2 2026 return__
  - @v1a Books deducted $17,000
  - @v1b Schedule M-1 __@v1c=yellow* adds back +$17,000__
- @v2 ![check] __@v2+0.2 2027 return (when paid)__
  - @v2a Tax deducts $17,000 in January
  - @v2b Schedule M-1 __@v2c* subtracts -$17,000__
```

On the exam, compare how entities treat [ti3] the exact same 10% owner paid January 20. [b1] In a C corporation, a shareholder is related only [b1a] [b1b] above 50%, so an accrual paid by March 15 is deducted [b1c] in [b1d] 2026. [b2] In an S corporation, [b2a] [b2b] every shareholder is related, so that same accrual [b2c] waits until [b2d] 2027. [en] Line up all three entities for that [ti1] 10% owner: [c1] C corp [c1b] 2026, [c2] S corp [c2b] 2027, [c3] partnership rent or interest [c3b] 2027, [c4] and only a partnership's [c4b] guaranteed payment stays in [c4c] 2026. [fx] Now fix Kodiak's draft Form 1065 by removing [ti2] Leo's $12,000 rent and Ben's $5,000 interest. [f1] Ordinary business income rises [f1b] $17,000. [f2] The Analysis of Net Income rises [f2b] $17,000. [f3] And Schedule M-1 shows a [f3b] $17,000 temporary add-back. [rv2] Watch it [ti4] reverse cleanly next year. [v1] [v1a] On the 2026 return, M-1 [v1b] [v1c] adds back $17,000. [v2] [v2a] When Kodiak pays Leo and Ben in January 2027, M-1 [v2b] [v2c] subtracts $17,000.

## Capital accounts and accruals on one screen (recap)

```screen
# Two year-end checks, __@ti1 six rules__
recap
- @r1 :scale: Tax capital (item L) | Uses __@r1b* adjusted basis__, never fair value
- @r2 :landmark: Capital vs. basis | Only outside basis adds __@r2b* partnership debt__
- @r3 :minus-circle: Negative item L | Allowed with __@r3b* positive basis__; leave and note
- @r4 :link: Schedule M-2 | Equals item L sum, __@r4b* without__ guaranteed pay
- @r5 :users: Matching rule | __@r5b=yellow* Every partner or S owner__ waits until paid
- @r6 :clock: Two exceptions | __@r6b* Guaranteed pay__ and __@r6c* 2.5-month__ staff bonuses
```

Here are [ti1] six rules for year-end partnership reviews. [r1] Item L tax capital uses [r1b] adjusted basis, never fair value. [r2] Outside basis adds the partner's share of [r2b] partnership debt. [r3] A negative item L is fine with [r3b] positive basis: leave it and write a note. [r4] All item L balances tie to Schedule {M-2|M two}, [r4b] without guaranteed pay. [r5] Under the matching rule, [r5b] every partner or S shareholder is related, so unpaid rent, interest, or bonuses wait until paid. [r6] Only [r6b] guaranteed payments and unrelated bonuses paid within [r6c] two and a half months stay in 2026.

## Where to go next (outro)

Check debt before worrying about negative capital, and check the owner list before deducting year-end accruals. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we follow cash coming out of a partnership, see when a distribution creates gain, and lock in the order of a year's basis changes. [date] See you there.
