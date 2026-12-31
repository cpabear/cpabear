---
number: 12.9
title: Which line gets the tax
subtitle: Tax on continuing and discontinued operations, OCI, and an investee's earnings
bear: idea
voice: Rob
spoken: shine
strip: Continuing first | OCI and equity | Rate change trap | Investee earnings
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## Why one tax bill splits across lines (hook)

```screen
# Tax follows __@ti1 the item that caused it__
[left 38]
image tax-return 1:1 w=460
[right]
big @h1 Under ASC 740, // __@h1b* one year's tax__ rarely sits on one line
list plain
- @h2 Split tax across __@h2b the right lines__
- @h3 Watch the __@h3b* no-backward-tracing__ trap
- @h4 Tax an investee's __@h4b* undistributed earnings__
--- @homes
# Four homes for __@ti2 one year's tax__
cards h=165
- @c1 ![factory] __@c1b Continuing ops__ ;; Income tax // expense line
- @c2 ![handover] __@c2b Discontinued__ ;; Shown // net of tax
- @c3 ![four-investment-folders] __@c3b OCI__ ;; Other comprehensive // income
- @c4 ![error-correction-eraser] __@c4b Equity__ ;; Prior-period // fixes
```

When a firm files one tax return for the year, you might think it puts just one tax line on its statements. [h1] Under ASC 740, [h1b] one year's tax splits up so that tax [ti1] follows the exact item that made it. [h2] That puts tax right on [h2b] each line where a gain or loss sits. [h3] It also sets up a classic rate trap called [h3b] no backward tracing. [h4] And when you own part of another firm, its [h4b] kept earnings add a tax layer of their own. [homes] Here are [ti2] the four homes for one year's tax: [c1] [c1b] the core business, [c2] [c2b] a sold or closed unit, [c3] [c3b] other comprehensive income, or OCI, [c4] and [c4b] direct fixes to equity. [title] In this video, we'll see [order] why the core business goes first, split tax with [disc] a closed unit, send tax to [oci] OCI and equity, beat [noback] the rate-change trap, tax [investee] kept earnings at an investee, apply [drd] the dividend break, and check [foreign] the foreign rule.

## Always tax continuing operations first (order)

```screen
strip 1
# Interperiod versus __@ti1 intraperiod__
buckets h=175
- @b1 ![two-forms] Interperiod allocation
  - @b1b Spreads tax across // __@b1c* different years__
  - @b1d Creates deferred // tax assets and liabilities
- @b2 ![tax-return] Intraperiod allocation
  - @b2b Splits __@b2c* one year's tax__ // across statement lines
  - @b2d Tax follows the item
--- @rule
# The ordering rule: __@ti2 continuing operations go first__
list numbers
- @r1 Tax continuing operations alone ;; __@r1b* Include__ its permanent items
- @r2 Report that amount ;; As __@r2b Income tax expense__
- @r3 Allocate the remaining tax ;; To __@r3b discontinued ops, OCI, and equity__
--- @facts
# __@ti3 Panda Manufacturing Corp.__ in Year 1
[left 38]
image city-bond 1:1 w=460
[right]
big @f1 Enacted tax rate: __@f1b 21%__
list plain
- @f2 Pretax continuing income: __@f2b $800,000__ // (includes $40,000 muni bond interest)
- @f3 Pretax discontinued loss: __@f3b ($150,000)__
- @f4 No temporary differences here
--- @cmath
# Step 1: continuing operations __@ti4 standing alone__
bridge h=330 $
- @cm1 (start) Pretax // continuing | 800000
- @cm2 Municipal // bond interest | -40000
- @cm3 (total) Taxable // continuing | ((@cm3b=black 760000))
eq @cm4 $760,000 × 21% = | @cm5 ((@cm5b* $159,600))
strip done 1 @cm5 $159,600
```

First, split two close terms. [b1] Interperiod work spreads tax over [b1b] [b1c] many years, [b1d] making deferred tax lines. [b2] [ti1] Intraperiod work splits [b2b] [b2c] one year's tax over the lines on that year's page, [b2d] so tax follows each item. [rule] One rule sets the order: [ti2] the ongoing core goes first. [r1] Find tax on what stays by itself, [r1b] with its own tax-free items in. [r2] Put that sum on [r2b] the tax expense line. [r3] Then give what's left to [r3b] closed units, OCI, and equity. [facts] Let's walk through [ti3] Panda Manufacturing Corp. in Year 1 [f1] at a [f1b] 21% rate. [f2] Its ongoing shops made [f2b] $800,000 before tax, with $40,000 of tax-free city bond interest inside. [f3] A closed unit lost [f3b] $150,000 before tax, [f4] and there are no timing gaps here. [cmath] Start with what stays, [ti4] all on its own. [cm1] Take $800,000, [cm2] pull out the $40,000 of tax-free bond interest, [cm3] and taxable pay is [cm3b] $760,000. [cm4] At 21%, [cm5] tax expense is [cm5b] $159,600.

## Splitting tax with discontinued operations (disc)

```screen
# Step 2: the loss carries __@ti1 its own tax benefit__
[left 38]
image handover 1:1 w=460
[right]
table Discontinued division | Amount
- @d1 Pretax loss | ($150,000)
- @d2 Tax benefit (21%) | __@d2b* 31,500__
- @d3 (total) Loss, net of tax | ((@d3b* ($118,500)))
--- @stmt
# How the statement __@ti2 keeps both halves clean__
statement Panda Manufacturing Corp. ;; Income statement, Year 1 | Year 1
- @s1 Income from continuing ops before tax | $800,000
- @s2 __@s2b Income tax expense__ | (159,600)
- @s3 (total) Income from continuing operations | 640,400
- @s4 __@s4b Loss from discontinued ops__, net of $31,500 tax | (118,500)
- @s5 (double) __@s5b=arrow Net income__ | $521,900
--- @chk
# Both pieces still match __@ti3 the Year 1 tax return__
bridge h=340 $
- @k1 (start) Continuing // ops tax | 159600
- @k2 Discontinued // tax benefit | -31500
- @k3 (total) Year 1 // tax return | ((@k3b* 128100))
small @k4 Check: ($760,000 - $150,000) × 21% = $610,000 × 21% = $128,100.
--- @why
# Mixing them __@ti4=yellow hides the real tax rate__
stack max=159600 Continuing operations tax ($800,000 pretax)
- @w1 gray 159600 $159,600 ;; True continuing tax: __@w1b 20%__
stack max=159600
- @w2 green 128100 $128,100 ;; Mixed with loss: __@w2b=yellow* looks like 16%__
- @w3 (hatch) 31500 $31,500 ;; Discontinued benefit
--- @gain
# What if the closed division had __@ti5 a gain instead__?
bridge h=340 $
- @g1 (start) Pretax // gain | 100000
- @g2 Tax expense // at 21% | -21000
- @g3 (total) Gain, net // of tax | ((@g3b* 79000))
text @g4 Continuing tax expense stays at __@g4b $159,600__ either way
```

Next comes the closed unit. [d1] Its loss cuts Panda's tax bill by 21%, [d2] making [ti1] [d2b] a $31,500 tax break. [d3] After tax, that loss costs Panda [d3b] $118,500. [stmt] Look at how the page [ti2] keeps both halves clean. [s1] Core income is on top, [s2] [s2b] its own tax sits right under it, [s3] leaving $640,400 from the part that stays. [s4] Below that, [s4b] the closed unit sits net of its tax break, [s5] [s5b] taking net income to $521,900. [chk] Do both halves still foot to [ti3] the tax return? Yes. [k1] Tax on the core [k2] less the closed unit's tax break [k3] lands on [k3b] $128,100, [k4] the exact 21% owed on $610,000 of net taxable pay. [why] Why keep them apart? [w1] On its own, the core pays [w1b] 20% of pretax income. [w2] Dumping the whole bill up top makes the core [w2b] look like it pays 16%, [w3] [ti4] hiding a one-time tax break from a unit that's gone. [gain] What if that closed unit had [ti5] a gain instead? [g1] On a $100,000 gain, [g2] 21% tax takes off $21,000, [g3] so you show [g3b] $79,000 net below, [g4] and core tax expense stays [g4b] untouched on top.

## Tax inside OCI and direct equity (oci)

```screen
strip 2
# An AFS bond gain lands in __@ti1 other comprehensive income__
[left 38]
image four-investment-folders 1:1 w=460
[right]
big @o1 Available-for-sale (AFS) // debt securities
list plain
- @o2 Fair value rises __@o2b $60,000__ in Year 1
- @o3 Taxed when sold: __@o3b* $12,600__ // deferred tax liability (DTL)
- @o4 Charged to __@o4b* OCI__, never // __@o4c=yellow income tax expense__
--- @oje
# Recording __@ti2 the AFS gain and its deferred tax__
journal December 31, Year 1
- @j1 Dr __@j1b Fair value adjustment, AFS securities__ | 60,000
- @j2 Cr __@j2b Deferred tax liability__ | 12,600
- @j3 Cr __@j3b Unrealized holding gain, net of tax (OCI)__ | 47,400
strip done 2 @j3 $47,400 OCI
--- @ci
# On the statement of __@ti3 comprehensive income__
statement Panda Manufacturing Corp. ;; Comprehensive income, Year 1 | Year 1
- @c1 Net income | $521,900
- @c2 __@c2b AFS holding gain__, net of $12,600 tax (OCI) | 47,400
- @c3 (double) __@c3b=arrow Comprehensive income__ | $569,300
text @c4 Income tax expense stays __@c4b* untouched__ at $159,600
--- @opt
# Two ways to show __@ti4 tax inside OCI__
buckets h=175
- @p1 ![report] Net of tax
  - @p1b Show __@p1c $47,400__ on the line
  - @p1d Disclose $12,600 tax in // parentheses or notes
- @p2 ![ledger] Gross with tax line
  - @p2b Show $60,000 gain, then // __@p2c ($12,600)__ tax inside OCI
  - @p2d Same net __@p2e $47,400__ total
--- @eq
# Prior-period fixes carry tax __@ti5 straight to equity__
[left 38]
image error-correction-eraser 1:1 w=460
[right]
big @q1 Prior-period error: // __@q1b $50,000__ before tax
list plain
- @q2 Tax effect at 21%: __@q2b $10,500__
- @q3 Retained earnings moves // __@q3b* $39,500__ net of tax
- @q4 Year 1 tax expense // __@q4b=yellow never moves__
--- @eqbr
# How the error fix lands __@ti6 in retained earnings__
bridge h=340 $
- @e1 (start) Pretax prior // error fix | 50000
- @e2 Tax effect // at 21% | -10500
- @e3 (total) Net adjustment // to equity | ((@e3b* 39500))
text @e4 Tax follows the fix straight into __@e4b* retained earnings__
```

Now add [ti1] other comprehensive income, or OCI. [o1] Panda owns available-for-sale, or AFS, bonds. [o2] Their value goes up [o2b] $60,000 in Year 1. [o3] That gain gets taxed when sold, making [o3b] a $12,600 deferred tax liability, or DTL, at 21%. [o4] Since the gain sits in [o4b] OCI, its tax goes to OCI too, never [o4c] regular tax expense. [oje] Here's the entry for [ti2] the gain and its tax: [j1] debit [j1b] fair value adjustment $60,000, [j2] credit [j2b] deferred tax liability $12,600, [j3] credit [j3b] OCI gain for $47,400. [ci] On the [ti3] full statement, [c1] net income [c2] plus [c2b] the net AFS gain [c3] [c3b] reaches $569,300. [c4] Regular tax expense stays [c4b] untouched up top. [opt] GAAP lets you show [ti4] OCI tax two ways: [p1] put each line [p1b] [p1c] net of tax and [p1d] note the tax beside it, [p2] or list the full gain [p2b] with [p2c] a tax line right in OCI, [p2d] giving the same [p2e] net sum. [eq] Old error fixes work the same way. [q1] If Panda fixes a [q1b] $50,000 old error, [q2] its [q2b] $10,500 tax goes [ti5] straight to equity, [q3] shifting retained earnings by [q3b] $39,500 net, [q4] while this year's tax line [q4b] never moves. [eqbr] See how that lands [ti6] in equity: [e1] $50,000 pretax [e2] less $10,500 of tax [e3] leaves [e3b] $39,500, [e4] sent right into [e4b] retained earnings.

## The rate-change trap: no backward tracing (noback)

```screen
strip 3
# Year 2 brings __@ti1 a higher enacted tax rate__
[left 38]
image deferred-tax-rate-staircase 1:1 w=460
[right]
big @n1 New law enacted in Year 2: // __@n1b 21% to 25%__
list plain
- @n2 The $60,000 AFS gain still sits // in accumulated OCI (__@n2b AOCI__)
- @n3 Its DTL must climb from // $12,600 to __@n3b $15,000__
--- @nbm
# Remeasuring the DTL adds __@ti2 $2,400__
columns h=340 $
- @m1 gray At 21% // (Year 1) | ((@m1b=black 12600))
- @m2 green At 25% // (Year 2) | ((@m2b 15000))
eq @m3 $60,000 × (25% - 21%) = | @m4 ((@m4b* +$2,400))
--- @nbr
# GAAP prohibits __@ti3=yellow backward tracing__
buckets h=175
- @b1 ![four-investment-folders] Year 1 initial DTL ($12,600)
  - @b1b Recorded in __@b1c* OCI__ // with the AFS gain
- @b2 ![deferred-tax-rate-staircase] Year 2 rate change (+$2,400)
  - @b2b Recorded in __@b2c* continuing ops__ // income tax expense
  - @b2d __@b2e=yellow* Never__ traced back to OCI
strip done 3 @b2c Continuing ops
--- @nbje
# The Year 2 __@ti4 rate-change entry__
journal Year 2, date of enactment
- @j1 Dr __@j1b Income tax expense__ (continuing ops) | 2,400
- @j2 Cr __@j2b Deferred tax liability__ | 2,400
text @j3 Every enacted rate change hits __@j3b* continuing operations__
```

Now watch the exam's favorite twist on OCI tax. [n1] In Year 2, a new law lifts the rate from [n1b] [ti1] 21% to 25%. [n2] Panda still holds those AFS bonds, so the gain sits in accumulated OCI, or [n2b] AOCI. [n3] Now that DTL must grow to [n3b] $15,000. [nbm] See the size of the jump: [m1] [m1b] $12,600 at the old rate, [m2] [m2b] $15,000 at the new one. [m3] That four-point jump adds [m4] [m4b] [ti2] $2,400 to the DTL. [nbr] Where does the debit go? Not to OCI. Under GAAP, [ti3] backward tracing is banned. [b1] The first DTL went to [b1b] [b1c] OCI when the gain happened. [b2] Yet when a new law shifts the rate, the whole extra hit goes to [b2b] [b2c] core tax expense, [b2d] [b2e] never back into OCI. [nbje] Book [ti4] the entry on the day the law passes: [j1] debit [j1b] core income tax expense $2,400, [j2] credit [j2b] deferred tax liability $2,400. [j3] Every new tax law hits [j3b] the ongoing line.

## An investee's undistributed earnings (investee)

```screen
strip 4
# Now look at __@ti1 a 30% equity-method investee__
[left 38]
image stake 1:1 w=460
[right]
big @e1 Panda Manufacturing Corp. owns // __@e1b 30% of Koala Parts Inc.__
list plain
- @e2 Domestic company, __@e2b equity method__
- @e3 Year 1 net income: __@e3b $400,000__
- @e4 Year 1 dividends paid: __@e4b $100,000__
--- @gap
# Books count income; the return counts __@ti2 dividends__
buckets h=175
- @g1 ![ledger] On the books
  - @g1b 30% of $400,000 = __@g1c* $120,000__
  - @g1d Investment income now
- @g2 ![check] On the tax return
  - @g2b 30% of $100,000 = __@g2c* $30,000__
  - @g2d Cash dividends received
--- @und
# The $90,000 left inside is __@ti3 a temporary difference__
bridge h=340 $
- @u1 (start) Book share // of earnings | 120000
- @u2 Dividends // received now | -30000
- @u3 (total) Undistributed // earnings | ((@u3b* 90000))
--- @basis
# Why it creates __@ti4 a deferred tax liability__
[left 38]
image ledger 1:1 w=450
[right]
big @bs1 Book basis grows __@bs1b $90,000__ // above tax basis
list plain
- @bs2 Will be taxed when paid out // as __@bs2b future dividends__
- @bs3 Future taxable amount = // __@bs3b* a DTL__ under ASC 740
```

Now look at one more tax line in the core business: [ti1] a firm you partly own. [e1] Say Panda Manufacturing Corp. owns [e1b] 30% of Koala Parts Inc., [e2] a U.S. firm under [e2b] the equity method. [e3] In Year 1, Koala earned [e3b] $400,000 [e4] and paid [e4b] $100,000 in cash payouts. [gap] Here the books and the return part ways. [g1] On the books, Panda takes 30% of earnings: [g1b] [g1c] $120,000 [g1d] of book profit now. [g2] On the tax return, Panda counts only [ti2] cash dividends: [g2b] 30% of what Koala paid, or [g2c] $30,000. [g2d] [und] Find the gap left behind. [u1] $120,000 on the books [u2] less $30,000 paid out [u3] leaves [u3b] $90,000 still inside Koala, [ti3] a timing gap. [basis] Why does that make [ti4] a DTL? [bs1] Keeping that $90,000 inside lifts Panda's book basis [bs1b] $90,000 over tax basis. [bs2] It gets taxed when paid out as [bs2b] later dividends, [bs3] making [bs3b] a DTL under ASC 740.

## Applying the dividends-received deduction (drd)

```screen
# Most domestic dividends get __@ti1 the DRD__
table Corporate ownership | Dividends-received deduction (DRD) | Taxable share
- @t1 Under 20% | 50% DRD | 50% taxable
- @t2 20% to under 80% | __@t2b* 65% DRD__ | __@t2c* 35% taxable__
- @t3 80% or more | 100% DRD | 0% taxable
small @t4 Panda Manufacturing Corp. owns 30% of Koala Parts Inc., so the 65% DRD applies.
--- @bar
# Only __@ti2 35% of the $90,000__ will ever be taxed
stack max=90000 Undistributed earnings share: $90,000
- @s1 gray 58500 $58,500 ;; 65% DRD: __@s1b never taxed__
- @s2 green 31500 $31,500 ;; 35% taxable: __@s2b* $31,500__
eq @s3 $31,500 × 21% = | @s4 ((@s4b* $6,615)) DTL
strip done 4 @s4 $6,615 DTL
--- @cur
# Current tax on __@ti3 the $30,000 dividends received__
[left 38]
image check 1:1 w=450
[right]
big @c1 Cash dividends received: // __@c1b $30,000__
list plain
- @c2 65% DRD ($19,500) is a // __@c2b permanent difference__
- @c3 Taxable now: 35% = __@c3b $10,500__
- @c4 Current tax at 21%: __@c4b* $2,205__
--- @ije
# Recording Year 1 tax on __@ti4 Koala Parts Inc.__
journal December 31, Year 1
- @j1 Dr __@j1b Income tax expense__ | 8,820
- @j2 Cr __@j2b Income taxes payable__ | 2,205
- @j3 Cr __@j3b Deferred tax liability__ | 6,615
text @j4 Check: $120,000 × 35% × 21% = __@j4b* $8,820__ total tax
--- @itrap1
# Trap 1: __@ti5=yellow skipping the 65% DRD__
columns h=340 $
- @tr1 gray Without DRD // ($90,000 × 21%) | ((@tr1b=black 18900))
- @tr2 green With 65% DRD // ($31,500 × 21%) | ((@tr2b* 6615))
text @tr3 Only __@tr3b* 35%__ of future dividends will ever be taxed
--- @itrap2
# Two more traps __@ti6=yellow to avoid__
table Mistake | Wrong DTL | Why it fails
- @w2 Forget dividends paid | $8,820 | __@w2b=yellow* $30,000 taxed__ this year
- @w3 Use all $300,000 | $22,050 | __@w3b=yellow* Count only 30%__ share
```

Don't just tax all $90,000 at 21%, though. [t1] U.S. corporate dividends get [ti1] the dividends-received deduction, or DRD: 50% if you own under 20%, [t2] [t2b] 65% from 20% up to 80%, leaving [t2c] 35% taxed, [t3] and 100% at 80% or more. [t4] At 30%, Panda gets the 65% DRD. [bar] Split the $90,000 gap. [s1] 65% of it is [s1b] never taxed. [s2] Only [ti2] 35%, or [s2b] $31,500, gets taxed later. [s3] Multiply that by 21%, [s4] and the DTL is [s4b] $6,615. [cur] Now check [ti3] the $30,000 cash received this year. [c1] Out of [c1b] that cash, [c2] 65% is [c2b] never taxed. [c3] The taxed 35% is [c3b] $10,500, [c4] so tax owed now is [c4b] $2,205. [ije] Book both in [ti4] one Year 1 entry: [j1] debit [j1b] tax expense $8,820, [j2] credit [j2b] taxes payable $2,205, [j3] credit [j3b] deferred tax liability $6,615. [j4] Quick check: 35% of $120,000 at 21% gives [j4b] that exact total. [itrap1] Watch Trap 1: [ti5] leaving out the DRD [tr1] gives [tr1b] $18,900, almost triple [tr2] the real [tr2b] $6,615 DTL, [tr3] since only [tr3b] 35% is taxed. [itrap2] Skip [ti6] two more traps too: [w2] forgetting paid cash gives $8,820, [w2b] taxing $30,000 twice; [w3] and using all $300,000 [w3b] forgets Panda's 30% share.

## When can you skip the DTL? (foreign)

```screen
# The __@ti1 indefinite reversal__ exception is narrow
[left 38]
image globe 1:1 w=460
[right]
big @f1 Under ASC 740, skipping the DTL // applies __@f1b* only__ to:
list plain
- @f2 __@f2b* Foreign subsidiaries__
- @f3 __@f3b* Foreign corporate joint ventures__ // essentially permanent in duration
- @f4 Never an ordinary __@f4b=yellow* domestic investee__
--- @noex
# So Panda Manufacturing Corp. __@ti2=yellow must record $6,615__
fork
- @k1 Is Koala Parts Inc. a __@k1b foreign subsidiary__ // or foreign corporate joint venture? | @k1n No > __@k1x=yellow* Record the $6,615 DTL__
- @k2 (end) May skip DTL if earnings are // __@k2b reinvested indefinitely__
--- @compf
# Compare __@ti3 the two ownership cases__
buckets h=175
- @cf1 ![stake] Domestic 30% investee
  - @cf1b Record DTL on // __@cf1c* undistributed share__
  - @cf1d Apply any DRD
- @cf2 ![foreign-tax-baskets] Foreign subsidiary
  - @cf2b May skip DTL if // __@cf2c* reinvested indefinitely__
```

Can Panda skip that DTL if Koala plans to keep its cash forever? [ti1] [f1] Under ASC 740, the indefinite reversal rule fits [f1b] only [f2] [f2b] foreign subsidiaries [f3] and [f3b] long-term foreign corporate joint ventures. [f4] It never fits a [f4b] U.S. equity-method stake. [noex] Test Koala now. [k1] Is Koala Parts Inc. a [k1b] foreign subsidiary or foreign corporate joint venture? [k1n] No, it's a U.S. firm, so [k1x] Panda [ti2] must book that DTL. [k2] Only a foreign unit whose cash stays [k2b] abroad for good can skip it. [compf] Keep [ti3] both cases straight: [cf1] a U.S. 30% stake books a DTL on its [cf1b] [cf1c] kept share [cf1d] after the DRD; [cf2] only a foreign unit can skip it when profits stay [cf2b] [cf2c] reinvested for good.

## The whole thing on one screen (recap)

```screen
# Which line gets the tax, __@ti1 on one screen__
recap
- @r1 :list-ordered: Continuing ops first | @r1b Measure its tax __@z1* standing alone__
- @r2 :split: Discontinued ops | @r2b Reported below, __@z2* net of its own tax__
- @r3 :layers: OCI and equity | @r3b Tax __@z3* follows the item__ into OCI or equity
- @r4 :undo-2: Enacted rate change | @r4b __@z4=yellow* No backward tracing__: hits continuing ops
- @r5 :percent: Investee earnings | @r5b DTL on __@z5* undistributed share__ after DRD
- @r6 :globe: Indefinite reversal | @r6b __@z6* Foreign subs and JVs__ only, never domestic
```

Here it is [ti1] on one screen. [r1] Always tax the ongoing core first, [r1b] [z1] standing alone. [r2] Show sold or closed units below, [r2b] [z2] net of their own tax. [r3] For OCI and old error fixes, [r3b] tax [z3] follows the item straight to OCI or equity. [r4] When a tax law shifts the rate, [r4b] there's [z4] no backward tracing: the whole hit goes to the core line. [r5] For a 30% investee, [r5b] book a DTL on your [z5] kept share after any DRD. [r6] And the foreign rule covers [r6b] only [z6] foreign subs and joint ventures, never a U.S. stake.

## Where to go next (outro)

Ask which line caused the tax, and never trace a rate hike back to OCI, and this topic stays clean. [links] The full chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we'll schedule deferred taxes over three years when different enacted rates apply to each future year. [date] See you there.
