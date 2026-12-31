---
number: 11.9
title: Uneven rent, and a // right-of-use asset that loses value
subtitle: Why the asset and the liability drift apart, and what impairment changes
bear: fishing
voice: Rob
spoken: shine
strip: Rising rent | Accrued vs. prepaid | Impairment test | After impairment
links: Lease Accounting: the chapter, practice questions, and simulations
---

## When the asset and liability split apart (hook)

```screen
# Two balances that __@ti1 rarely stay equal__
[left 40]
image rou-asset-drift-scales 1:1 w=470
[right]
big @h1 Under ASC 842, operating lease balances // __@h1b* drift apart__ for two big reasons
list plain
- @h2 Uneven rent creates __@h2b accrued or prepaid rent__
- @h3 Impairment cuts __@h3b* only the right-of-use asset__
- @h4 And breaks __@h4b* the flat straight-line cost__
--- @co
# __@ti2 Grizzly Fitness Inc.__ faces both problems
cards h=220
- @c1 ![exercise-bike] __@c1b Neighborhood studio__ ;; 4-year rising rent
- @c2 ![closed-store] __@c2b Downtown gym__ ;; Closed at end of Year 2
```

When you first learn operating leases under ASC 842, [ti1] the asset and debt look like twins. [h1] In real life, they [h1b] drift apart for two big reasons. [h2] First, uneven rent puts [h2b] accrued or prepaid rent between them. [h3] Second, impairment writes down [h3b] only the right-of-use asset while leaving debt untouched, [h4] and breaking [h4b] the flat straight-line cost. [co] Let's follow [ti2] Grizzly Fitness Inc. through both. [c1] First, its [c1b] neighborhood studio has rising rent for four years. [c2] Second, its [c2b] downtown gym shuts its doors after Year 2. [title] In this video, we'll trace [rising] rising rent year by year, watch [drift] both balances drift apart and meet again, flip [prepaid] to front-loaded rent, run [trigger] the two-step impairment test, work out [after] post-impairment cost, and see [compare] the new shape of operating lease expense.

## Operating lease with rising rent (rising)

```screen
strip 1
# Rent steps up __@ti1 $10,000 every year__
[left 38]
image coins 1:1 w=460
[right]
big @a1 4-year operating lease, // __@a1b 6%__ borrowing rate
list plain
- @a2 Year 1: __@a2b $30,000__
- @a3 Year 2: __@a3b $40,000__
- @a4 Year 3: __@a4b $50,000__
- @a5 Year 4: __@a5b $60,000__
--- @pv
# On day one, __@ti2 both balances start at $153,408__
timeline 0..4 pad=0
- @pv year gray 0..1 Year 1
- @pv year gray 1..2 Year 2
- @pv year gray 2..3 Year 3
- @pv year gray 3..4 Year 4
- @p1 1 w=240 $30,000
- @p2 2 w=240 $40,000
- @p3 3 w=240 $50,000
- @p4 4 w=240 $60,000
eq @p5 Present value at 6% = | @p6 ((@p6b* $153,408))
small @p7 Payments due each December 31. No deal costs or incentives.
--- @sl
# Straight-line expense ignores __@ti3 the step-ups__
columns h=350 $
- (legend) gray Cash paid
- (legend) green Operating lease expense
- @s1 Year 1 | 30000 | 45000
- @s2 Year 2 | 40000 | 45000
- @s3 Year 3 | 50000 | 45000
- @s4 Year 4 | 60000 | 45000
eq @s5 $180,000 total ÷ 4 years = | @s6 ((@s6b* $45,000)) a year
strip done 1 @s6 $45,000
--- @int
# Year 1 liability: __@ti4 treated just like a loan__
eq @y1a $153,408 × 6% = | @y1b ((@y1c=black $9,204)) interest
eq @y2a $30,000 - $9,204 = | @y2b ((@y2c $20,796)) off liability
text @y2d The liability ends Year 1 at __@y2e $132,612__
--- @plug
# Year 1 ROU asset: __@ti5 the plug keeps cost flat__
eq @y3a $45,000 - $9,204 = | @y3b ((@y3c* $35,796)) ROU amort.
text @y4 Right-of-use (ROU) asset drops __@y4b $15,000 faster__ than debt
--- @je1
# The four-line __@ti6 Year 1 journal entry__
journal December 31, Year 1
- @j1 Dr __@j1b Lease expense__ | 45,000
- @j2 Dr __@j2b Lease liability__ | 20,796
- @j3 Cr __@j3b Right-of-use asset__ | 35,796
- @j4 Cr __@j4b Cash__ | 30,000
--- @free
# What if cash is __@ti7=yellow below interest__?
[left 38]
image calendar 1:1 w=450
[right]
big @fr1 Example: __@fr1b a rent-free year__ ($0 cash)
list plain
- @fr2 Interest still accrues on // __@fr2b the liability__
- @fr3 __@fr3b=yellow* Credit Lease liability__ // instead of debiting it
- @fr4 The debt __@fr4b grows__ during // the free year
```

Start with the neighborhood studio. [a1] Grizzly Fitness Inc. signs a four-year operating lease at a [a1b] 6% borrowing rate. [a2] Rent steps up [ti1] $10,000 every year: [a2b] $30,000 in Year 1, [a3] [a3b] $40,000 in Year 2, [a4] [a4b] $50,000 in Year 3, [a5] and [a5b] $60,000 in Year 4. [pv] Bring each check back to day one at 6%: [p1] one year out, [p2] two years out, [p3] three years out, [p4] and four years out. [p5] Add all four up, [p6] and [ti2] both balances start together at [p6b] $153,408, [p7] with checks paid each December 31. [sl] Operating lease cost ignores [ti3] those yearly step-ups. [s1] [s2] [s3] [s4] All four checks add up to $180,000. [s5] Split evenly over four years, [s6] cost stays flat at [s6b] $45,000 every year. [int] Now run Year 1: [y1a] the debt still works [ti4] just like a loan, so [y1b] 6% interest is [y1c] $9,204. [y2a] Out of $30,000 paid, [y2b] [y2c] $20,796 cuts the debt, [y2d] leaving [y2e] $132,612 at year-end. [plug] Next, find [ti5] the ROU asset plug. [y3a] Take $9,204 off the $45,000 cost, [y3b] giving [y3c] $35,796 of right-of-use, or ROU, amortization. [y4] So the asset falls [y4b] $15,000 faster than the debt. [je1] Here's [ti6] the four-line Year 1 entry: [j1] debit [j1b] lease expense $45,000, [j2] debit [j2b] lease liability $20,796, [j3] credit [j3b] right-of-use asset $35,796, [j4] and credit [j4b] cash $30,000. [free] One quick edge case: what if cash is [ti7] below interest, [fr1] like in [fr1b] a rent-free year? [fr2] Interest still builds on [fr2b] the debt, [fr3] so you [fr3b] credit lease liability instead, [fr4] and the debt [fr4b] actually grows that year.

## Watching the two balances drift apart (drift)

```screen
strip 2
# After Year 1, __@ti1 a $15,000 gap opens__
bridge h=380 $
- @b1 (start) Year 1 // lease liability | ((@b1b=black 132612))
- @b2 Accrued rent // ($45,000 - $30,000) | ((@b2b -15000))
- @b3 (total) Year 1 // ROU asset | ((@b3b* 117612))
--- @sched
# All four years of __@ti2 Grizzly Fitness Inc.__
table End of | Cash paid | Lease liability | ROU asset | Gap
- @t0 Start | - | $153,408 | $153,408 | $0
- @t1 Year 1 | $30,000 | 132,612 | 117,612 | __@t1b ($15,000)__
- @t2 Year 2 | __@t2a 40,000__ | 100,569 | 80,569 | ((@t2b* (20,000)))
- @t3 Year 3 | __@t3a 50,000__ | 56,603 | 41,603 | __@t3b (15,000)__
- @t4 (total) Year 4 | __@t4a $60,000__ | $0 | $0 | __@t4b $0__
--- @ch
# They drift apart, then __@ti3 meet back at zero__
chart h=490 x=0..4 y=0..160000:40000 $ xt="0 Start, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4"
- @c1 line dark 0,153408 1,132612 2,100569 3,56603 4,0 at=2.3,125000 to=1.8 ;; Lease liability
- @c2 line green 0,153408 1,117612 2,80569 3,41603 4,0 at=0.4,78000 to=1.5 ;; ROU asset
- @c3! span 2,82569 2,98569 dx=0
- @c3! note 0.25,22000 ;; Peak gap at Year 2: $20,000
- @c4! ring 4,0 w=40 h=40
--- @form
# The balance sheet __@ti4 shortcut formula__
[left 40]
image rou-asset-drift-scales 1:1 w=450
[right]
big @f1 ROU asset = Lease liability // __@f1b* plus prepaid, minus accrued__
list plain
- @f2 Cost ahead of cash = // __@f2b accrued rent__ (ROU lower)
- @f3 Cash ahead of cost = // __@f3b prepaid rent__ (ROU higher)
- @f4 Also adjust for unamortized // __@f4b deal costs and incentives__
```

Look at Year 1's ending balances. [b1] The debt ends at [b1b] $132,612. [b2] Cost ran ahead of cash by [b2b] $15,000 of accrued rent. [b3] Take that off, and the ROU asset sits at [b3b] $117,612, [ti1] $15,000 lower. [sched] Now trace [ti2] all four years. [t0] Both start equal on day one. [t1] Year 1 opens [t1b] a $15,000 gap. [t2] In Year 2, [t2a] $40,000 paid against $45,000 cost widens the gap to [t2b] $20,000. [t3] In Year 3, [t3a] $50,000 paid closes the gap back to [t3b] $15,000. [t4] And Year 4's [t4a] $60,000 check brings both to [t4b] zero. [ch] One chart tells the story. [c1] The dark debt runs on top, [c2] with the green ROU asset below. [c3] The gap peaks at $20,000 at Year 2, [c4] and both [ti3] meet back at zero in Year 4. [form] That gives you [ti4] a fast check: [f1] the ROU asset equals the debt [f1b] plus prepaid or minus accrued rent. [f2] Cost ahead of cash means [f2b] accrued rent and a lower ROU asset. [f3] Cash ahead of cost means [f3b] prepaid rent and a higher ROU asset, [f4] adjusted for unamortized [f4b] deal costs or incentives.

## Flip the payments: front-loaded rent (prepaid)

```screen
# What if rent __@ti1 starts high and steps down__?
[left 38]
image coins-down 1:1 w=460
[right]
big @q1 Same $180,000 total, // __@q1b reversed__
list plain
- @q2 Year 1: __@q2b $60,000__ down to Year 4: $30,000
- @q3 Day-one present value at 6%: __@q3b $158,451__
- @q4 Straight-line expense: still __@q4b $45,000__
--- @pr
# Now the ROU asset sits __@ti2 $15,000 above the liability__
bridge h=370 $
- @p1 (start) Year 1 // lease liability | ((@p1b=black 107958))
- @p2 Prepaid rent // ($60,000 - $45,000) | ((@p2b +15000))
- @p3 (total) Year 1 // ROU asset | ((@p3b* 122958))
small @p4 Interest = $9,507. Liability drops $50,493; ROU drops $35,493.
strip done 2 @p3 ROU > Liab
--- @prje
# Year 1 entry with __@ti3 front-loaded rent__
journal December 31, Year 1
- @k1 Dr __@k1b Lease expense__ | 45,000
- @k2 Dr __@k2b Lease liability__ | 50,493
- @k3 Cr __@k3b Right-of-use asset__ | 35,493
- @k4 Cr __@k4b Cash__ | 60,000
--- @both
# One rule works __@ti4 in both directions__
buckets h=180
- @r1 ![coins] Rising or free-first rent
  - @r1b Cost ahead of cash: __@r1c accrued rent__
  - @r1d ROU asset is __@r1e* below__ liability
- @r2 ![coins-down] Front-loaded rent
  - @r2b Cash ahead of cost: __@r2c prepaid rent__
  - @r2d ROU asset is __@r2e* above__ liability
```

Flip the checks. [q1] Keep the same $180,000 total, [q1b] turned around so rent [ti1] starts high and drops: [q2] [q2b] $60,000 in Year 1 down to $30,000 in Year 4. [q3] Earlier checks raise day-one value at 6% to [q3b] $158,451, [q4] while yearly cost stays [q4b] $45,000. [pr] [p4] Year 1 interest is $9,507, [p1] cutting the debt to [p1b] $107,958. [p2] Paying $15,000 ahead of cost builds [p2b] $15,000 of prepaid rent. [p3] Add that to the debt, and the ROU asset sits at [p3b] $122,958, [ti2] $15,000 above the debt. [prje] In [ti3] the Year 1 entry, [k1] debit [k1b] lease expense $45,000, [k2] debit [k2b] lease liability $50,493, [k3] credit [k3b] right-of-use asset $35,493, [k4] credit [k4b] cash $60,000. [both] Keep [ti4] both cases straight: [r1] rising or free-first rent builds [r1b] [r1c] accrued rent, putting the ROU asset [r1d] [r1e] below debt; [r2] front-loaded rent builds [r2b] [r2c] prepaid rent, putting the ROU asset [r2d] [r2e] above it.

## When an ROU asset loses value (trigger)

```screen
strip 3
# Grizzly Fitness Inc. closes __@ti1 its downtown gym__
[left 38]
image closed-store 1:1 w=460
[right]
big @d1 End of Year 2 of a // __@d1b 5-year operating lease__
list plain
- @d2 Three payments of __@d2b $50,000__ left (at 6%)
- @d3 Liability and ROU asset: __@d3b $133,651__ each
- @d4 Tested under __@d4b* ASC 360__ like PP&E
--- @steps
# The two-step test under __@ti2 ASC 360__
stairs
- @st1 Are undiscounted cash flows // __@st1b below carrying amount__? | @st1+1.2 No > No impairment
- @st2 Is fair value // __@st2b below carrying amount__? | @st2+1.2 No > No loss
- @st3 (end) __@st3b Write down__ // the ROU asset
--- @s1test
# Step 1: __@ti3 recoverability fails__
stack max=133651 Carrying amount of ROU asset: $133,651
- @k1 gray 110000 $110,000 ;; Undiscounted cash flows: __@k1b=yellow* falls short__
- @k2 (hatch) 23651 $23,651 ;; Shortfall: proceed to Step 2
--- @s2test
# Step 2: __@ti4 write down to fair value__
stack max=133651 Carrying amount: $133,651
- @k3 gray 72000 $72,000 ;; __@k3b Fair value__ of ROU asset
- @k4 green 61651 $61,651 ;; __@k4b* Impairment loss__
strip done 3 @k4 -$61,651
--- @je2
# The entry hits __@ti5 only the ROU asset__
journal December 31, Year 2
- @j1 Dr __@j1b Impairment loss__ | 61,651
- @j2 Cr __@j2b Right-of-use asset__ | 61,651
text @j3 Lease liability stays at __@j3b* $133,651__
--- @same
# Closing the gym __@ti6 never shrinks the debt__
[left 38]
image office 1:1 w=450
[right]
columns h=340 $
- @m1 green ROU asset // after write-down | ((@m1b 72000))
- @m2 gray Lease liability // unchanged | ((@m2b=black 133651))
text @m3 Grizzly Fitness Inc. still owes __@m3b every dollar of rent__
--- @norev
# Under GAAP, __@ti7=yellow never reverse the loss__
[left 38]
image failed-store 1:1 w=450
[right]
big @n1 Held-for-use ROU asset // under ASC 360
list plain
- @n2 Even if fair value rebounds // in Year 3, __@n2b=yellow* no write-up__
- @n3 $72,000 becomes __@n3b* the new cost basis__
```

Now look at the second reason the two balances split apart: impairment. [d1] At the end of Year 2 of a [d1b] five-year operating lease, Grizzly Fitness Inc. shuts down [ti1] its downtown gym because foot traffic fell off sharply. [d2] Three level yearly checks of [d2b] $50,000 remain at 6%, [d3] so both the debt and the ROU asset sit at [d3b] $133,651. [d4] Because an ROU asset is a long-lived asset, you test it under [d4b] ASC 360, the exact same rule used for buildings and gear. [steps] Recall [ti2] the two steps of that test. [st1] Step 1 asks whether undiscounted future cash flows sit [st1b] below the carrying amount. [st2] If they do, Step 2 checks whether fair value sits [st2b] below carrying amount, [st3] and if so, you [st3b] write the ROU asset down. [s1test] Check Step 1 first: [k1] expected sublease cash flows are only $110,000, [k1b] falling short of [k2] the $133,651 carrying amount, so [ti3] recoverability fails. [s2test] Move to Step 2: [k3] [k3b] fair value is only $72,000, [k4] leaving a [k4b] $61,651 impairment loss to [ti4] bring the ROU asset down to fair value. [je2] Record that entry on December 31, Year 2, hitting [ti5] only the asset: [j1] debit [j1b] impairment loss $61,651, [j2] credit [j2b] right-of-use asset $61,651. [j3] Notice the lease debt stays right at [j3b] $133,651. [same] Look at both balances right after the write-down: [m1] the ROU asset drops to [m1b] $72,000, [m2] while the debt still towers at [m2b] $133,651. [m3] Shutting a gym [ti6] never cancels what you owe: Grizzly still has to pay the landlord [m3b] every dollar of rent. [norev] And watch [n1] one strict GAAP rule: [n2] even if neighborhood rents bounce right back in Year 3, you [ti7] [n2b] never write an impaired ROU asset back up. [n3] That $72,000 becomes [n3b] the new cost basis from here on.

## Operating lease cost after impairment (after)

```screen
strip 4
# Impairment breaks __@ti1 the flat expense line__
buckets h=180
- @u1 ![calendar] Before impairment
  - @u1b One flat straight-line // lease cost
  - @u1c ROU amort. is __@u1d the plug__
- @u2 ![trend] After impairment
  - @u2b ROU amort. goes // __@u2c* straight-line__
  - @u2d Add __@u2e* interest on liability__
--- @y3
# Year 3 operating lease cost: __@ti2 two separate pieces__
bridge h=360 $
- @v1 (start) Straight-line ROU // ($72,000 ÷ 3) | ((@v1b 24000))
- @v2 Interest on liability // ($133,651 × 6%) | ((@v2b +8019))
- @v3 (total) Year 3 // lease cost | ((@v3b* 32019))
strip done 4 @v3 $32,019
--- @trap1
# Trap 1: __@ti3=yellow taking 6% of the $72,000 asset__
[left 38]
image office 1:1 w=450
[right]
big @w1 $24,000 + $4,320 = // __@w1b=yellow $28,320__ (wrong)
list plain
- @w2 Interest always accrues on // __@w2b* the $133,651 liability__
- @w3 Never on the __@w3b=yellow written-down asset__
--- @trap2
# Two more wrong answers __@ti4=yellow to skip__
table Mistake | Wrong cost | Why it fails
- @z1 Keep flat $50,000 | $50,000 | __@z1b=yellow* Impairment ends__ flat cost
- @z2 ROU amort. alone | $24,000 | __@z2b=yellow* Leaves out__ liability interest
--- @je3
# Recording __@ti5 Year 3 after impairment__
journal December 31, Year 3
- @j1 Dr __@j1b Lease expense__ | 32,019
- @j2 Dr __@j2b Lease liability__ | 41,981
- @j3 Cr __@j3b Right-of-use asset__ | 24,000
- @j4 Cr __@j4b Cash__ | 50,000
--- @bs3
# Downtown gym balances at __@ti6 end of Year 3__
[left 38]
image ledger 1:1 w=450
[right]
statement Grizzly Fitness Inc. ;; Balance sheet, Dec 31, Year 3 | Year 3
- @bs1 __@bs1b Operating lease ROU asset__ | $48,000
- @bs2 __@bs2b Operating lease liability__ | 91,670
text @bs3t ROU drops $24,000 straight-line; // debt drops __@bs3b $41,981__
--- @all3
# Years 3 through 5 __@ti7 step down each year__
table Year | ROU amort. | Interest (6%) | Lease cost | End liability
- @x1 Year 3 | $24,000 | $8,019 | ((@x1b $32,019)) | $91,670
- @x2 Year 4 | 24,000 | 5,500 | 29,500 | 47,170
- @x3 Year 5 | 24,000 | 2,830 | ((@x3b=black 26,830)) | 0
- @x4 (total) Total | $72,000 | $16,349 | __@x4b* $88,349__ | $0
```

Now see what impairment does to future expense. [u1] Before impairment, an operating lease gives you [u1b] one flat cost each year, [u1c] with ROU amortization serving as [u1d] the plug. [u2] Impairment [ti1] breaks that flat line for good. From that day on, [u2b] the smaller ROU asset amortizes [u2c] straight-line over what's left of the term, [u2d] and you add [u2e] interest on the unchanged debt. [y3] Work out [ti2] Year 3 cost for the gym. [v1] Split $72,000 over three years: [v1b] $24,000 of straight-line amortization. [v2] Take 6% of the $133,651 debt: [v2b] $8,019 of interest. [v3] Add both pieces, and Year 3 lease cost is [v3b] $32,019. [trap1] Watch out for [ti3] the top exam trap: [w1] taking 6% of the $72,000 asset gives [w1b] $28,320. [w2] That's wrong, because interest accrues on [w2b] the full debt you still owe, [w3] never on [w3b] the smaller asset. [trap2] Skip [ti4] two more traps too: [z1] keeping $50,000 flat [z1b] misses that impairment broke straight-line cost, [z2] and booking $24,000 alone [z2b] leaves out the interest piece. [je3] Record [ti5] Year 3: [j1] debit [j1b] lease expense $32,019, [j2] debit [j2b] lease liability $41,981, [j3] credit [j3b] right-of-use asset $24,000, [j4] credit [j4b] cash $50,000. [bs3] At [ti6] end of Year 3, [bs1] [bs1b] the ROU asset sits at $48,000 [bs2] and [bs2b] the debt sits at $91,670. [bs3t] The asset drops straight-line while debt drops [bs3b] $41,981. [all3] Look across [ti7] all three years: [x1] Year 3 costs [x1b] $32,019, [x2] Year 4 drops to $29,500 as interest falls to $5,500, [x3] and Year 5 drops to [x3b] $26,830, [x4] totaling [x4b] $88,349.

## The new shape of operating lease cost (compare)

```screen
# Now an operating lease __@ti1 acts like a finance lease__
columns h=360 $ stacked
- (legend) green ROU asset amortization
- (legend) gray Interest on the liability
- @c1 Year 3 | 24000 | 8019
- @c2 Year 4 | 24000 | 5500
- @c3 Year 5 | 24000 | 2830
text @c4 Flat amortization plus shrinking interest = __@c4b* front-loaded cost__
--- @tot5
# Total expense still equals __@ti2 total rent paid__
bridge h=360 $
- @g1 (start) Year 2 // impairment | 61651
- @g2 Years 3 to 5 // lease cost | +88349
- @g3 (total) Three years // of rent | ((@g3b* 150000))
--- @st
# Still __@ti3 one operating lease line__ on the statement
statement Grizzly Fitness Inc. ;; Downtown gym expense | Year 3 | Year 4 | Year 5
- @s1 __@s1b Operating lease cost__ | $32,019 | $29,500 | $26,830
text @s2 Same classification, one line, // __@s2b* just no longer flat__
```

Look at the new shape of cost on screen. [c1] In Year 3, [c2] Year 4, [c3] and Year 5, flat $24,000 green bars stack right under shrinking gray interest bars. [c4] Total cost is now [c4b] front-loaded, so an impaired operating lease [ti1] acts just like a finance lease. [tot5] Yet total expense over those three years still matches [ti2] every dollar of rent paid: [g1] $61,651 of impairment [g2] plus $88,349 of later lease cost [g3] equals [g3b] $150,000. [st] And its classification never changes: [s1] Grizzly still reports [s1b] [ti3] one operating lease cost line that steps down each year, [s2] [s2b] just no longer flat.

## The whole thing on one screen (recap)

```screen
# Why balances drift, and __@ti1 what impairment changes__
recap
- @r1 :trending-up: Rising rent | @r1b Expense stays __@z1* straight-line__; cash lags
- @r2 :scale: Accrued rent | @r2b ROU asset sits __@z2* below__ the lease liability
- @r3 :layers: Prepaid rent | @r3b ROU asset sits __@z3* above__ the lease liability
- @r4 :triangle-alert: Impairment (ASC 360) | @r4b Cuts __@z4* only the ROU asset__; debt stays
- @r5 :lock: No reversal | @r5b Under GAAP, __@z5=yellow* never written back up__
- @r6 :chart-column: Post-impairment cost | @r6b __@z6* Straight-line ROU__ plus liability interest
```

Here's the whole thing on one screen: why balances drift, and [ti1] what impairment changes. [r1] Rising rent keeps [r1b] expense [z1] straight-line even while cash lags behind. [r2] That accrued rent puts [r2b] the ROU asset [z2] below the lease debt. [r3] Front-loaded rent builds prepaid rent, [r3b] putting the ROU asset [z3] above the debt. [r4] Under ASC 360, impairment [r4b] writes down [z4] only the ROU asset while the debt stays put. [r5] Under GAAP, [r5b] you [z5] never reverse that loss later. [r6] And from that day on, [r6b] operating lease cost becomes [z6] straight-line ROU amortization plus interest on the unchanged liability.

## Where to go next (outro)

Whenever rent isn't level or a leased asset loses value, track the liability like a loan first and let the rules tell you what happens to the asset. [links] The full chapter is free on cpabear.com, along with practice questions and simulations on lease accounting. [next] In the next video, we'll cover short-term leases, leases under common control, and how the five-year maturity note ties straight back to the balance sheet. [date] See you there.
