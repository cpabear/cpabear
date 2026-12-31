---
number: 1.7
title: Fixing a wrong entry
subtitle: Repairing mistakes and spotting errors that cancel out
bear: checklist
voice: Rob
spoken: shine
strip: Adjust vs. correct | Three-step repair | Counterbalancing | When found
links: Adjusting Journal Entries: the chapter, practice questions, and a simulation
---

## Repairing mistakes in the ledger (hook)

```screen
# A correcting entry __@ti1 fixes an error__
[left 40]
image error-correction-eraser 1:1 w=480
[right]
list plain
- @h1 Move each account from __@h1b what was posted__ // to __@h1c what belongs there__
- @h2 Some missed adjustments __@h2b* cancel out__ // in the next year
- @h3 Others stay wrong on the balance sheet // __@h3b=yellow until fixed__
--- @when0
# __@ti2 When you catch it__ changes the repair
[left 38]
image refile 1:1 w=460
[right]
list plain
- @w1 Found __@w1b before Year 1 closes__: // fix Year 1 accounts directly
- @w2 Found __@w2b after Year 1 closes__: // adjust __@w2c* retained earnings__
- @w3 Found after statements issue: // apply __@w3b prior-period error rules__
```

Even careful accounting teams post to the wrong account, transpose digits, or skip an accrual. [ti1] A correcting entry fixes an error by [h1] moving accounts from [h1b] what was recorded to [h1c] what belongs there. [h2] When a mistake slips past year-end, some errors [h2b] cancel out next year, [h3] while others stay broken [h3b] until someone fixes them. [when0] [ti2] Timing decides the entry. [w1] Caught [w1b] before Year 1 closes, you repair Year 1 directly. [w2] Caught [w2b] after Year 1 closes, temporary accounts are gone, so the fix hits [w2c] retained earnings. [w3] Once statements issue, [w3b] prior-period error rules apply. [title] In this video, we'll [diff] separate adjusting from correcting entries, apply [method] a three-step repair method, [machine] pair a correction with missing depreciation, [accrual] trace counterbalancing accruals [deferral] and deferrals, [noncb] contrast errors that never cancel, and [when] see how discovery dates change the entry.

## Adjusting entries vs. correcting entries (diff)

```screen
strip 1
# Ask __@ti1 why__ the entry is being made
buckets h=160
- @a0 ![calendar] __@a0b* Adjusting entry__
  - @a1 Updates timing at period-end
  - @a2 __@a2b=yellow Never__ uses cash
  - @a3 One balance sheet + // one income account
- @c0 ![refile] __@c0b* Correcting entry__
  - @c1 Fixes an error anytime found
  - @c2 __@c2b May__ use cash
  - @c3 May touch two accounts // on one statement
--- @tst
# Spot __@ti2 the one adjusting entry__
table Year-end entry (debit / credit) | Purpose | Type
- @t1 Cash / Accounts receivable | Unposted check | @t1b Correcting
- @t2 __@t2b* Interest receivable / Interest income__ | December interest | @t2c __@t2c+0.2* Adjusting__
- @t3 Service revenue / Sales revenue | Misposted fees | @t3b Correcting
- @t4 Supplies / Utilities expense | Misposted purchase | @t4b __@t4c=yellow* Correcting__
--- @kod
strip done 1 @k3b 3 errors
# Kodiak Supply Corp. checks its __@ti3 Year 1 ledger__
[left 38]
image hardware-shop 1:1 w=460
[right]
list plain
- @k1 Sells tools and fasteners // to __@k1b local builders__
- @k2 Fiscal year ends __@k2b December 31__
- @k3 Before closing Year 1, it finds // __@k3b* three posting errors__
```

Ask [ti1] why an entry is made. [a0] An [a0b] adjusting entry [a1] updates timing at period-end. [a2] It [a2b] never touches cash, [a3] and always pairs one balance sheet account with one income statement account. [c0] A [c0b] correcting entry [c1] fixes a mistake anytime found, [c2] [c2b] may involve cash, [c3] and may hit two accounts on the same statement. [tst] Spot [ti2] the one adjusting entry here. [t1] Debiting cash and crediting receivables for an unposted customer check? [t1b] Uses cash and fixes an omission: correcting. [t2] Debiting [t2b] interest receivable and crediting interest income for December? [t2c] Pure timing, no cash: adjusting. [t3] Moving fees from sales to service revenue? [t3b] Two income accounts: correcting. [t4] Moving supplies out of utilities expense? Same shape as an adjustment, yet [t4b] still [t4c] correcting because it fixes a misposting. [kod] Now review the [ti3] Year 1 ledger at Kodiak Supply Corp., selling tools to [k1] [k1b] local builders. [k2] Its year ends [k2b] December 31, [k3] and it spots [k3b] three errors before closing.

## The three-step repair method (method)

```screen
strip 2
# Follow __@ti1 three steps__ for any repair
cards h=190
- @m1 :file-x-2: __@m1b Wrong entry__ ;; What was posted
- @m2 :file-check-2: __@m2b Right entry__ ;; What belongs there
- @m3 :arrow-left-right: __@m3b* Bridge entry__ ;; Cancel wrong, add right
--- @ex1a
# Error 1: a __@ti2 $4,500 customer payment__ on account
table Error 1: $4,500 customer payment | Wrong entry | Right entry
- @e1 Debit | Cash $4,500 | @e3 Cash $4,500
- @e2 Credit | __@e2b=yellow Sales revenue__ $4,500 | @e4 __@e4b* Accounts receivable__ $4,500
text @e5 Cash is already right: __@e5b leave Cash alone__
--- @ex1b
# The repair clears __@ti3 the wrong credit__
journal Correcting entry, December 31, Year 1
- @f1 Dr __@f1b Sales revenue__ | ((@f1c 4,500))
- @f2 Cr __@f2b* Accounts receivable__ | ((@f2c 4,500))
--- @two
# Two valid ways to __@ti6 post any repair__
buckets h=160
- @u0 ![pen-change] __@u0b* Direct net entry__
  - @u1 One clean journal entry
  - @u2 Leaves right accounts untouched
- @v0 ![refile] __@v0b Reverse, then re-post__
  - @v1 Entry 1 flips the wrong entry
  - @v2 Entry 2 posts the right entry
text @v3 Both leave the __@v3b exact same ledger balances__
--- @ex2
# Error 2: wrong account __@ti4 and transposed digits__
[left 38]
image receipts 1:1 w=440
[right]
list plain
- @r1 Paid __@r1b $3,200 cash__ for office supplies
- @r2 Posted __@r2b=yellow $2,300__ to utilities expense // and Cash
- @r3 Cash is credited __@r3b $900 too little__
--- @ex2b
strip done 2 @g4b $3,200
# This repair __@ti5 includes Cash__
journal Correcting entry, December 31, Year 1
- @g1 Dr __@g1b* Supplies__ | ((@g1c 3,200))
- @g2 Cr __@g2b Utilities expense__ | ((@g2c=black 2,300))
- @g3 Cr __@g3b Cash__ | ((@g3c 900))
text @g4 Debits equal credits at __@g4b $3,200__
```

Use [ti1] three steps for every repair. [m1] First, write the [m1b] wrong entry posted. [m2] Second, write the [m2b] right entry needed. [m3] Third, build the [m3b] bridge entry that turns wrong into right. [ex1a] Error 1: a customer paid [ti2] $4,500 on account. [e1] The clerk debited cash $4,500, [e2] but credited [e2b] sales revenue by mistake. [e3] The right entry debits cash $4,500 [e4] and credits [e4b] accounts receivable. [e5] Cash is already right, so [e5b] leave cash alone. [ex1b] Clear [ti3] the wrong credit: [f1] debit [f1b] sales revenue [f1c] $4,500, [f2] credit [f2b] accounts receivable [f2c] $4,500. [two] Notice there are two valid ways to [ti6] post any repair. [u0] The [u0b] direct net entry [u1] fixes everything in one shot [u2] and leaves correct accounts alone. [v0] Or you can [v0b] reverse and re-post: [v1] first flip the wrong entry completely, [v2] then enter the right one. [v3] Both methods leave [v3b] identical final ledger balances, though exams usually ask for the single net entry. [ex2] Error 2 mixes a wrong account [ti4] and transposed digits. [r1] Kodiak paid [r1b] $3,200 cash for supplies, [r2] but posted [r2b] $2,300 to utilities expense and cash. [r3] Cash needs another [r3b] $900 credit. [ex2b] So this repair [ti5] includes cash: [g1] debit [g1b] supplies [g1c] $3,200, [g2] credit [g2b] utilities expense [g2c] $2,300, [g3] and credit [g3b] cash [g3c] $900. [g4] Both sides balance at [g4b] $3,200.

## Fixing an asset and its depreciation (machine)

```screen
# Error 3: a __@ti1 $24,000 machine__ expensed as repairs
[left 38]
image factory-machine 1:1 w=440
[right]
list plain
- @p1 Placed in service __@p1b July 1, Year 1__
- @p2 Straight-line, __@p2b 4 years__, // __@p2c $4,000__ salvage value
- @p3 Clerk debited __@p3b=yellow Repairs expense__ // for all $24,000
--- @mfix
# First, move the machine __@ti2 out of repairs expense__
journal Correcting entry, December 31, Year 1
- @q1 Dr __@q1b* Machinery__ | ((@q1c 24,000))
- @q2 Cr __@q2b Repairs expense__ | ((@q2c 24,000))
text @q3 Moving the cost is __@q3b=yellow only half the job__
--- @mdep
# Second, record __@ti3 six months__ of depreciation
eq @d1 ($24,000 - $4,000) ÷ 4 = $5,000 a year | @d2 × 6/12 = ((@d3 **$2,500**))
journal Adjusting entry, December 31, Year 1
- @d4 Dr __@d4b Depreciation expense__ | 2,500
- @d5 Cr __@d5b* Accumulated depreciation__ | 2,500
--- @mbrg
# Together, Year 1 pretax income rises __@ti4 $21,500__
bridge h=360 $
- @b1 (start) Before fixing | 0
- @b2 Remove repairs // expense | +24,000
- @b3 Six months // depreciation | -2,500
- @b4 (total) Net rise in // Year 1 income | 21,500
text @b5 Avoid stopping at __@b5b=yellow $24,000__ or taking __@b5c=yellow $5,000__
```

Error 3 pairs a correcting entry with a missing adjustment. [p1] On [p1b] July 1, Year 1, Kodiak bought a [ti1] $24,000 machine, [p2] depreciated straight-line over [p2b] four years with a [p2c] $4,000 salvage value. [p3] The clerk expensed all $24,000 to [p3b] repairs expense. [mfix] First, move it [ti2] out of repairs expense: [q1] debit [q1b] machinery [q1c] $24,000, [q2] credit [q2b] repairs expense [q2c] $24,000. [q3] Yet [q3b] that's only half the job. [mdep] Second, record [ti3] six months of depreciation, July through December. [d1] Take $24,000 minus $4,000 salvage, divided by four years, for $5,000 a year. [d2] Times six twelfths [d3] equals $2,500. [d4] Debit [d4b] depreciation expense $2,500, [d5] credit [d5b] accumulated depreciation $2,500. [mbrg] Check the combined effect on Year 1 pretax income. [b1] From zero, [b2] removing repairs adds $24,000, [b3] and depreciation subtracts $2,500. [b4] Pretax income rises [ti4] $21,500. [b5] Don't stop at [b5b] $24,000 or subtract a full year of [b5c] $5,000.

## Counterbalancing error: a missed accrual (accrual)

```screen
strip 3
# Some missed entries __@ti1 reverse themselves__ in Year 2
[left 38]
image dominoes 1:1 w=440
[right]
list plain
- @c1 A __@c1b* counterbalancing error__ misstates // Year 1 in one direction
- @c2 Year 2 moves __@c2b the opposite way__ // by the exact same amount
- @c3 End of Year 2 retained earnings // are __@c3b* back on track__
--- @tim
# Kodiak Supply Corp. misses __@ti2 $9,000 of interest__
timeline -0.5..6.5 pad=0
- @t0 year gray -0.5..3 Year 1
- @t2 year gray 3..6.5 Year 2
- @t1 3 ^ w=320 December 31 ;; Missed $9,000 accrual
- @t2 4.4 w=360 January 10 ;; Paid $9,000 and // debited Interest expense
- @t3 6 ^ w=320 December 31 ;; Accrued correctly
--- @col
# Year 1 is __@ti3 too high__, and Year 2 is __@ti4 too low__
columns h=250 $
- (legend) gray Should be
- (legend) green Reported with error
- @y1 Year 1 pretax income | 80,000 | @y1b 89,000
- @y2 Year 2 pretax income | 95,000 | @y2b 86,000
text @y3 Two-year total is __@y3b* $175,000__ either way
--- @tab
# Check __@ti5 every statement__ at both year-ends
table Missed $9,000 interest accrual | Year 1 | Year 2
- @s1 Net income | Overstated $9,000 | @s1b __@s1c=yellow* Understated $9,000__
- @s2 Retained earnings, Dec 31 | Overstated $9,000 | @s2b __@s2c* Correct__
- @s3 Interest payable, Dec 31 | Understated $9,000 | @s3b __@s3c* Correct__
```

Now suppose an error is not caught before Year 1 closes. [c1] A [c1b] counterbalancing error misstates Year 1 one way, [c2] then [ti1] reverses itself in Year 2 [c2b] the opposite way for the same amount. [c3] By December 31, Year 2, retained earnings are [c3b] back on track. [tim] Watch Kodiak miss [ti2] $9,000 of bank interest. [t0] At the end of Year 1, [t1] it skips the December 31 accrual. [t2] On January 10, Year 2, it pays the $9,000 and expenses all of it in Year 2. [t3] On December 31, Year 2, it accrues Year 2 interest correctly. [col] Look at pretax income, ignoring tax. [y1] Year 1 should be $80,000, [y1b] but shows [ti3] too high at $89,000. [y2] Year 2 should be $95,000, [y2b] but shows [ti4] too low at $86,000. [y3] The two-year total is [y3b] $175,000 either way. [tab] Read [ti5] every line of the summary. [s1] Net income is overstated $9,000 in Year 1, [s1b] then [s1c] understated $9,000 in Year 2. [s2] Year 1 retained earnings are overstated $9,000, [s2b] then Year 2 retained earnings are [s2c] correct. [s3] Year 1 interest payable is understated $9,000, [s3b] then Year 2 payable is [s3c] correct.

## Counterbalancing deferrals, both ways (deferral)

```screen
# Missed prepaid expense: __@ti1 same two-year flip__
[left 38]
image insurance 1:1 w=440
[right]
list plain
- @i1 Paid __@i1b $16,000__ on July 1, Year 1 // for 12 months of insurance
- @i2 Skipped __@i2b $8,000__ Year 1 expense // on December 31, Year 1
- @i3 Policy ends in Year 2, so all // __@i3b $16,000__ hits Year 2
--- @rev
# Flipped recording: __@ti2 unearned revenue__
[left 38]
image calendar 1:1 w=440
[right]
list plain
- @u1 Collected __@u1b $12,000__ on Nov 1, Year 1 // for 6 months of service
- @u2 Credited __@u2b=yellow Service revenue__ directly; // skipped Dec 31 adjustment
- @u3 Year 1 revenue __@u3b $8,000 too high__; // Year 2 __@u3c $8,000 too low__
--- @jrev
# The adjustment that __@ti3 was missed__
journal December 31, Year 1 (missed)
- @j1 Dr __@j1b Service revenue__ | ((@j1c 8,000))
- @j2 Cr __@j2b* Unearned revenue__ | ((@j2c 8,000))
text @j3 Year 1 liabilities are __@j3b=yellow $8,000 too low__; // Year 2 earns $8,000 with zero recorded
--- @tre
# Both errors cancel inside __@ti4 retained earnings__
tacct Retained earnings effect (unearned revenue error)
- @e1 left Year 2 understatement | ((@e1b=black 8,000))
- @e2 right Year 1 overstatement | ((@e2b=black 8,000))
- @e3 right (total) Net error at Dec 31, Year 2 | ((@e3b $0))
```

Short-term deferrals counterbalance the same way. [i1] Suppose Kodiak paid [i1b] $16,000 on July 1, Year 1 for one-year insurance and debited prepaid insurance. [i2] Skip the [i2b] $8,000 Year 1 expense, and Year 1 income is $8,000 too high. [i3] When the policy ends in Year 2, [i3b] all $16,000 hits Year 2 expense, causing the [ti1] same two-year flip. [rev] Now check the reverse recording with [ti2] unearned revenue. [u1] On November 1, Year 1, Kodiak collects [u1b] $12,000 for six months of service [u2] and credits [u2b] service revenue directly. Only $4,000 is earned in Year 1. [u3] Skip the adjustment, and Year 1 revenue is [u3b] $8,000 too high, while Year 2 revenue is [u3c] $8,000 too low. [jrev] Here is the entry that [ti3] was missed on December 31: [j1] debit [j1b] service revenue [j1c] $8,000, [j2] credit [j2b] unearned revenue [j2c] $8,000. [j3] Without it, Year 1 liabilities are [j3b] $8,000 too low. [tre] Check the effect inside [ti4] retained earnings: [e2] Year 1 puts [e2b] $8,000 too much on the right, [e1] Year 2 puts [e1b] $8,000 too little on the left, [e3] and the net error at December 31, Year 2 is [e3b] zero.

## Errors that do not cancel out (noncb)

```screen
# Missed depreciation __@ti1=yellow never fixes itself__
[left 38]
image forgotten-tool 1:1 w=440
[right]
list plain
- @n1 Suppose Kodiak Supply Corp. skips // __@n1b $5,000__ of Year 1 depreciation
- @n2 Year 2 posts only __@n2b Year 2's__ // normal $5,000 depreciation
- @n3 Nothing in Year 2 brings back // __@n3b=yellow* Year 1's missed $5,000__
--- @ntab
# The balance sheet stays wrong __@ti2 year after year__
table Missed $5,000 Year 1 depreciation | Year 1 | Year 2 | Year 3
- @x1 Net income | Over $5,000 | @x1b Correct | @x1c Correct
- @x2 Accum. depreciation | Under $5,000 | @x2b __@x2c=yellow* Under $5,000__ | @x2d Under $5,000
- @x3 Retained earnings, Dec 31 | Over $5,000 | @x3b __@x3c=yellow* Over $5,000__ | @x3d Over $5,000
--- @nfix
# Fixing missed Year 1 depreciation in __@ti4 Year 2__
journal Correcting entry in Year 2 (ignoring tax)
- @k1 Dr __@k1b* Retained earnings__ | ((@k1c 5,000))
- @k2 Cr __@k2b* Accumulated depreciation__ | ((@k2c 5,000))
text @k3 Year 2 depreciation expense is __@k3b untouched__
--- @comp
# Compare __@ti3 the two kinds__ of errors
buckets h=155
- @b0 ![dominoes] __@b0b* Counterbalancing__
  - @b1 Missed short-term accruals
  - @b2 Missed one-year deferrals
  - @b3 Self-corrects by end of Year 2
- @e0 ![forgotten-tool] __@e0b* Non-counterbalancing__
  - @e1 Missed depreciation
  - @e2 Asset expensed by mistake
  - @e3 Stays wrong until fixed or retired
```

Not every error cancels out. [n1] Suppose Kodiak skips [n1b] $5,000 of Year 1 depreciation. [n2] Year 2 records only [n2b] Year 2's normal $5,000. [n3] Nothing in Year 2 brings back [n3b] Year 1's $5,000, so depreciation [ti1] never fixes itself. [ntab] Watch it linger [ti2] year after year. [x1] Year 1 net income is overstated $5,000, [x1b] while Year 2 [x1c] and Year 3 income are right. [x2] Yet accumulated depreciation stays [x2b] [x2c] understated $5,000 in Year 2 [x2d] and Year 3, [x3] and retained earnings stay [x3b] [x3c] overstated $5,000 in Year 2 [x3d] and Year 3 until repaired or retired. [nfix] If Kodiak finds that missed Year 1 depreciation in [ti4] Year 2, [k1] it debits [k1b] retained earnings [k1c] $5,000 [k2] and credits [k2b] accumulated depreciation [k2c] $5,000. [k3] Year 2 depreciation expense stays [k3b] completely untouched. [comp] Compare [ti3] both types. [b0] [b0b] Counterbalancing errors cover [b1] short-term accruals and [b2] one-year deferrals; [b3] retained earnings self-correct by end of Year 2. [e0] [e0b] Non-counterbalancing errors include [e1] missed depreciation and [e2] expensing long-lived assets; [e3] the balance sheet stays broken until corrected or retired.

## Discovery date decides the entry (when)

```screen
strip 4
# Same $9,000 accrual, __@ti1 three discovery dates__
stairs
- @w1 Is __@w1b Year 1__ // already closed? | @w1y No > Fix Year 1
- @w2 Is __@w2b Year 2__ // already closed? | @w2y No > Dr RE, Cr Exp.
- @w3 (end) Found in __@w3b Year 3__: // no entry
--- @y2fix
# Found in Year 2: __@ti2 Year 1 is already closed__
journal Correcting entry during Year 2 (ignoring tax)
- @z1 Dr __@z1b* Retained earnings__ | ((@z1c 9,000))
- @z2 Cr __@z2b Interest expense__ | ((@z2c 9,000))
text @z3 Fixes Year 1's overstatement in RE // and cuts __@z3b Year 2's overstated expense__
--- @taxn
# Remember __@ti4 income taxes__ on prior-period fixes
[left 38]
image tax-return 1:1 w=440
[right]
list plain
- @tx1 If a problem gives a __@tx1b tax rate__, // adjust retained earnings __@tx1c* net of tax__
- @tx2 Example: $9,000 at 25% tax = // __@tx2b $6,750__ retained earnings // plus __@tx2c $2,250__ tax adjustment
--- @y3fix
strip done 4 @v3b No entry
# Found in Year 3: __@ti3 books have self-corrected__
[left 38]
image audit 1:1 w=440
[right]
list plain
- @v1 Start of Year 3 retained earnings // are __@v1b already right__
- @v2 So __@v2b* no journal entry__ is needed // for Year 3 balances
- @v3 If Year 1 or Year 2 statements show // alongside Year 3, __@v3b=yellow* restate them__
```

Finally, for a counterbalancing error, the entry depends on [ti1] when you find it. Go back to the $9,000 missed Year 1 interest accrual. [w1] First, ask if [w1b] Year 1 is already closed. [w1y] If not, post the normal Year 1 accrual. [w2] If Year 1 is closed, ask if [w2b] Year 2 is already closed. [w2y] If not, debit retained earnings and credit interest expense. [w3] If both years are closed, you are in [w3b] Year 3, and no entry is needed for Year 3 balances. [y2fix] Check the Year 2 entry ignoring tax, because [ti2] Year 1 is closed. [z1] Debit [z1b] retained earnings [z1c] $9,000 to remove Year 1's overstatement. [z2] Credit [z2b] interest expense [z2c] $9,000 to cut [z3] [z3b] Year 2's overstated expense. [taxn] Watch one detail about [ti4] income taxes. [tx1] Whenever a problem gives a [tx1b] tax rate, prior-period adjustments hit retained earnings [tx1c] net of tax. [tx2] At 25%, a $9,000 prior-year error adjusts retained earnings by [tx2b] $6,750 and income taxes by [tx2c] $2,250. [y3fix] By Year 3, [ti3] the books have self-corrected. [v1] Beginning retained earnings are [v1b] already right, [v2] so [v2b] no journal entry hits Year 3. [v3] Still, if comparative Year 1 or Year 2 income statements appear beside Year 3, [v3b] restate those prior years so readers see accurate trends.

## The whole thing on one screen (recap)

```screen
# Fixing a wrong entry, on one screen
recap
- @r1 :eraser: Adjust vs. correct | @r1 Adjusting updates timing; correcting __@rr1* fixes errors__
- @r2 :list-ordered: Three-step repair | @r2 Wrong entry, right entry, __@rr2* bridge between__
- @r3 :cog: Misposted asset | @r3 Reclassify asset, __@rr3* plus depreciation__
- @r4 :repeat: Counterbalancing | @r4 Flips in Year 2; RE __@rr4* self-corrects__
- @r5 :triangle-alert: Non-counterbalancing | @r5 Stays wrong __@rr5* until fixed or retired__
- @r6 :calendar-clock: Discovery date | @r6 Year 2 hits __@rr6* RE__; Year 3 needs no entry
```

Here it is on one screen. [r1] Adjusting updates timing without cash; correcting [rr1] fixes errors and may use cash. [r2] Repair in three steps: wrong entry, right entry, [rr2] bridge between them. [r3] For a misposted asset, reclassify it [rr3] and record missing depreciation. [r4] Counterbalancing errors flip in Year 2 so retained earnings [rr4] self-correct. [r5] Non-counterbalancing errors like depreciation stay wrong [rr5] until fixed or retired. [r6] And catching a counterbalancing error in Year 2 adjusts [rr6] retained earnings, while Year 3 needs no entry.

## Where to go next (outro)

That's fixing a wrong entry. [links] The full Adjusting Journal Entries chapter, practice questions, and simulation are free on cpabear.com. [next] In the next video, we'll take one trial balance, make every year-end adjustment, and build all five financial statements so every page ties together. [date] See you there.
