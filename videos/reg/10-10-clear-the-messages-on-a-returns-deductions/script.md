---
number: 10.10
title: Clear the messages // on a return's deductions
subtitle: Source documents beside a draft Form 1040
bear: questions
voice: Rob
spoken: shine
links: Review Exercise: Form 1040: both drafts to work on your own, and practice questions
---

## Two kinds of software messages (hook)

```screen
# Tax software flags a draft in __@ti1* two ways__
buckets h=210
- @h1 ![magnifier] __@h1b* Validation checks__
  - @h1c Return disagrees with // __@h1d itself or entered forms__
  - @h2 Missing schedules or // __@h2b mismatched boxes__
- @h3 ![marked-return] __@h3b* Diagnostics__
  - @h3c Likely mistakes // __@h3d in tax substance__
  - @h4 Neither kind __@h4b=yellow* tells you the answer__
--- @wk
# Work every message __@ti2 in four steps__, from the top down
svg h=390
<trail y="210" stops="w1 170, w2 540, w3 910, w4 1280" />
<g data-at="w1"><icon name="mail-warning" x="170" y="90" size="64" class="green" /><text x="170" y="282" text-anchor="middle" hl="w1b">1. Read line</text><text class="ax" x="170" y="330" text-anchor="middle">Find amount</text></g>
<g data-at="w2"><icon name="file-search" x="540" y="90" size="64" class="green" /><text x="540" y="282" text-anchor="middle" hl="w2b">2. Trace form</text><text class="ax" x="540" y="330" text-anchor="middle">Check notes</text></g>
<g data-at="w3"><icon name="git-branch" x="910" y="90" size="64" class="green" /><text x="910" y="282" text-anchor="middle" hl="w3b">3. Classify</text><text class="ax" x="910" y="330" text-anchor="middle">Income or not</text></g>
<g data-at="w4"><icon name="check-circle" x="1280" y="90" size="64" class="green" /><text x="1280" y="282" text-anchor="middle" hl="w4b*">4. Fix &amp; rerun</text><text class="ax" x="1280" y="330" text-anchor="middle">Never override</text></g>
text @w5 Fix __@w5b* AGI first__, because AGI drives the deductions below
small AGI: adjusted gross income
```

When a staff accountant drafts a Form 1040, tax software flags issues in [ti1] two ways. [h1] [h1b] Validation checks catch [h1c] places where the return disagrees with [h1d] itself or entered forms, [h2] like a missing schedule or [h2b] mismatched box. [h3] [h3b] Diagnostics flag [h3c] likely mistakes [h3d] in tax substance. [h4] Both point where to look; neither [h4b] gives you the answer. [wk] Work every message [ti2] in four steps. [w1] [w1b] Read the message and find the line. [w2] [w2b] Trace the figure to its source form and notes. [w3] [w3b] Classify it under the tax rules. [w4] Then [w4b] fix the input and rerun, or leave it and document why. Never override a computed line or suppress a warning. [w5] Fix [w5b] AGI first, because AGI drives every floor and phase-down below. [title] Let's review [draft] Nina and Owen's draft Form 1040 and its seven messages. We'll clear [excluded] excluded income and missing damages, fix [k1] Nina's partnership K-1 and self-employment tax, check [adjust] health savings and retirement adjustments, apply [salt] the state tax cap and floors on Schedule A, verify [qbi] a business deduction message that needs no change, and [reconcile] see how huge errors nearly canceled out.

## The draft return and seven messages (draft)

```screen
# Meet Owen and Nina, __@ti1 filing jointly for 2026__
[left 38]
image couple 1:1 w=480 | @ow Owen | @ni Nina
[right]
list plain
- @d1 Both are 45, with __@d1b no dependents__
- @d2 Owen: marketing director at __@d2b Polar Inc.__ // (__@d2c $205,000__ wages, 401(k), __@d2d family HDHP__)
- @d3 Nina: partner at her __@d3b CPA firm__ // (no firm retirement plan)
small HDHP: high-deductible health plan
--- @df
# The staff accountant's __@ti2 draft Form 1040__
doc Draft Form 1040 ;; 2026 joint return
- @f1 Line 9, total income | ((@f1b=black $684,500))
- @f2 Line 10, adjustments to income | (21,921)
- @f3 Line 11a, adjusted gross income (AGI) | ((@f3b=black $662,579))
- @f4 Line 12e, itemized deductions | (76,087)
- @f5 Line 13b, QBI deduction | 0
- (total) @f6 Line 15, taxable income | ((@f6b $586,492))
small QBI: qualified business income
--- @ms
# Work the __@ti3 seven messages__ from top to bottom
table Order | Messages | Return area
- @m1 First | __@m1b 1, 2, 3, and 4__ | Gross income and Schedule K-1
- @m2 Second | __@m2b 5__ (plus silent IRA check) | Schedule 1 adjustments to AGI
- @m3 Third | __@m3b 6__ (plus AGI floors) | Schedule A itemized deductions
- @m4 Last | __@m4b 7__ | QBI deduction on line 13b
```

[ow] Meet Owen [ni] and Nina, [ti1] filing jointly for 2026. [d1] Both are 45 with [d1b] no dependents. [d2] Owen works at [d2b] Polar, earning [d2c] $205,000 of W-2 wages, with a 401(k) and a [d2d] family high-deductible health plan all year. [d3] Nina is a partner in Honeycomb and Hollow, [d3b] a CPA firm, with no retirement plan there. [df] A staff accountant prepared this [ti2] draft Form 1040. [f1] Draft total income starts [f1b] above $684,000. [f2] After draft adjustments, [f3] [f3b] draft AGI sits just over $662,000. [f4] After draft itemized deductions [f5] and zero QBI, [f6] draft taxable income lands [f6b] on that bottom line. [ms] The software raised [ti3] seven messages, and we work them top to bottom. [m1] Messages [m1b] 1 through 4 fix gross income and Nina's K-1. [m2] Message [m2b] 5 fixes adjustments, plus a silent IRA check, locking in AGI. [m3] Message [m3b] 6 fixes Schedule A. [m4] Message [m4b] 7 tests QBI last.

## Messages 1 to 3: excluded versus taxable (excluded)

```screen
# Message 1: __@ti1 municipal bond interest__ was taxed
[left 36]
image bank 1:1 w=440
[right]
doc Form 1099-INT ;; Sun Bear Securities Inc.
- @i1 Box 1, taxable interest | $1,000
- @i2 (hl@i2b) Box 8, tax-exempt interest | ((@i2c $6,000))
text @i0 Plus $2,000 taxable interest from __@i0b Kodiak Bank Corp.__
--- @m1f
# Move tax-exempt interest to __@ti5 line 2a__
table Form 1040 | Draft | Correct
- @i3 Line 2a, tax-exempt interest | $0 | __@i3b* $6,000__
- @i4 Line 2b, taxable interest | $9,000 | ((@i4b $3,000))
text @i5 Still reported on line 2a: it counts in __@i5b provisional income__ for Social Security
--- @m2
# Message 2: __@ti2 life insurance at death__ is excluded
[left 36]
image will 1:1 w=440
[right]
list plain
- @l1 Draft Schedule 1, line 8z: // __@l1b=yellow $200,000__ life insurance
- @l2 Clue: __@l2b no information return__ // supports it
- @l3 Lump-sum death benefit after Nina's // father died: __@l3b* excluded, remove it__
--- @m2g
# What about the __@ti7 $30,000 roof gift__?
[left 36]
image gift 1:1 w=440
[right]
list plain
- @l4 File notes show a __@l4b $30,000 gift__ // from Owen's mother for a new roof
- @l5 Gifts are __@l5b* excluded from gross income__
- @l6 Draft __@l6b correctly left it off__ the return
--- @m3
# Message 3: an unentered __@ti6 Form 1099-MISC__
[left 38]
image car 1:1 w=460
[right]
list plain
- @p0 Arctic Freight Co. settled // Owen's broken leg for __@p0b $70,000__
- @p0c File includes a __@p0d $20,000 Form 1099-MISC__ // left off the draft
--- @m3s
# __@ti3* Punitive damages__ are always taxable
stack max=70000 Owen's $70,000 settlement (Arctic Freight Co.)
- @p1 gray 50000 __@p1b $50,000__ ;; Physical injury: excluded
- @p2 green 20000 __@p2b $20,000__ ;; Punitive: Form 1099-MISC
text @p3 Report Form 1099-MISC, box 3 on __@p3b* Schedule 1, line 8z__
--- @sb
# First three fixes cut gross income by __@ti4 $186,000__
table Messages 1 to 3 | Change to gross income
- @s1 1. Move municipal interest to line 2a | __@s1b ($6,000)__
- @s2 2. Remove lump-sum life insurance | __@s2b (200,000)__
- @s3 3. Add punitive damages on line 8z | __@s3b +20,000__
- (total) @s4 Net change so far | ((@s4b ($186,000)))
```

Start with Message 1: the interest form from Sun Bear Securities reports [i2] [i2b] [i2c] $6,000 in box 8, yet line 2a is zero. [i1] The preparer mixed that [ti1] municipal interest with $1,000 of taxable interest [i0] and $2,000 from [i0b] Kodiak Bank. [m1f] [i3] Move $6,000 to [ti5] [i3b] line 2a. [i5] It's tax-free, though still reported because it enters [i5b] provisional income for Social Security. [i4] Line 2b drops to [i4b] $3,000. [m2] Message 2 flags [l1] [l1b] $200,000 of life insurance on line 8z, with [l2] [l2b] no information return behind it. [l3] Notes confirm a lump-sum death benefit from Nina's father's policy. [ti2] Life insurance at death is [l3b] excluded, so remove it. [m2g] [l4] While checking the notes, you also spot a [ti7] [l4b] $30,000 gift from Owen's mother for a roof. [l5] Gifts are [l5b] excluded from gross income, [l6] so the draft [l6b] rightly left it off. [m3] Message 3 flags an unentered [ti6] tax form. [p0] After a truck broke Owen's leg, Arctic Freight settled for [p0b] $70,000, [p0c] with a [p0d] $20,000 form omitted. [m3s] Split the settlement. [p1] [p1b] $50,000 for physical injury is excluded. [p2] The [p2b] $20,000 of [ti3] punitive damages is always taxable. [p3] Report it on [p3b] Schedule 1, line 8z. [sb] Together, [s1] minus [s1b] $6,000, [s2] minus [s2b] $200,000, [s3] plus [s3b] $20,000 [ti4] cut gross income by [s4] [s4b] $186,000.

## Message 4: K-1 and self-employment tax (k1)

```screen
# Message 4: Schedule SE misses __@ti1 $160,000 of box 14__
doc Schedule K-1 (Form 1065) ;; Nina, partner in her CPA firm
- @k1 Box 1, ordinary business income | $260,000
- @k2 (hl@k2b) Boxes 4a and 4c, guaranteed payments | ((@k2c $160,000))
- @k3 (hl@k3b) Box 14, code A, net SE earnings | ((@k3c=black $420,000))
- @k4 Box 19, code A, cash distributions | $200,000
small SE: self-employment
--- @gp
# Guaranteed payments are __@ti2* both ordinary and SE income__
stack max=420000 Nina's Schedule E and Schedule SE: $420,000
- @g1 gray 260000 __@g1b $260,000__ ;; Box 1 ordinary income
- @g2 green 160000 __@g2b $160,000__ ;; Guaranteed payments for services
text @g3 Box 19 cash distributions ($200,000) cut basis; __@g3b=yellow* not income__
--- @se1
# Why only __@ti5 the 2.9% Medicare piece__ grows
buckets h=210
- @u1 ![shield] Social Security (12.4%)
  - @u1 Already hit the __@u1b $184,500__ cap // on draft box 1 income
  - @u2 Owen's wages __@u2b do not change__ // Nina's cap
- @u3 ![coins] Medicare (2.9%)
  - @u3 __@u3b* Uncapped__ on all net earnings
  - @u4 Extra $160,000 × 92.35% // adds __@u4b $4,285__ of SE tax
small SE tax: self-employment tax
--- @se
# Half of SE tax rises __@ti3 +$2,142__ on Schedule 1
table Nina's Schedule SE (2026) | Draft ($260k) | Correct ($420k)
- @e1 Net earnings (92.35%) | $240,110 | __@e1b $387,870__
- @e2 Social Security (12.4%, capped) | $22,878 | __@e2b $22,878__
- @e3 Medicare (2.9%, uncapped) | 6,963 | __@e3b 11,248__
- (total) @e4 Self-employment tax | $29,841 | ((@e4b=black $34,126))
- (total) @e5 Half of SE tax (Schedule 1, line 15) | $14,921 | ((@e5b $17,063))
--- @nt
# One fix moves __@ti4 two lines__ before AGI
buckets h=210
- @n1 ![cash] Gross income rises
  - @n1 Schedule 1, line 5: // __@n1b +$160,000__ (to $420,000)
- @n2 ![tax-return] Adjustments rise
  - @n2 Schedule 1, line 15: // __@n2b +$2,142__ (to $17,063)
text @n3 Extra SE tax, Additional Medicare Tax, and NIIT change tax, __@n3b not taxable income__
small NIIT: net investment income tax
```

Message 4 compares Schedule SE against Schedule K-1, [k3] [k3b] box 14, code A, [k3c] $420,000. [ti1] Why is $160,000 missing? [k1] The draft entered box 1 ordinary income, [k2] [k2b] and skipped boxes 4a and 4c, [k2c] $160,000 of guaranteed payments for services. [k4] Box 19 also lists $200,000 of cash distributions. [gp] [g1] [g1b] Box 1 plus [g2] [g2b] guaranteed payments equals $420,000: guaranteed payments are [ti2] both ordinary income on Schedule E and self-employment income on Schedule SE. [g3] Box 19 cash distributions only cut basis and are [g3b] not income. [se1] Adding $160,000 also lifts Nina's deduction for half of self-employment tax, and [ti5] only Medicare grows. [u1] Her 12.4% Social Security tax already hit its [u1b] annual cap on box 1 alone, [u2] and Owen's wages [u2b] stay separate. [u3] Only [u3b] uncapped 2.9% Medicare grows, [u4] adding [u4b] over $4,200 of tax. [se] Check the Schedule SE update. [e1] Net earnings at 92.35% jump to [e1b] the new base. [e2] Social Security stays [e2b] flat, [e3] while Medicare climbs to [e3b] its higher total. [e4] Total self-employment tax rises to [e4b] the new figure, [e5] lifting half of self-employment tax [ti3] by $2,142 to [e5b] the new adjustment. [nt] So Message 4 moves [ti4] two lines: [n1] gross income up [n1b] $160,000, [n2] adjustments up [n2b] over $2,100. [n3] Extra self-employment tax, Additional Medicare Tax, and NIIT change final tax, [n3b] not taxable income.

## Message 5: HSA and the silent IRA check (adjust)

```screen
# Message 5: the draft deducted __@ti1=yellow employer HSA money__
[left 36]
image company-adds 1:1 w=440
[right]
doc Form W-2 and Form 5498-SA ;; Owen's 2026 HSA
- @a1 Form W-2, box 12, code W (Polar Inc.) | ((@a1b=black $4,000))
- @a2 Form 5498-SA, total contributions | ((@a2b=black $7,000))
- @a3 Draft Form 8889 deduction | __@a3b=yellow $7,000__
small HSA: health savings account
--- @hs
# Only Owen's __@ti2 $3,000 deposit__ is deductible
stack max=8750 2026 family HSA limit: $8,750
- @h1 (hatch) 4000 __@h1b=yellow $4,000__ ;; Employer: already tax-free
- @h2 green 3000 __@h2b* $3,000__ ;; Owen's own deposit
- @h3 gray 1750 $1,750 ;; Unused room
text @h4 Schedule 1, line 13 drops from $7,000 to __@h4b $3,000__ (adjustments -$4,000)
--- @ir
# Silent check (no message): Nina's __@ti3 $7,500 IRA__
[left 36]
image piggybank 1:1 w=440
[right]
list plain
- @r1 Form 5498: Nina put __@r1b $7,500__ in // a traditional IRA
- @r2 Owen is an active participant in // Polar Inc.'s __@r2b 401(k)__
- @r3 2026 phase-out for nonparticipant // spouse: __@r3b $242,000 to $252,000__
- @r4 Above $600,000: __@r4b* $0 deductible__; // Form 8606 basis is __@r4c correct__
small IRA: individual retirement account
--- @ag
# Lock in __@ti4 corrected AGI__ before touching Schedule A
bridge h=400 min=600000 max=690000 $
- @b1 (start) Draft AGI | ((@b1b=black 662579))
- @b2 Income fixes | ((@b2b=black -26000))
- @b3 HSA fix | ((@b3b=black +4000))
- @b4 Half SE tax | ((@b4b=black -2142))
- @b5 (total) Corrected AGI | ((@b5b 638437))
```

Clear Message 5 on Owen's HSA. [a2] The HSA form reports [a2b] $7,000 contributed, [a3] and the draft deducted all [a3b] $7,000 on the return. [a1] Yet Owen's W-2, box 12, code W shows [a1b] $4,000 from Polar, already left out of his wages. Deducting it [ti1] counts that money twice. [hs] Split the $7,000 inside the 2026 family limit. [h1] Polar's [h1b] $4,000 is already tax-free. [h2] Only Owen's [h2b] $3,000 deposit is deductible, [h3] with room left over. [h4] Schedule 1 drops $4,000, to [ti2] [h4b] $3,000. [ir] While on adjustments, run a silent check with no message: [ti3] Nina's [r1] [r1b] $7,500 traditional IRA. [r2] Even without a firm plan, Owen participates in Polar's [r2b] 401(k). [r3] That puts Nina in the 2026 nonparticipant-spouse phase-out, [r3b] shown on screen. [r4] Above $600,000, [r4b] zero is deductible, so the basis form in the draft is [r4c] already right. [ag] Now lock in [ti4] corrected AGI. [b1] Start at [b1b] draft AGI. [b2] Net income drops [b2b] $26,000, [b3] the HSA fix adds back [b3b] $4,000, [b4] and extra half self-employment tax takes off [b4b] the rest. [b5] Corrected AGI is [b5b] $638,437.

## Message 6: SALT and the AGI ripple (salt)

```screen
# Message 6: the draft __@ti1=yellow overrode the SALT cap__
[left 36]
image statehouse 1:1 w=440
[right]
list plain
- @t1 State tax paid: $11,000 W-2 + $25,000 // estimates + $14,000 property = __@t1b $50,000__
- @t2 Draft typed __@t2b=yellow $40,400__ directly on // Schedule A, line 5e
- @t3 MAGI exceeds __@t3b $505,000__, so the // 2026 phase-down applies
small SALT: state and local taxes. MAGI: modified adjusted gross income.
--- @sl
# At $638,437 MAGI, SALT hits __@ti2* the $10,000 floor__
table 2026 SALT cap phase-down | Amount
- @c1 Starting cap (2026) | $40,400
- @c2 MAGI over $505,000 | $133,437
- @c3 Reduction (30% × excess) | __@c3b=yellow (40,031)__
- (total) @c5 Allowed SALT ($369 hits floor) | ((@c5b $10,000))
text @c6 Schedule A, line 5e drops by __@c6b=yellow* $30,400__
--- @fl1
# Lower AGI lifts __@ti3 the charitable deduction__
[left 36]
image donation-jar 1:1 w=440
[right]
list plain
- @f1 Cash to charity: __@f1b $15,000__
- @f2 0.5% AGI floor falls from $3,313 // to __@f2b $3,192__
- @f3 Deduction rises __@f3b +$121__, to ((@f3c $11,808))
--- @fl2
# Medical bills stay __@ti5 $0__ below the 7.5% floor
[left 36]
image medicine 1:1 w=440
[right]
list plain
- @m1 Unreimbursed medical bills: __@m1b $8,000__
- @m2 7.5% of $638,437 AGI: __@m2b $47,883__
- @m3 Allowed medical deduction: ((@m3b=black $0))
--- @sa
# Corrected Schedule A still __@ti4 beats the standard deduction__
doc Corrected Schedule A ;; 2026 joint return
- @s1 State and local taxes (SALT floor) | $10,000
- @s2 Home mortgage interest ($600,000 loan) | 24,000
- @s3 Gifts to charity (after 0.5% floor) | 11,808
- (total) @s4 Line 12e, itemized deductions | ((@s4b $45,808))
text @s5 Beats __@s5b $32,200__ standard; AGI under __@s5c $768,700__ top-bracket cap
```

Now open Schedule A. Message 6 warns that the draft [ti1] overrode the SALT cap. [t1] Between withholding, estimates, and property tax, they paid [t1b] $50,000. [t2] The draft typed [t2b] the full cap straight onto line 5e, [t3] skipping the 2026 phase-down above [t3b] the MAGI line. [sl] Run the worksheet at corrected MAGI. [c1] Start at the full cap. [c2] Excess MAGI sits well above the phase-down line. [c3] Thirty percent of that excess [c3b] wipes out almost the whole cap, leaving just $369, [c5] so SALT stops at [ti2] [c5b] the $10,000 floor. [c6] Line 5e drops [c6b] $30,400. [fl1] Next, trace how lower AGI ripples into [ti3] charity. [f1] On [f1b] $15,000 of cash gifts, [f2] the 0.5% AGI floor dips to [f2b] the lower figure on screen, [f3] lifting their charity deduction [f3b] by $121 to [f3c] the new total. [fl2] Check medical too. [m1] They paid [m1b] $8,000, [m2] far below [m2b] the 7.5% AGI floor, [m3] so medical stays [ti5] [m3b] zero. [sa] Total Schedule A: [s1] $10,000 of SALT, [s2] $24,000 of mortgage interest, [s3] and charity [s4] reach [s4b] $45,808. [s5] That [ti4] beats the [s5b] joint standard deduction, and with AGI under the [s5c] 37% bracket start, no top-bracket cap applies.

## Message 7: when zero is right (qbi)

```screen
# Message 7: K-1 shows $260,000 QBI, __@ti1 yet line 13b is $0__
[left 36]
image marked-return 1:1 w=440
[right]
list plain
- @q1 Schedule K-1, box 20, code Z: // __@q1b $260,000 QBI__ (marked SSTB)
- @q2 Draft Form 1040, line 13b: // __@q2b $0 QBI deduction__
- @q3 Should the reviewer add a deduction?
small SSTB: specified service trade or business
--- @fk
# Test Message 7: __@ti2 zero is the right answer__
fork
- @k1 Is Nina's CPA firm an SSTB? | @k1+1.3 No > Apply wage limit
- @k2 Is taxable income above __@k2b $553,500__? | @k2+1.4 No > Phase in
- @k3 (end) SSTB above range = __@k3b=yellow* $0 QBI deduction__
--- @nt
# How to clear a message when __@ti3 nothing is wrong__
[left 36]
image notes 1:1 w=440
[right]
list plain
- @n1 __@n1b* Leave line 13b at $0__
- @n2 Write a __@n2b* short review note__ // (SSTB above joint ceiling)
- @n3 Never __@n3b=yellow suppress__ a message // without a record
- @n4 Also note: guaranteed payments // are __@n4b never QBI__
```

Last comes Message 7. [q1] Nina's K-1 reports [q1b] $260,000 of QBI marked as an SSTB, [q2] yet Form 1040, line 13b [ti1] shows [q2b] zero. [q3] Did the preparer miss a deduction? [fk] Run two checks. [k1] First, is Nina's CPA firm an SSTB? Yes, accounting is on the service list. [k2] Second, is taxable income before QBI above the [k2b] joint ceiling? Yes. [k3] Above that ceiling, an SSTB gets [k3b] zero QBI deduction. [ti2] Zero is already right. [nt] How do you clear a diagnostic when [ti3] nothing is wrong? [n1] [n1b] Leave line 13b at zero. [n2] Add a [n2b] short review note explaining the firm is an SSTB above the ceiling. [n3] Never [n3b] suppress a message with no record. [n4] And remember, guaranteed payments are [n4b] never QBI anyway.

## How big errors nearly canceled out (reconcile)

```screen
# In total income, __@ti1 huge errors nearly hid each other__
bridge h=400 min=460000 max=700000 $
- @r1 (start) Draft | ((@r1b=black 684500))
- @r2 Muni interest | ((@r2b=black -6000))
- @r3 Life insurance | ((@r3b=black -200000))
- @r4 Punitive | ((@r4b +20000))
- @r5 Guaranteed | ((@r5b +160000))
- @r6 (total) Corrected | ((@r6b 658500))
--- @tb
# Every line from __@ti2 draft to corrected__
table Form 1040 (2026) | Draft | Change | Corrected
- @t1 Line 9, total income | $684,500 | ($26,000) | __@t1b $658,500__
- @t2 Line 10, adjustments | 21,921 | (1,858) | __@t2b 20,063__
- @t3 Line 11a, AGI | $662,579 | __@t3b ($24,142)__ | $638,437
- @t4 Line 12e, itemized | 76,087 | __@t4b=yellow (30,279)__ | 45,808
- (total) @t5 Line 15, taxable income | $586,492 | __@t5b +$6,137__ | ((@t5c $592,629))
--- @op
# AGI fell, yet __@ti3 taxable income rose__
columns h=330 $
- @o1 gray AGI fell | ((@o1b=black 24142))
- @o2 green Itemized fell // (SALT fix) | ((@o2b 30279))
text @o3 Net result: taxable income __@o3b* rose $6,137__
--- @tk
# Never review a return __@ti4=yellow by its totals alone__
[left 36]
image scale 1:1 w=440
[right]
list plain
- @k1 $206,000 excluded in, $180,000 // taxable out: __@k1b only $26,000 net__
- @k2 Always trace __@k2b* each line to its form__
- @k3 Rerun every __@k3b* AGI-based floor and cap__
```

Step back and see what almost happened. In total income, [ti1] huge errors nearly hid each other. [r1] Starting at [r1b] draft income, [r2] cutting [r2b] $6,000 of municipal interest [r3] and [r3b] $200,000 of life insurance took out $206,000 of excluded items. [r4] Adding [r4b] $20,000 of punitive damages [r5] and [r5b] $160,000 of guaranteed payments restored $180,000. [r6] Total income moved just $26,000, to [r6b] the corrected column. [tb] Scan [ti2] the full table. [t1] Total income drops to [t1b] the right column; [t2] adjustments drop to [t2b] just over $20,000. [t3] AGI drops [t3b] over $24,000, [t4] yet itemized deductions drop [t4b] over $30,000. [t5] So taxable income climbs [t5b] $6,137, to [t5c] $592,629. [op] [o1] AGI fell [o1b] on the left, [o2] while fixing the SALT override cut itemized deductions [o2b] even more, [o3] pushing [ti3] taxable income up [o3b] over $6,100. [tk] Never review a return [ti4] by totals alone. [k1] Opposite errors looked like [k1b] a small $26,000 drift. [k2] Trace [k2b] every line to its source form, [k3] and rerun [k3b] every AGI-driven floor and cap.

## Seven messages on one screen (recap)

```screen
# Clearing __@ti1 Form 1040 review messages__
recap
- @r1 :list-ordered: Top-down | Fix __@r1b* income & adj.__ to lock AGI
- @r2 :file-minus: Excluded | Muni interest to __@r2b* line 2a__; cut death benefit
- @r3 :gavel: Damages & K-1 | __@r3b* Punitive__ taxable; __@r3c* K-1 payments__ on E & SE
- @r4 :heart-pulse: HSA & IRA | Cut __@r4b=yellow* code W HSA__; check spouse IRA
- @r5 :landmark: SALT & floors | __@r5b* 30% phase-down__; rerun AGI floors
- @r6 :file-check: Valid zero | Leave __@r6b* right lines__ alone; add a note
```

Take six habits to every Form 1040 review when [ti1] clearing messages. [r1] Work top-down: fix [r1b] income and adjustments first so AGI is locked before deductions. [r2] Move tax-exempt municipal interest to [r2b] line 2a and cut excluded death benefits. [r3] Report [r3b] punitive damages on line 8z and put [r3c] guaranteed payments on both Schedule E and Schedule SE, updating half of self-employment tax. [r4] Never deduct [r4b] code W employer HSA money, and check IRA limits silently. [r5] Apply the [r5b] 30% SALT phase-down at high income and rerun every AGI floor. [r6] And when a $0 line is right, leave [r6b] it alone and document why.

## Where to go next (outro)

Every message is just a pointer back to the source documents, so fix the cause and never override the math. [links] The full chapter is free on cpabear.com, with both Form 1040 drafts to work on your own and practice questions. [next] In the next video, we follow one family's tax from income to refund, putting brackets, capital gains, the net investment tax, credits, and payments in order. [date] See you there.
