---
number: 10.11
title: One family's tax, // from income to refund
subtitle: Brackets, capital gains, the net investment tax, credits, and payments, in order
bear: high-five
voice: Rob
spoken: shine
links: Tax Computation and Credits: the chapter, practice questions, and a simulation
---

## One return, five layers in order (hook)

```screen
# Form 1040 computes tax __@ti1* in a fixed order__
svg h=390
<trail y="205" stops="s1 140, s2 455, s3 770, s4 1085, s5 1400" />
<g data-at="s1"><icon name="layers" x="140" y="88" size="60" class="green" /><text x="140" y="278" text-anchor="middle" hl="s1b">1. Brackets</text><text class="ax" x="140" y="326" text-anchor="middle">Ordinary first</text></g>
<g data-at="s2"><icon name="trending-up" x="455" y="88" size="60" class="green" /><text x="455" y="278" text-anchor="middle" hl="s2b">2. Gains</text><text class="ax" x="455" y="326" text-anchor="middle">On top</text></g>
<g data-at="s3"><icon name="badge-minus" x="770" y="88" size="60" class="green" /><text x="770" y="278" text-anchor="middle" hl="s3b">3. Credits</text><text class="ax" x="770" y="326" text-anchor="middle">Nonrefundable</text></g>
<g data-at="s4"><icon name="percent" x="1085" y="88" size="60" class="green" /><text x="1085" y="278" text-anchor="middle" hl="s4b">4. Surtaxes</text><text class="ax" x="1085" y="326" text-anchor="middle">NIIT &amp; SE tax</text></g>
<g data-at="s5"><icon name="banknote" x="1400" y="88" size="60" class="green" /><text x="1400" y="278" text-anchor="middle" hl="s5b*">5. Payments</text><text class="ax" x="1400" y="326" text-anchor="middle">Refund or due</text></g>
small NIIT: net investment income tax. SE tax: self-employment tax.
--- @why1
# Layer order: __@ti2 ordinary income fills the bottom__
[left 38]
image layer-cake 1:1 w=460
[right]
list plain
- @w1 Wages and interest fill // __@w1b the lower brackets first__
- @w2 Long-term capital gains and qualified // dividends __@w2b* sit on top__
- @w3 That top position sets their // __@w3b 0%, 15%, or 20% rate__
--- @why2
# Credit order: __@ti3 nonrefundable stops at zero__
[left 38]
image check 1:1 w=460
[right]
list plain
- @w4 __@w4b* Nonrefundable credits__ reduce // regular tax down to zero only
- @w5 __@w5b* Refundable credits__ and payments // pay out cash past zero
```

Once a family reaches taxable income, Form 1040 turns that number into a refund or balance due [ti1] in a fixed order. [s1] [s1b] First, ordinary income fills the progressive tax brackets from the bottom up. [s2] [s2b] Second, long-term capital gains and qualified dividends sit right on top. [s3] [s3b] Third, nonrefundable credits cut regular income tax dollar for dollar. [s4] [s4b] Fourth, other taxes such as the net investment income tax, or NIIT, add on. [s5] [s5b] Fifth, refundable credits, withholding, and estimated payments decide the final refund. [why1] Income order matters: [w1] wages and interest take [ti2] [w1b] the lower brackets first, [w2] pushing preferred gains and dividends [w2b] onto the top [w3] so total taxable income sets their [w3b] preferred rate. [why2] Credit order matters too: [w4] [ti3] [w4b] nonrefundable credits can only bring regular tax to zero, [w5] while [w5b] refundable credits and tax payments pay out cash below zero. [title] Let's follow one family from [family] income to taxable income, stack [brackets] their ordinary brackets and [gains] preferred capital gains, subtract [credits] three nonrefundable credits, add [niit] the 3.8% net investment tax, and apply [payments] their payments to reach the refund. Then we'll test [low] what happens when credits beat the tax.

## From AGI to taxable income (family)

```screen
# Meet Clara and Devon, __@ti1 filing jointly for 2026__
[left 38]
image family 1:1 w=480 | @cl Clara | @de Devon
[right]
list plain
- @f1 Two children: __@f1b Maya (8) and Leo (11)__, // both with valid Social Security numbers
- @f2 Clara earns __@f2b $140,000__ at Polar Inc.
- @f3 Devon earns __@f3b $90,000__ at Grizzly Inc.
--- @in
# Add their investments to reach __@ti2 $280,000 AGI__
table Clara and Devon (2026) | Amount
- @i1 Combined W-2 wages | $230,000
- @i2 Taxable bank interest | __@i2b 10,000__
- @i3 Qualified dividends (__@i3c $3,000 foreign__) | __@i3b 10,000__
- @i4 Long-term capital gain (stock, 4 yrs) | __@i4b 30,000__
- (total) @i5 Adjusted gross income (AGI / MAGI) | ((@i5b $280,000))
--- @ded
# Itemized deductions beat __@ti4 the standard deduction__
columns h=330 $
- @d1 gray 2026 joint // standard | ((@d1b=black 32200))
- @d2 green Clara & Devon // itemized | ((@d2b 40000))
text @d3 Taxable income: $280,000 - $40,000 = ((@d3b $240,000))
--- @sp
# Split __@ti3 $240,000 taxable income__ into two buckets
stack max=240000 Taxable income: $240,000
- @b1 gray 200000 __@b1b $200,000__ ;; Ordinary taxable income
- @b2 green 40000 __@b2b* $40,000__ ;; Qualified dividends + long-term gain
```

[cl] Meet Clara [de] and Devon, [ti1] filing a joint return for 2026. [f1] They have two young children, [f1b] Maya and Leo, both under 13 with Social Security numbers valid for employment. [f2] Clara earns [f2b] $140,000 at Polar, [f3] and Devon earns [f3b] $90,000 at Grizzly. [in] Add their investments to reach [ti2] AGI. [i1] Combined W-2 wages start on the top line. [i2] Add [i2b] $10,000 of bank interest, [i3] [i3b] $10,000 of qualified dividends, [i3c] with $300 of foreign tax withheld, [i4] and [i4b] $30,000 of long-term stock gain held four years. [i5] With no adjustments, AGI and MAGI both land at [i5b] $280,000. [ded] Next, pick the bigger deduction. [d1] The joint standard deduction sits [d1b] on the left, [d2] while their itemized deductions reach [d2b] $40,000, [ti4] winning easily. [d3] Subtracting that leaves [d3b] $240,000 of taxable income. [sp] Before opening any rate table, split [ti3] taxable income into two buckets: [b1] [b1b] the gray ordinary base, [b2] and [b2b] the green preferred top.

## Filling the ordinary brackets (brackets)

```screen
# The exam gives you __@ti3 the 2026 joint bracket schedule__
table 2026 joint ordinary income | Rate | Slice width
- @s1 $0 to $24,800 | __@s1b 10%__ | $24,800
- @s2 $24,800 to $100,800 | __@s2b 12%__ | 76,000
- @s3 $100,800 to $211,400 | __@s3b 22%__ | 110,600
- @s4 $211,400 to $403,550 | 24% | 192,150
--- @st1
# Tax the __@ti1 $200,000 of ordinary income__ first
svg h=520
<g data-at="l1" data-fx="fade"><column x="360" y="400" width="260" height="70" class="gray" /></g>
<g data-at="l1"><text x="330" y="446" text-anchor="end">$24,800</text><text x="650" y="446" hl="l1b">10% = $2,480</text></g>
<g data-at="l2" data-fx="fade"><column x="360" y="232" width="260" height="162" class="gray" /></g>
<g data-at="l2"><text x="330" y="325" text-anchor="end">$76,000</text><text x="650" y="325" hl="l2b">12% = $9,120</text></g>
<g data-at="l3" data-fx="fade"><column x="360" y="20" width="260" height="206" class="green" /></g>
<g data-at="l3"><text x="330" y="135" text-anchor="end">$99,200</text><text x="650" y="135" hl="l3b">22% = $21,824</text></g>
<path d="M320 472H980" stroke="var(--text)" stroke-width="3" />
<g data-at="l4"><text class="ax" x="1000" y="135" hl="l4b">22% runs to $211,400</text></g>
--- @tb
# Ordinary income tax totals __@ti2 $33,424__
table Ordinary income tax (2026 joint) | Slice | Rate | Tax
- @t1 First bracket | $24,800 | 10% | __@t1b $2,480__
- @t2 Second bracket | 76,000 | 12% | __@t2b 9,120__
- @t3 Third bracket | 99,200 | 22% | __@t3b 21,824__
- (total) @t4 __@t4+0.1=arrow Tax on ordinary income__ | $200,000 | | ((@t4b $33,424))
text @t5 Their __@t5b $10,000 bank interest__ sits inside this __@t5c ordinary stack__
```

Start with the ordinary bucket. On the CPA Exam, you don't memorize [ti3] the bracket schedule; the prompt hands you the table, and your job is stacking each slice cleanly. [s1] For a 2026 joint return, [s1b] 10% covers the bottom slice, [s2] [s2b] 12% covers the middle band, [s3] and [s3b] 22% runs past their ordinary base [s4] before 24% ever begins. [st1] Pour [ti1] Clara and Devon's $200,000 in from the bottom up. [l1] The bottom slice pays [l1b] 10%. [l2] The middle slice pays [l2b] 12%. [l3] The remaining slice at 22% [l3b] is the biggest piece of tax. [l4] Because 22% stretches [l4b] up to the cap on screen, none of their ordinary income touches 24%. [tb] Add the three layers together: [t1] [t1b] 10% tax, [t2] [t2b] 12% tax, [t3] and [t3b] 22% tax [t4] bring ordinary income tax to [ti2] [t4b] $33,424. [t5] Notice their [t5b] bank interest sits inside this [t5c] ordinary stack; unlike qualified dividends, regular interest never gets lower rates.

## Stacking capital gains and dividends (gains)

```screen
# Follow one fork for __@ti4 any stock gain__
fork
- @p1 Held more than one year? | @p1+1.3 No > Ordinary rates
- @p2 Total taxable income at or under $98,900? | @p2+1.4 Yes > 0% rate
- @p3 At or under $613,700 (2026 joint)? | @p3+1.4 Yes > 15% rate
- @p4 (end) Taxed at __@p4b* 20% rate__
--- @st2
# Stack __@ti1 $40,000 of preferred income__ on top
svg h=530
<column x="410" y="185" width="270" height="305" class="gray" />
<text x="380" y="296" text-anchor="end">$200,000</text>
<text class="ax" x="380" y="340" text-anchor="end">Ordinary</text>
<g data-at="g1" data-fx="fade"><column x="410" y="35" width="270" height="145" class="green" /></g>
<g data-at="g1"><text x="380" y="102" text-anchor="end" ring="g1b">$40,000</text><text class="ax" x="380" y="148" text-anchor="end">Gains &amp; div.</text></g>
<g data-at="g2"><path d="M408 352H1060" fill="none" stroke="var(--text)" stroke-width="3" stroke-dasharray="12 8" /><text x="1085" y="362" hl="g2b">0% ends at $98,900</text></g>
<g data-at="g3"><text x="720" y="112" hl="g3b*">All $40,000 at 15%</text><text class="ax" x="720" y="160">20% starts at $613,700</text></g>
--- @rt
# Regular income tax reaches __@ti2 $39,424__
table Form 1040, line 16 | Taxable slice | Rate | Tax
- @r1 Ordinary income | $200,000 | 10%-22% | $33,424
- @r2 Qualified dividends & LTCG | 40,000 | __@r2b 15%__ | __@r2c 6,000__
- (total) @r3 __@r3+0.1=arrow Regular income tax__ | $240,000 | | ((@r3b $39,424))
small LTCG: long-term capital gain
--- @st
# What if that $40,000 were __@ti3=yellow short-term gain__?
columns h=330 $
- (legend) gray Tax on the top $40,000
- @c1 gray Short-term // (__@c1c 22%, then 24%__) | ((@c1b=black 9372))
- @c2 green Long-term & // qualified (15%) | ((@c2b 6000))
text @c3 Holding past one year saved them __@c3b* $3,372__
```

Now price the preferred bucket using one fork for [ti4] any stock gain. [p1] First, was the stock held over a year? If not, it's short-term and pays ordinary rates. [p2] Next, check total taxable income against the 0% ceiling on a joint return. [p3] Above that line, the 15% band runs very wide, [p4] and only income past it hits [p4b] 20%. [st2] Stack [ti1] Clara and Devon's preferred bucket right on top of their ordinary layer. [g1] That green block sits [g1b] $40,000 tall on top. [g2] Ordinary income already cleared [g2b] the 0% ceiling, so none gets 0%. [g3] Total taxable income stays far below the 20% line, so [g3b] all of it pays 15%. [rt] [r1] Ordinary tax sits on row 1. [r2] [r2b] 15% of $40,000 adds [r2c] $6,000, [r3] lifting Form 1040, line 16 regular tax to [ti2] [r3b] $39,424. [st] Compare that with a [ti3] short-term sale. [c1] Held a year or less, it spills across [c1c] 22% into 24%, costing [c1b] much more [c2] instead of [c2b] $6,000. [c3] Waiting past one year saved them [c3b] $3,372.

## Subtracting nonrefundable credits (credits)

```screen
# Next, three __@ti1 nonrefundable credits__ cut regular tax
cards h=200
- @k1 ![parent-child] __@k1b* Child tax credit__ ;; 2 kids under 17: // $4,400
- @k2 ![childcare] __@k2b* Dependent care__ ;; $6,000 cap × 20%: // $1,200
- @k3 ![globe] __@k3b* Foreign tax credit__ ;; Direct credit: // $300
--- @ct
# Child tax credit: __@ti2 $4,400__ with no phase-out
[left 36]
image parent-child 1:1 w=440
[right]
list plain
- @d1 Maya (8) and Leo (11): // __@d1b under 17__, valid SSNs
- @d2 Joint AGI ($280,000) is below // the __@d2b $400,000__ phase-out
- @d3 Full credit: 2 × $2,200 = ((@d3b $4,400))
small SSN: Social Security number
--- @dc
# Dependent care credit: __@ti5 $1,200__ at the 20% floor
[left 36]
image childcare 1:1 w=440
[right]
list plain
- @c1 Paid $8,000 for after-school & day camp // (capped at __@c1b $6,000__ for 2 kids under 13)
- @c2 Overnight camp and kindergarten tuition // __@c2b=yellow do not qualify__
- @c3 Joint AGI over $206,000 hits __@c3a 20% floor__: // 20% × $6,000 = ((@c3b $1,200))
--- @ft
# Why the __@ti4 $300 foreign tax__ skips Form 1116
[left 36]
image globe 1:1 w=440
[right]
list plain
- @f1 Passive foreign tax paid: __@f1b $300__
- @f2 At or under __@f2b* $600 joint cap__ // ($300 single): direct on Schedule 3
- @f3 Also well under the U.S. tax // limit (__@f3b $493__)
--- @af
# Credits cut regular tax __@ti3 dollar for dollar__
bridge h=370 min=30000 max=42000 $
- @a1 (start) Regular tax | ((@a1b=black 39424))
- @a2 Child credit | ((@a2b=black -4400))
- @a3 Care credit | ((@a3b=black -1200))
- @a4 Foreign tax | ((@a4b=black -300))
- @a5 (total) After credits | ((@a5b 33524))
```

Next on Form 1040 come [ti1] nonrefundable credits, which reduce regular tax dollar for dollar. Clara and Devon qualify for three: [k1] the [k1b] child tax credit, [k2] the [k2b] child and dependent care credit, [k3] and the [k3b] foreign tax credit. [ct] Check the child tax credit first. [d1] Maya and Leo are [d1b] under 17 with valid Social Security numbers, and a parent has one too. [d2] Their joint AGI stays well below the [d2b] $400,000 phase-out, [d3] giving [ti2] [d3b] $4,400. [dc] Next check dependent care. [c1] They paid for after-school care and summer day camp so both parents could work, capped at [c1b] $6,000 for two young kids. [c2] Remember, overnight camp and kindergarten tuition [c2b] never count as care. [c3] Above the joint phase-down, the 2026 rate rests at its [c3a] 20% floor, giving [ti5] [c3b] $1,200. [ft] Third, [ti4] their [f1] [f1b] $300 of passive foreign tax [f2] sits under the [f2b] $600 joint direct-credit cap, skipping Form 1116, [f3] and stays well under [f3b] the U.S. tax limit. [af] [a1] From [a1b] regular tax, subtract [a2] [a2b] child credit, [a3] [a3b] care credit, [a4] and [a4b] foreign tax, [a5] leaving [a5b] $33,524 after [ti3] dollar-for-dollar credits.

## Adding the 3.8% net investment tax (niit)

```screen
# Above $250,000 joint MAGI, __@ti1 the 3.8% NIIT__ applies
[left 36]
image share-price 1:1 w=440
[right]
list plain
- @n1 Net investment income (NII): // interest + dividends + gain = __@n1b $50,000__
- @n2 Joint threshold: __@n2b $250,000__ // (not indexed for inflation)
- @n3 MAGI above threshold: // $280,000 - $250,000 = __@n3b $30,000__
small MAGI: modified adjusted gross income
--- @nb
# What counts in __@ti5 net investment income__?
buckets h=210
- @v1 ![coins] Counts as NII
  - @v1 Interest, dividends, and // __@v1b capital gains__
  - @v2 Passive rental and // __@v2b passive business income__
- @v3 ![w2] Never NII
  - @v3 __@v3b=yellow W-2 wages__ and active business income
  - @v4 Tax-exempt municipal interest // and __@v4b retirement payouts__
--- @sm
# Apply 3.8% to __@ti2* the lesser of two amounts__
[left 52]
columns h=340 $
- @m1 gray Net investment // income | ((@m1b=black 50000))
- @m2 green MAGI above // $250,000 | ((@m2b 30000))
[right]
text @m3 Lesser amount: __@m3b* $30,000__
eq @m4 $30,000 × 3.8%
eq @m5 = ((@m5b $1,140))
--- @am
# What about the __@ti4 0.9% Additional Medicare Tax__?
[left 36]
image pay-stubs 1:1 w=440
[right]
list plain
- @u1 Applies to combined wages // over __@u1b $250,000 joint__
- @u2 Clara ($140,000) + Devon ($90,000) // = __@u2b $230,000__
- @u3 Under $250,000, so __@u3b* $0 surtax__
--- @ot
# Add NIIT to reach __@ti3 total tax of $34,664__
table Form 1040, Schedule 2 and line 24 | Amount
- @o1 Regular tax after nonrefundable credits | $33,524
- @o2 Net investment income tax (Form 8960) | __@o2b +1,140__
- @o3 Additional Medicare Tax (0.9%) | __@o3b $0__
- (total) @o4 __@o4+0.1=arrow Total tax (line 24)__ | ((@o4b $34,664))
text @o5 Nonrefundable credits cut regular tax __@o5b before NIIT is added__
```

Now come Schedule 2 surtaxes. Because joint MAGI passes $250,000, [ti1] the 3.8% net investment income tax, or NIIT, kicks in. [n1] Interest, dividends, and capital gain give [n1b] $50,000 of net investment income. [n2] Notice [n2b] that joint threshold never adjusts for inflation. [n3] Their MAGI exceeds it by [n3b] $30,000. [nb] Keep straight what counts in [ti5] net investment income. [v1] Interest, dividends, and [v1b] capital gains count, [v2] along with [v2b] passive rental and passive business income. [v3] [v3b] Wages and active business income stay out, [v4] as do tax-exempt bond interest and [v4b] retirement distributions. [sm] Apply 3.8% to [ti2] the lesser of the two amounts. [m1] Investment income sits [m1b] higher on the left, [m2] while excess MAGI sits [m2b] lower on the right. [m3] Take the smaller [m3b] excess, [m4] multiply by 3.8%, [m5] and Form 8960 adds [m5b] $1,140. [am] Also check [ti4] the 0.9% Additional Medicare Tax. [u1] It hits combined wages over [u1b] the same joint line. [u2] Their wages total [u2b] $230,000, [u3] leaving [u3b] zero surtax. [ot] Assemble [ti3] line 24 total tax: [o1] tax after credits, [o2] plus [o2b] NIIT, [o3] plus [o3b] zero Medicare surtax [o4] equals [o4b] $34,664. [o5] Notice nonrefundable credits came off [o5b] before NIIT was added.

## Payments, withholding, and the refund (payments)

```screen
# Next, add every __@ti1 tax payment__ made for 2026
[left 36]
image w2 1:1 w=440
[right]
table Payments on Form 1040 | Amount
- @p1 Withheld on Clara's W-2 | $22,000
- @p2 Withheld on Devon's W-2 | 10,000
- @p3 __@p3a Quarterly estimates__ (4 × $1,000) | __@p3b 4,000__
- (total) @p4 Total payments | ((@p4b $36,000))
--- @rf
# Payments beat total tax, so __@ti2 $1,336 comes back__
bridge h=360 min=0 max=40000 $
- @q1 (start) Total tax | ((@q1b=black 34664))
- @q2 Withholding | ((@q2b=black -32000))
- @q3 Estimates | ((@q3b=black -4000))
- @q4 (total) green Overpaid (refund) | ((@q4b -1336))
text @q5 Refund on Form 1040: __@q5b* $1,336__ (no underpayment penalty)
--- @sm2
# Clara and Devon's return, __@ti3 line by line__
doc Form 1040 summary ;; Clara and Devon, 2026 ($240,000 taxable income)
- @s2 Regular tax ($33,424 ord. + $6,000 pref.) | $39,424
- @s3 Less nonrefundable credits | (5,900)
- @s4 Plus 3.8% NIIT | +1,140
- @s5 Total tax (line 24) | __@s5b $34,664__
- @s6 Less total payments | (36,000)
- (total) @s7 Refund | ((@s7b $1,336))
```

Now turn total tax into a refund or balance due by adding [ti1] every tax payment made for the year. [p1] Both employers withheld federal tax [p2] from Clara's and Devon's paychecks, totaling $32,000. [p3] Because dividends and stock sales carry no automatic withholding, they also sent four [p3a] quarterly estimated payments, adding [p3b] $4,000 [p4] for [p4b] $36,000 total. [rf] Compare total payments against total tax. [q1] Start at [q1b] total tax, [q2] subtract [q2b] withholding [q3] and [q3b] quarterly estimates. [q4] Payments [q4b] top the tax, [q5] so [ti2] [q5b] $1,336 comes back as a refund with no penalty. [sm2] Review [ti3] the entire return in order: [s2] regular tax from stacked ordinary and preferred layers, [s3] minus three nonrefundable credits, [s4] plus NIIT [s5] gives [s5b] line 24 total tax; [s6] subtracting total payments [s7] yields their [s7b] $1,336 refund.

## When credits beat the tax (low)

```screen
# What if their income were __@ti1 much lower__?
[left 36]
image after-school 1:1 w=440
[right]
list plain
- @x1 Both work part-time: __@x1b $58,000__ joint AGI // ($30,000 Clara + $28,000 Devon)
- @x2 Standard deduction beats itemized: // __@x2b $32,200__
- @x3 Taxable income: $58,000 - $32,200 // = ((@x3b $25,800))
--- @lt
# Their regular tax is just __@ti5 $2,600__
table 2026 joint tax on $25,800 | Slice | Rate | Tax
- @y1 First bracket | $24,800 | 10% | __@y1b $2,480__
- @y2 Second bracket | 1,000 | 12% | __@y2b 120__
- (total) @y3 Regular tax (no NIIT) | $25,800 | | ((@y3b $2,600))
text @y4 Federal tax withheld from wages: __@y4b $2,000__
--- @cr
# Now credits are __@ti2 larger than the $2,600 tax__
table Credits at $58,000 joint AGI | Nonrefundable | Refundable
- @c1 Care credit (__@c1a 35%__ × $6,000) | __@c1b $2,100__ | $0
- @c2 Child tax credit (2 kids) | __@c2b 1,000__ | __@c2c 3,400__
- (total) @c3 Total credits: $6,500 | ((@c3b=black $3,100)) | ((@c3c $3,400))
--- @ei
# Why all __@ti6 $3,400__ of child credit is refundable
[left 36]
image tax-return 1:1 w=440
[right]
list plain
- @e1 Refundable cap: __@e1b $1,700 per child__ // ($3,400 for two kids)
- @e2 Earned-income test: // 15% × ($58,000 - $2,500) = __@e2b $8,325__
- @e3 $8,325 beats $3,400, so // __@e3b* all $3,400 is refundable__
--- @wf
# Nonrefundable stops at zero; __@ti3 refundable pays out__
svg h=540
<g data-at="w0" data-fx="fade"><column x="40" y="70" width="180" height="170" class="gray" /></g>
<g data-at="w0"><text x="130" y="54" text-anchor="middle" ring="w0b=black">$2,600</text><text class="ax" x="130" y="520" text-anchor="middle">Tax</text></g>
<g data-at="w1" data-fx="fade"><column x="280" y="70" width="180" height="137" class="gray" /></g>
<g data-at="w1"><text x="370" y="54" text-anchor="middle" hl="w1b">-$2,100</text><text class="ax" x="370" y="520" text-anchor="middle">Care</text></g>
<g data-at="w2" data-fx="fade"><column x="520" y="207" width="180" height="33" class="gray" /></g>
<g data-at="w2"><text x="610" y="191" text-anchor="middle" hl="w2b">-$500</text><text class="ax" x="610" y="520" text-anchor="middle">CTC (nr)</text></g>
<g data-at="w3"><text x="610" y="300" text-anchor="middle" hl="w3b=yellow">$500 lost</text></g>
<path d="M20 244H1320" stroke="var(--text)" stroke-width="4" /><g data-at="zz"><text x="1340" y="256">$0</text></g>
<g data-at="w4" data-fx="fade"><column x="760" y="248" width="180" height="160" class="green" /></g>
<g data-at="w4"><text x="850" y="452" text-anchor="middle" ring="w4b">$3,400</text><text class="ax" x="850" y="520" text-anchor="middle">CTC (ref)</text></g>
<g data-at="w5" data-fx="fade"><column x="1000" y="248" width="180" height="115" class="green" /></g>
<g data-at="w5"><text x="1090" y="408" text-anchor="middle" ring="w5b">$2,000</text><text class="ax" x="1090" y="520" text-anchor="middle">Withheld</text></g>
--- @tw
# Two credit rules __@ti4 never to mix up__
buckets h=210
- @t1 ![shield] Nonrefundable credits
  - @t1 Cut __@t1b regular tax__ down to zero
  - @t2 Cannot wipe out __@t2b=yellow* NIIT or SE tax__
- @t3 ![wallet] Refundable credits & payments
  - @t3 Can cover __@t3b any remaining tax__
  - @t4 Paid out as cash: // $3,400 + $2,000 = __@t4b* $5,400 refund__
```

Now test the credit boundary by changing one fact: suppose Clara and Devon worked part-time with [ti1] much lower income. [x1] Combined wages and AGI are [x1b] $58,000. [x2] Now the [x2b] joint standard deduction wins, [x3] leaving [x3b] taxable income on screen. [lt] Compute [ti5] their regular tax: [y1] 10% on the first bracket [y1b] plus [y2] 12% on the next $1,000 [y2b] adds up to [y3] [y3b] $2,600 with no NIIT, [y4] and [y4b] $2,000 withheld from wages. [cr] Now their credits are [ti2] bigger than their tax. [c1] At this joint AGI, the 2026 care rate climbs to [c1a] 35% of the $6,000 cap, giving [c1b] $2,100 nonrefundable. [c2] Their child credit splits into [c2b] a nonrefundable piece and [c2c] a refundable piece, [c3] giving [c3b] $3,100 nonrefundable and [c3c] $3,400 refundable. [ei] Why is [ti6] the whole refundable part allowed? [e1] The cap is [e1b] $1,700 per child, [e2] and 15% of earned income above the base clears [e2b] that cap easily, [e3] so [e3b] every dollar is refundable. [wf] Watch the sequence cross the zero line. [w0] Start at [w0b] $2,600. [w1] Care takes [w1b] $2,100, leaving $500. [w2] Nonrefundable child credit wipes out [w2b] that last $500 to hit [zz] zero, [w3] and the unused [w3b] half is lost. [w4] Below zero, [ti3] the refundable [w4b] $3,400 pays out, [w5] plus [w5b] $2,000 withheld. [tw] Keep [ti4] two credit rules sharp: [t1] nonrefundable credits cut [t1b] regular tax only, [t2] never [t2b] NIIT or self-employment tax; [t3] refundable credits and payments cover [t3b] any remaining tax [t4] and send back a [t4b] $5,400 refund here.

## Income to refund on one screen (recap)

```screen
# Form 1040, __@ti1 from income to refund__
recap
- @r1 :scissors: Taxable income | Split __@r1b* ordinary__ and __@r1c* preferred__ first
- @r2 :layers: Brackets | Fill __@r2b* bottom up__ (interest is ordinary)
- @r3 :trending-up: Gains & div. | Stack __@r3b* on top__ (0%, 15%, or 20%)
- @r4 :badge-minus: Nonrefundable | Cut __@r4b* regular tax__ down to zero only
- @r5 :percent: 3.8% NIIT | Lesser of __@r5b* investment income__ or __@r5c* excess MAGI__
- @r6 :banknote: Final refund | __@r6b* Refundable credits__ + payments - tax
```

Follow one clear sequence on Form 1040, [ti1] from income to refund. [r1] Start by splitting taxable income into [r1b] ordinary income and [r1c] preferred gains and dividends. [r2] Run ordinary income, including bank interest, [r2b] from the bottom up through the brackets. [r3] Stack long-term capital gains and qualified dividends [r3b] on top at 0%, 15%, or 20%. [r4] Subtract nonrefundable credits against [r4b] regular tax, stopping at zero. [r5] Add 3.8% NIIT on the lesser of [r5b] net investment income or [r5c] excess MAGI over the threshold. [r6] Then subtract [r6b] refundable credits, withholding, and estimates to reach the refund or balance due.

## Where to go next (outro)

Put every piece of Form 1040 in order, and even a full family return reduces to five clean steps. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on individual tax computation and credits. [next] In the next video, we leave individual returns and turn to corporations, starting with permanent or temporary book-tax differences. [date] See you there.
