---
number: 11.12
title: Form 1120 from // start to finish
subtitle: From gross sales to the final check, every limit in order
bear: rocket
voice: Rob
spoken: shine
strip: Gross income | Deductions | Special limits | Tax & pay
links: C Corporation: the chapter, its practice questions, and a simulation
---

## One return from top to bottom (hook)

```screen
# Form 1120 runs like __@ti1 a waterfall__
[left 38]
image tax-return 1:1 w=460
[right]
big @h1 Every subtotal feeds // __@h1b* the limit right below it__
list plain
- @h2 Put one deduction in the wrong spot, // and __@h2b=yellow every line below shifts__
- @h3 Then 21% tax, credits, and __@h3b what is still owed__
--- @tr
# Four stages from __@ti2 sales to a check__
svg h=380
<icon name="shopping-bag" x="150" y="90" size="64" class="gray" />
<icon name="scissors" x="560" y="90" size="64" class="dark" />
<icon name="layers" x="970" y="90" size="64" class="green" />
<icon name="landmark" x="1380" y="90" size="64" class="green" />
<trail y="200" stops="s1 150, s2 560, s3 970, s4 1380" />
<g data-at="s1"><text class="sm" x="150" y="262" text-anchor="middle" font-weight="500">1. Gross income</text><text class="sm" x="150" y="308" text-anchor="middle">Sales, dividends,</text><text class="sm" x="150" y="350" text-anchor="middle">capital gains</text></g>
<g data-at="s2"><text class="sm" x="560" y="262" text-anchor="middle" font-weight="500">2. Deductions</text><text class="sm" x="560" y="308" text-anchor="middle">Pay, bad debts,</text><text class="sm" x="560" y="350" text-anchor="middle">meals, interest</text></g>
<g data-at="s3"><text class="sm" x="970" y="262" text-anchor="middle" font-weight="500">3. Special limits</text><text class="sm" x="970" y="308" text-anchor="middle">Charity, DRD,</text><text class="sm" x="970" y="350" text-anchor="middle">then NOL</text></g>
<g data-at="s4"><text class="sm" x="1380" y="262" text-anchor="middle" font-weight="500">4. Tax &amp; pay</text><text class="sm" x="1380" y="308" text-anchor="middle">21%, credits,</text><text class="sm" x="1380" y="350" text-anchor="middle">installments</text></g>
--- @ex
# One company, __@ti3 one complete 2026 return__
[left 38]
image gear-shop 1:1 w=480
[right]
big @e1 Polar Co. makes camping gear
list plain
- @e2 Calendar-year C corporation
- @e3 Due date: __@e3b* April 15, 2027__
- @e4 We will compute __@e4b every single line__
```

Form 1120 is a C corporation's tax return, and it runs like [ti1] a waterfall. [h1] Every subtotal feeds [h1b] the limit below it. [h2] Put one deduction in the wrong spot, and [h2b] every line beneath shifts. [h3] Then come 21% tax, credits, and [h3b] what is still owed. [tr] The return moves through [ti2] four stages. [s1] First, gross income: sales, dividends, and capital gains. [s2] Second, ordinary deductions: pay, bad debts, meals, and interest. [s3] Third, three limits in order: charity, the DRD, and an NOL. [s4] Fourth, 21% tax, credits, and payments. [ex] We'll build [ti3] one complete 2026 return for [e1] Polar, a camping gear maker. [e2] It's a calendar-year C corporation, [e3] due [e3b] April 15, [e4] and we'll compute [e4b] every line. [title] In this video, we'll build [gross] gross income, trim [ordinary] ordinary deductions, apply [charity] charitable gifts, [drd] the dividends-received deduction, and [nol] an operating loss, compute [tax] 21% tax and credits, and finish with [payments] estimated payments and Form 7004.

## Gross income and accounting method (gross)

```screen
strip 1
# First check: __@ti1 the gross receipts test__
[left 38]
image receipts 1:1 w=460
[right]
big @g1 Three-year average receipts: // __@g1b $3 million__
list plain
- @g2 Threshold: __@g2b* $32 million__ (2026) // or __@g2c $33 million__ (2027)
- @g3 Under it: cash method allowed, // and __@g3b* exempt__ from the interest limit
- @g4 Polar Co. chooses the __@g4b accrual method__
--- @gi
# Polar Co.'s __@ti2 total income__ for 2026
strip 1
strip done 1 @i4 $1,500,000
doc Form 1120, lines 1 to 11 ;; Polar Co., 2026
- @i1 Gross sales | $2,800,000
- @i2 Less: cost of goods sold | (1,420,000)
- @i3 Gross profit | $1,380,000
- @i5 Dividends (10%-owned domestic corp.) | 120,000
- (total) @i4 Total income | ((@i4b $1,500,000))
--- @cp
# What about Polar Co.'s __@ti3=yellow stock sales__?
strip 1
[left 38]
image share-drop 1:1 w=460
[right]
table Polar Co., 2026 stock sales | Amount
- @c1 Capital gain | $10,000
- @c2 Capital loss | (25,000)
- (total) @c3 Net capital loss | ((@c3b=black ($15,000)))
--- @cl
# A corporate net capital loss deducts __@ti4=yellow* $0__
strip 1
list plain
- @c4 Offsets __@c4b* capital gains only__ (no $3,000 allowance)
- @c5 Carries __@c5b* back 3 years__ first, then __@c5c* forward 5__
- @c6 Always carried as a __@c6b* short-term__ capital loss
```

Before line 1, check [ti1] the gross receipts test. [g1] Polar's three-year average receipts are [g1b] $3 million. [g2] The threshold is [g2b] $32 million for 2026 and [g2c] $33 million for 2027. [g3] Under it, Polar may use the cash method and is [g3b] exempt from the interest limit. [g4] Polar still chooses the [g4b] accrual method. [gi] Now build [ti2] total income. [i1] Sales are $2.8 million [i2] less $1.42 million cost of goods sold, [i3] leaving $1.38 million of gross profit. [i5] Add $120,000 of dividends from a 10%-owned domestic firm. [i4] Total income is [i4b] $1.5 million. [cp] Notice what stays off: [ti3] Polar's stock sales. [c1] A $10,000 gain [c2] and a $25,000 loss [c3] leave a [c3b] $15,000 net capital loss. [cl] A C corporation deducts [ti4] zero of a net capital loss. [c4] It offsets [c4b] capital gains only, with no $3,000 allowance. [c5] It carries [c5b] back three years first, then [c5c] forward five, [c6] always as a [c6b] short-term capital loss.

## Ordinary deductions and three cuts (ordinary)

```screen
strip 2
# Year-end bonuses face __@ti1 two timing rules__
[left 38]
image calendar 1:1 w=460
[right]
list plain
- @b3 Unrelated employee: pay within // __@b3b* 2.5 months__ (by March 15)
- @b4 Over-50% cash-method owner: // deduct __@b4b=yellow* when paid__ (next year)
--- @bn
# Polar Co.'s bonuses paid __@ti4 February 20, 2027__
strip 2
table Accrued Dec. 31, 2026 | 2026 deduction
- @b1 Unrelated VP ($50,000) | ((@b1b $50,000))
- @b2 60% cash-method owner ($30,000) | ((@b2b=black $0))
text @b5 Regular salaries ($450,000) + VP bonus = __@b5b $500,000__
--- @bm
# Bad debts and meals get __@ti2 cut right away__
strip 2
buckets h=190
- @m1 ![aging-piles] __@m1+0.2 Bad debts__
  - @m1a Direct write-offs only: __@m1b $20,000__
  - @m1c Not the $28,000 book allowance
- @m2 ![receipts] __@m2+0.2 Meals in 2026__
  - @m2a Client meals (50%): __@m2b $10,000__
  - @m2c Convenience meals: __@m2d=yellow* $0__
--- @in
# Business interest and __@ti5 the $32M rule__
strip 2
[left 38]
image loan 1:1 w=460
[right]
list plain
- @m3 Polar Co.'s $90,000 interest is // __@m3b* fully deductible__ (exempt under $32M)
- @m4 Above the threshold: capped at interest income // plus __@m4b* 30%__ of adjusted taxable income
- @m5 Adjusted taxable income is computed // __@m5b before depreciation__ and amortization
--- @sb
# Subtotal before __@ti3 the three limits__
strip 2
strip done 2 @u7 $800,000
doc Form 1120, lines 11 to 28 ;; Polar Co., 2026
- @u1 Total income | $1,500,000
- @u2 Compensation ($500k) + rent & depreciation ($180k) | (680,000)
- @u3 Bad debts ($20k), meals ($10k), interest ($90k) | (120,000)
- (total) @u6 Income before charity, DRD, and NOL | ((@u6b $700,000))
```

Stage two is ordinary deductions. First, [ti1] year-end bonuses follow two rules. [b3] An accrued bonus to an unrelated employee is deductible if paid within [b3b] two and a half months, by March 15. [b4] A bonus to a cash-method owner above 50% waits [b4b] until paid. [bn] Polar accrued two bonuses on December 31 and paid both [ti4] February 20. [b1] The unrelated vice president's $50,000 is [b1b] deductible for 2026. [b2] The 60% owner's $30,000 gets [b2b] zero until next year. [b5] With salaries, compensation totals [b5b] $500,000. [bm] Next, bad debts and meals [ti2] get cut right away. [m1] [m1a] Tax allows direct write-offs only: [m1b] $20,000, [m1c] not the $28,000 allowance. [m2] [m2a] Client meals of $20,000 are half deductible, [m2b] $10,000, [m2c] while on-premises convenience meals get [m2d] zero starting in 2026. [in] For [ti5] business interest, [m3] Polar's $90,000 is [m3b] fully deductible under the small-business exemption. [m4] Above the threshold, Section 163(j) caps interest at business interest income plus [m4b] 30% of adjusted taxable income, [m5] computed [m5b] before depreciation and amortization, with excess carrying forward indefinitely. [sb] Roll up stage two to [ti3] our subtotal. [u1] Start from $1.5 million. [u2] Compensation, rent, and depreciation take $680,000, [u3] and bad debts, meals, and interest take $120,000, totaling [u7] $800,000. [u6] That leaves [u6b] $700,000 before charity, the DRD, and the NOL.

## Charitable gifts, first of the three (charity)

```screen
strip 3
# The charitable base takes out __@ti1 the NOL carryforward__
[left 44]
image charitable-floor-lanes 3:2 w=620
[right]
big @c1 Polar Co. gave __@c1b $46,000__ to charities
list plain
- @c2 Also has a __@c2b $100,000__ NOL carryforward
- @c3 Carryforwards __@c3b* reduce__ the base // (carrybacks stay out)
- @c4 Base: $700,000 - $100,000 = __@c4b* $600,000__
--- @fl
# Apply the __@ti2 1% floor__ to Polar Co.'s gift
strip 3
stack @s0 max=46000 Polar Co.'s $46,000 gift (1% floor is $6,000; 10% cap is $60,000)
- @s1 (hatch) 6000 __@s1b=yellow $6,000__ ;; 1% floor // lost
- @s2 green 40000 __@s2b* $40,000__ ;; Deducted in 2026
text @s3 Only the amount above the 1% floor is __@s3b deductible__
--- @cp2
# Under the cap versus __@ti4 over the cap__
strip 3
table Gift compared to the 10% cap | What happens to the 1% floor?
- @k1 Under the 10% cap (like Polar Co.) | __@k1b=yellow* Lost forever__: no carryforward
- @k2 Over the 10% cap | __@k2b* Carries forward 5 years__ with the excess
--- @af
# Take the gift off __@ti3 the $700,000 subtotal__
strip 3
[left 38]
image donation-jar 1:1 w=460
[right]
eq @a1 $700,000 | @a2 - $40,000 | @a3 **= $660,000**
list plain
- @a4 The $100,000 NOL is __@a4b=yellow not deducted yet__
- @a5 We only removed it to __@a5b measure the charitable limit__
```

Stage three runs the three special limits in order, starting with charity. [c1] Polar gave [c1b] $46,000 in cash to public charities [c2] and brings in a [c2b] $100,000 NOL from 2024. [c3] An NOL carryforward [c3b] reduces the charitable base, while carrybacks stay out. [c4] So [ti1] the base is $700,000 minus that carryforward, or [c4b] $600,000. [fl] Apply [ti2] the 1% floor and 10% cap to that base. [s0] One percent is $6,000, and ten percent is $60,000. [s3] Only the portion above the floor is [s3b] deductible, [s2] giving Polar [s2b] $40,000. [s1] That first [s1b] $6,000 below the floor is disallowed. [cp2] Watch what happens under the cap versus [ti4] over the cap. [k1] Because Polar's gift stayed below ten percent, that floor is [k1b] lost forever with no carryforward. [k2] Had the gift exceeded the cap, every disallowed dollar, including the floor, would [k2b] carry forward five years. [af] Now go back to [ti3] the $700,000 subtotal. [a1] Take $700,000, [a2] subtract the charitable deduction, [a3] and you land on $660,000. [a4] The NOL is [a4b] not deducted yet; [a5] we only subtracted it earlier to [a5b] measure the charitable base.

## The dividends-received deduction (drd)

```screen
strip 3
# Ownership sets __@ti1 the DRD percentage__
[left 38]
image shares 1:1 w=460
[right]
table Ownership of domestic payer | DRD rate
- @d1 Less than 20% | ((@d1b 50%))
- @d2 20% to less than 80% | 65%
- @d3 80% or more | 100%
--- @hd
# Check the __@ti4 holding period__ and tentative DRD
strip 3
list plain
- @d4 Stock must be held __@d4b* more than 45 days__ // in the 91-day window around ex-dividend
- @d5 Polar Co. owns 10% (held for years)
eq @d6 50% × $120,000 | @d7 **= $60,000** tentative DRD
--- @lm
# Test the DRD limit __@ti2 after charity__
strip 3
stairs
- @q0 Held more than // __@q0b 45 days__? | @q0n No > No DRD
- @q1 Under 50% of // __@q1b $660,000__ ($330k)? | @q1n No > Check NOL rule
- @q2 (end) Full __@q2b* $60,000__ // DRD allowed
eq @q3 $660,000 | @q4 - $60,000 | @q5 **= $600,000**
--- @wi
# If income were $100,000, __@ti3=yellow the limit binds__
strip 3
doc Polar Co. (same $120,000 dividends) ;; Income after charity: $100,000
- @w1 Tentative DRD (50% of dividends) | $60,000
- @w2 Would full DRD create an NOL? | __@w2a=yellow No__ ($40,000 left)
- (total) @w3 DRD capped at 50% of $100,000 | ((@w3a=black $50,000))
--- @w2b
# At $50,000, __@ti5 the NOL exception__ waives the limit
strip 3
doc Polar Co. (same $120,000 dividends) ;; Income after charity: $50,000
- @v1 Tentative DRD (50% of dividends) | $60,000
- @v2 Would full DRD create an NOL? | __@v2a* Yes__ (-$10,000 NOL)
- (total) @v3 Full DRD allowed (limit disappears) | ((@v3a $60,000))
```

Second in stage three is the DRD. [ti1] Ownership of the domestic payer sets the rate: [d1] [d1b] 50% below 20%, [d2] 65% up to 80%, [d3] and 100% at 80% or more. [hd] Next check the [ti4] holding period. [d4] Stock must be held [d4b] more than 45 days in the 91-day window around the ex-dividend date. [d5] Polar has held its 10% stake for years, [d6] so half of its dividends [d7] gives a $60,000 tentative DRD. [lm] Now test the taxable income limit [ti2] after charity. [q0] First, did Polar pass [q0b] 45 days? Yes. [q0n] [q1] Second, is $60,000 below half of [q1b] $660,000, which is $330,000? Yes. [q1n] [q2] So Polar takes the full [q2b] $60,000 deduction. [q3] Subtract [q4] that DRD from $660,000 [q5] to reach $600,000. [wi] Now see why exam questions love lower income. Suppose income after charity were just $100,000. [w1] Tentative DRD is still $60,000. [w2] Taking all of it would leave $40,000 positive, so [w2a] no NOL appears. [ti3] The limit binds, [w3] capping the DRD at half of income, [w3a] $50,000. [w2b] Drop income to $50,000 instead, and [ti5] the NOL exception kicks in. [v1] Same $60,000 tentative DRD. [v2] Taking it creates a $10,000 NOL, so [v2a] yes, the limit disappears [v3] and Polar deducts [v3a] all $60,000.

## The NOL carryforward, last (nol)

```screen
strip 3
# Post-2017 NOLs stop at __@ti1* 80% of income__
[left 38]
image hourglass 1:1 w=460
[right]
list plain
- @n4 No carryback; carries forward __@n4b* indefinitely__
- @n5 Capped at __@n5b* 80%__ of remaining taxable income
- @n6 If the 80% cap binds, charity and NOL // __@n6b interact__ (handled by tax software)
--- @nc
# Polar Co.'s __@ti4 2024 NOL deduction__
strip 3
strip done 3 @n3 $200,000 off
table Polar Co., remaining income $600,000 | Amount
- @n1 80% limit (80% × $600,000) | ((@n1b=black $480,000))
- @n2 Available 2024 NOL carryforward | ((@n2b=black 100,000))
- (total) @n3 NOL deducted in 2026 | ((@n3b $100,000))
--- @wf
# The full waterfall to __@ti2 taxable income__
strip 3
bridge h=400 $
- @f1 (start) Before limits | ((@f1b=black 700000))
- @f2 Charity | ((@f2b=black -40000))
- @f3 DRD | ((@f3b=black -60000))
- @f4 NOL | ((@f4b=black -100000))
- @f5 (total) Taxable income | ((@f5b 500000))
--- @dv
# Dividends paid are __@ti3=yellow* never deducted__
strip 3
[left 38]
image check 1:1 w=460
[right]
list plain
- @f6 Polar Co. paid __@f6b $50,000__ of dividends // to its own shareholders
- @f7 Distributions reduce __@f7b Schedule M-2__ retained earnings
- @f8 They never touch __@f8b=yellow Form 1120__ taxable income
```

Last in stage three is the 2024 NOL carryforward. [n4] Post-2017 NOLs have no carryback and carry forward [n4b] indefinitely, [n5] but [ti1] stop at [n5b] 80% of remaining income. [n6] When that 80% cap binds, charity and the NOL [n6b] interact and depend on each other, which tax software solves. [nc] Check [ti4] Polar's numbers. [n1] Eighty percent of $600,000 is [n1b] $480,000. [n2] Polar carries in [n2b] $100,000, [n3] so it deducts [n3b] the full $100,000. [wf] Look at [ti2] the full waterfall. [f1] Start at [f1b] $700,000. [f2] Charity takes [f2b] $40,000, [f3] the DRD takes [f3b] $60,000, [f4] and the NOL takes [f4b] $100,000, [f5] landing on [f5b] $500,000 of taxable income. [dv] Watch one classic distractor: [ti3] dividends paid are never deducted. [f6] Suppose Polar paid [f6b] $50,000 to its own shareholders. [f7] Distributions lower [f7b] Schedule {M-2|M two} retained earnings, [f8] and never touch [f8b] Form 1120 taxable income.

## The 21% tax and tax credits (tax)

```screen
strip 4
# Flat __@ti1 21% tax__ on taxable income
[left 38]
image coins 1:1 w=460
[right]
eq @t1 $500,000 | @t2 × 21% | @t3 **= $105,000**
list plain
- @t4 One __@t4b* flat rate__, no brackets
- @t5 Corporate AMT (15%) hits only // __@t5b $1 billion+__ book income
--- @cr
# Test the __@ti2 general business credit__ limit
strip 4
[left 38]
image robot-test 1:1 w=460
[right]
table Polar Co., 2026 | Amount
- @r1 Regular tax (21%) | ((@r1b=black $105,000))
- @r2 Less: __@r2a 25% over $25,000__ | ((@r2b=black (20,000)))
- @r3 Annual credit limit | ((@r3b=black $85,000))
- @r4 Research credit available | ((@r4b $25,000))
--- @nt
# Credits cut tax __@ti3 dollar for dollar__
strip 4
[left 38]
image shield 1:1 w=460
[right]
eq @x1 $105,000 | @x2 - $25,000 | @x3 **= $80,000**
big @x4 Polar Co.'s total 2026 tax // is __@x4b* $80,000__
--- @cf
# Unused credits carry to __@ti4 other years__
strip 4
table Excess credit | Carryback | Carryforward
- @r5 General business credit | 1 year | __@r5b* 20 years__
- @r6 Foreign tax credit | 1 year | __@r6b* 10 years__
```

Stage four is tax and credits. [t1] Take taxable income [t2] times [ti1] the flat 21% rate [t3] for $105,000 of regular tax. [t4] Corporations pay one flat rate with [t4b] no brackets. [t5] Corporate alternative minimum tax hits only giants averaging over [t5b] $1 billion of financial statement income. [cr] Polar also earned a $25,000 research credit under [ti2] the general business credit. [r1] Start with [r1b] regular tax, [r2] then subtract [r2a] 25% of the part over $25,000: a quarter of $80,000 is [r2b] $20,000. [r3] That sets the annual ceiling at [r3b] $85,000, [r4] so Polar's [r4b] research credit fits easily. [nt] Unlike deductions, credits cut tax [ti3] dollar for dollar: [x1] regular tax [x2] minus the credit [x3] equals $80,000. [x4] That is Polar's [x4b] total 2026 tax. [cf] If a credit exceeds its ceiling, it carries to [ti4] other years. [r5] Unused general business credits carry back one year and forward [r5b] twenty years. [r6] Unused foreign tax credits carry back one year and forward [r6b] ten years.

## Estimated payments and Form 7004 (payments)

```screen
strip 4
# The estimated tax __@ti5 safe harbor__
[left 38]
image safe 1:1 w=460
[right]
big @s0 Required if expected tax // is __@s0b* $500 or more__
list plain
- @s1 Pay the lesser of 100% of __@s1b 2026 tax__ ($80k) // or 100% of __@s1c* 2025 tax__ ($64k)
- @s2 Prior-year safe harbor needs a full // __@s2b 12-month year__ with positive tax
--- @tm
# Four installments during __@ti1 the tax year__
strip 4
timeline pad=0 0..12 h=360
- @p0 year gray 0..12 2026
- @p1 3.5 w=220 __@p1b Apr 15__ ;; $16,000
- @p2 5.5 w=220 __@p2b Jun 15__ ;; $16,000
- @p3 8.5 w=220 __@p3b Sep 15__ ;; $16,000
- @p4 11.5 w=220 __@p4b Dec 15__ ;; $16,000
text @p5 Four equal quarters of $64,000: __@p5b* $16,000 each__
--- @lg
# What if Polar Co. were a __@ti2=yellow large corporation__?
strip 4
cap $1M+ taxable income in any of the 3 prior years
columns h=320 $
- @l1 gray April | ((@l1b=black 16000))
- @l2 green June | ((@l2b 24000))
- @l3 gray September | 20000
- @l4 gray December | 20000
text @l5 Prior-year safe harbor works __@l5b=yellow* only in April__; // June catches up the $4,000 saved
--- @du
# Final check, and __@ti3 Form 7004__
strip 4
strip done 4 @d3 $16,000 due
[left 38]
image postbox 1:1 w=460
[right]
doc Form 1120, Tax and Payments ;; Polar Co., 2026
- @d1 Total tax | $80,000
- @d2 Less: estimated payments | (64,000)
- (total) @d3 Balance due April 15, 2027 | ((@d3b $16,000))
--- @ex2
# Form 7004 extends filing, __@ti4=yellow* never payment__
strip 4
[left 38]
image envelope 1:1 w=460
[right]
list plain
- @d4 Automatic __@d4b* 6-month__ filing extension // (to October 15, 2027)
- @d5 The $16,000 balance is still due // __@d5b=yellow* April 15, 2027__
```

Corporations pay as they earn under [ti5] the safe harbor rules. [s0] Estimated tax is required when expected tax is [s0b] $500 or more. [s1] Safe harbor is the lesser of [s1b] current-year tax, $80,000, or [s1c] prior-year tax, $64,000, [s2] given a full [s2b] 12-month prior year with positive tax. [tm] Payments arrive in [ti1] four installments during [p0] the tax year: [p5] four equal quarters of [p5b] $16,000 on [p1] [p1b] April 15, [p2] [p2b] June 15, [p3] [p3b] September 15, [p4] and [p4b] December 15. [lg] What if Polar were a [ti2] large corporation, hitting $1 million of taxable income in any prior three years? [l5] Then last year's tax works [l5b] only in April. [l1] April pays [l1b] $16,000, saving $4,000. [l2] June catches up that gap, paying [l2b] $24,000, [l3] followed by $20,000 in September [l4] and December. [du] Back to Polar's return and [ti3] Form 7004. [d1] Total tax is $80,000, [d2] less the $64,000 already paid, [d3] leaving [d3b] $16,000 due in April. [ex2] Remember: Form 7004 extends filing, [ti4] never payment. [d4] It gives an automatic [d4b] six-month extension to file until October 15, [d5] yet that balance is still due [d5b] April 15.

## Form 1120 on one screen (recap)

```screen
# Every line, __@ti1 in strict order__
recap
- @r1 :shopping-bag: Gross income | Gross profit plus dividends; __@r1b=yellow* no net capital loss__
- @r2 :scissors: Ordinary cuts | Direct bad debts, 50% client meals, __@r2b* bonus rules__
- @r3 :layers: Special limits | __@r3b* Charity__ (1% floor, 10% cap), __@r3c* DRD__, then __@r3d* 80% NOL__
- @r4 :percent: Tax and credits | Flat __@r4b* 21%__, then credits dollar for dollar
- @r5 :calendar-check: Pay and extend | Four installments; Form 7004 extends filing, __@r5b* not payment__
```

Here is Form 1120 [ti1] in strict order. [r1] Build gross profit plus dividends, keeping [r1b] net capital losses out. [r2] Apply direct bad debts, half of client meals, zero convenience meals, and [r2b] bonus timing rules. [r3] Run the special limits in order: [r3b] charity, [r3c] the DRD, and [r3d] post-2017 NOLs up to 80%. [r4] Multiply by [r4b] 21% and subtract credits. [r5] Send four installments, and remember Form 7004 extends filing, [r5b] never payment.

## Where to go next (outro)

Work Form 1120 straight down the waterfall, and every limit lands on the right base. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we leave C corporations for partnerships, and see what happens when a partner contributes property to a partnership. [date] See you there.
