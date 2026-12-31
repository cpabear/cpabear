---
number: 10.9
title: Auditing depreciation // and impairment
subtitle: Recalculate, question the useful lives, and test management's cash flows
bear: coins
voice: Rob
spoken: shine
links: Auditing Property, Plant, and Equipment: the chapter, practice questions, and simulations
---

## Why estimates drive both accounts (hook)

```screen
# Both turn long-lived assets __@ti1 into expense__
[left 38]
image wood-carver 1:1 w=480
[right]
big Two estimates on property and equipment
list numbers
- @h1 __@h1b* Depreciation__: spreads cost // across useful life
- @h2 __@h2b* Impairment__: writes an asset down // when value drops
--- @ko
# Meet __@ti2 Kodiak Mills Corp.__
[left 38]
image factory 1:1 w=480
[right]
big @ko Kodiak Mills Corp. ;; Year 2 audit by Bear Partners LLP
list plain
- @k1 Equipment cost, Jan 1: __@k1b $5,400,000__
- @k2 Delivery trucks sold at __@k2b repeated gains__
- @k3 One packaging line has __@k3b=yellow falling demand__
--- @why
# Why auditors look __@ti3 past the math__
[left 38]
image tilted-scale 1:1 w=460
[right]
big @w0 Both balances rely on __@w0b* management's estimates__
list plain
- @w1 Longer lives __@w1b lower__ depreciation expense
- @w2 Rosy cash flows __@w2b=yellow hide__ impairment losses
- @w3 You test both __@w3b* arithmetic and assumptions__
```

Depreciation and impairment do the same basic job: they [ti1] turn long-lived assets into expense. [h1] [h1b] Depreciation spreads cost over an asset's useful life. [h2] [h2b] Impairment writes an asset down when its value drops below carrying amount. [ko] We'll audit both at [ti2] Kodiak Mills Corp. in its Year 2 audit by Bear Partners. [k1] Kodiak starts Year 2 with [k1b] $5,400,000 of equipment, [k2] sells old delivery trucks at [k2b] repeated gains, [k3] and runs one packaging line facing [k3b] falling demand. [why] Notice why auditors look [ti3] past the math. [w0] Both accounts rest on [w0b] management's estimates. [w1] Stretching useful lives [w1b] lowers depreciation, [w2] and optimistic cash flows can [w2b] hide an impairment loss. [w3] So you test both [w3b] arithmetic and assumptions. [title] In this video, we'll [recalc] recalculate depreciation and test the rollforward, then see [lives] what disposal gains reveal about useful lives and prospective changes. Next, we'll spot [signs] impairment indicators, walk through [test] the two-step impairment test, [check] challenge forecasts, and review disclosures.

## Recalculating depreciation (recalc)

```screen
# Start with __@ti1 one machine's arithmetic__
[left 38]
image ledger 1:1 w=460
[right]
big @m0 Cutting machine, straight-line
table tight Asset detail | Amount
- @m1 Cost | $200,000
- @m2 Salvage value | 20,000
- @m3 Useful life | 10 years
eq @m4 ($200,000 - $20,000) ÷ 10 | @m5 = ((@m5b $18,000))
--- @pol
# Check __@ti2 three things__ on every sample item
cards h=190
- @p1 :calculator: __@p1b* Arithmetic__ ;; Recalculate expense // from cost and life
- @p2 :repeat: __@p2b* Consistency__ ;; Same method and life // as prior years
- @p3 :wrench: __@p3b* Actual use__ ;; Useful life still fits // how it operates
--- @cls
# Now expect __@ti3 a whole equipment class__
[left 36]
image machine-tags 1:1 w=440
[right]
big @c0 Kodiak Mills Corp. equipment, Year 2
table tight 10-year straight-line, no salvage | Amount
- @c1 Jan 1 cost | $5,400,000
- @c2 Fully depreciated, still in use | __@c2b=yellow* (400,000)__
- (total) @c3 Active beginning base | $5,000,000
- @c4 Added July 1, Year 2 | __@c4b $1,200,000__
--- @exp
# Two adjustments make __@ti4 the expectation exact__
table Kodiak Mills Corp. equipment | Calculation | Expected
- @e1 Held all year | $5,000,000 ÷ 10 | $500,000
- @e2 Added July 1 (6 months) | $1,200,000 ÷ 10 × 6/12 | __@e2b 60,000__
- (total) @e3 Expected Year 2 expense | | ((@e3b $560,000))
--- @imp
# Check __@ti6 the implied rate__, too
eq @im1 $560,000 expected | @im2 ÷ $5,600,000 avg. base | @im3 = ((@im3b 10.0%))
text @im4 Policy rate for a 10-year straight-line life is __@im4b* 10.0%__
text @im5 Kodiak Mills Corp. recorded $610,000, an implied rate of __@im5b=yellow 10.9%__
--- @gap
# The books are __@ti5=yellow $50,000 too high__
stack max=620000 Expected depreciation
- @g1 green 560000 $560,000 ;; Expected
stack max=620000 Recorded by Kodiak Mills Corp.
- @g2 gray 560000 $560,000 ;; Expected
- @g3 dark 50000 __@g3b=yellow* +$50,000__ ;; Investigate
text @g4 Common errors: depreciating __@g4b=yellow fully depreciated assets__ // or taking a __@g4c=yellow full year__ on July additions
--- @acc
# Roll __@ti7 accumulated depreciation__ forward
bridge h=380 max=1550000 $
- @ac1 (start) Jan 1 // balance | 1200000
- @ac2 Year 2 // expense | +300000
- @ac3 Sold machine // through July 1 | -65000
- @ac4 (total) green Dec 31 // balance | 1435000
--- @dsp
# Never skip __@ti8=yellow disposal-year depreciation__
table Machine sold July 1, Year 2 | Removed
- @dp1 Accumulated depreciation, Jan 1 | $60,000
- @dp2 Year 2 depreciation to July 1 | __@dp2b* 5,000__
- (total) @dp3 Total removed at sale | ((@dp3b $65,000))
text @dp4 Skipping Year 2 depreciation __@dp4b=yellow misstates both__ book value and gain or loss
```

Start by testing [ti1] one machine's arithmetic. [m0] Take a cutting machine depreciated straight-line. [m1] It cost $200,000, [m2] has a $20,000 salvage value, [m3] and a 10-year life. [m4] Cost minus salvage divided by 10 [m5] gives [m5b] $18,000 a year. [pol] For each sample asset, check [ti2] three things: [p1] [p1b] arithmetic, [p2] [p2b] consistency from year to year, [p3] and whether the life still fits [p3b] actual use. [cls] Next, build an expectation for [ti3] a whole asset class. [c0] Kodiak depreciates equipment straight-line over 10 years, no salvage, by months in service. [c1] January 1 cost is $5,400,000. [c2] Watch the first adjustment: [c2b] $400,000 is fully depreciated yet still running, so remove it. [c3] That leaves a $5,000,000 active base. [c4] Second, Kodiak placed [c4b] $1,200,000 of new equipment in service on July 1. [exp] Compute [ti4] the exact expectation. [e1] The $5,000,000 base held all year gives $500,000. [e2] The July 1 purchase ran six months, adding [e2b] $60,000. [e3] Together, we expect [e3b] $560,000. [imp] Cross-check with [ti6] the implied rate. [im1] Expected expense of $560,000 [im2] divided by the $5,600,000 average active base [im3] equals [im3b] 10.0%, [im4] matching a [im4b] 10-year straight-line policy. [im5] Kodiak's recorded $610,000 implies [im5b] 10.9%. [gap] [g1] We expected $560,000, [g2] yet Kodiak booked $610,000: [g3] [ti5] [g3b] $50,000 too high. [g4] If that beats our threshold, check whether Kodiak kept depreciating [g4b] fully depreciated assets or took a [g4c] full year on July purchases. [acc] Finally, roll [ti7] accumulated depreciation forward on classes with disposals. [ac1] Start with $1,200,000, [ac2] add $300,000 of Year 2 expense, [ac3] and subtract $65,000 on a machine sold July 1, [ac4] ending at $1,435,000. [dsp] Watch why we removed $65,000: never skip [ti8] disposal-year depreciation. [dp1] Take $60,000 accumulated at January 1 [dp2] plus [dp2b] $5,000 for the first half of Year 2, [dp3] removing [dp3b] $65,000. [dp4] Skipping that $5,000 [dp4b] misstates both carrying amount and gain or loss.

## Useful lives and prospective changes (lives)

```screen
# What __@ti1 disposal gains__ reveal about lives
[left 38]
image three-trucks 1:1 w=480
[right]
big @l0 Kodiak Mills Corp. sold 24 trucks
list plain
- @l1 Depreciated over __@l1b 4 years__, zero salvage
- @l2 Kept __@l2b 5 to 6 years__, sold for 20% of cost
- @l3 Recorded __@l3b=yellow* gains on 22 of 24__ sales
--- @pat
# Read __@ti2 the disposal pattern__
table Pattern over time | Carrying amounts | Useful lives
- @pt1 Steady __@pt1b* gains__ on sales | Too low | __@pt1c* Too short__ (too fast)
- @pt2 Many __@pt2b fully depreciated__ assets // still running | Too low | __@pt2c* Too short__
- @pt3 Steady __@pt3b=yellow* losses__ on sales | Too high | __@pt3c=yellow* Too long__ (too slow)
--- @rev
# Start from __@ti3 carrying amount__ on the change date
[left 38]
image truck-sale 1:1 w=460
[right]
big @r0 Truck bought Jan 1, Year 1 for $60,000
table tight Original 4-year life, zero salvage | Amount
- @r1 Original cost | $60,000
- @r2 Years 1 and 2 ($15,000 × 2) | (30,000)
- (total) @r3 Carrying amount, Jan 1, Year 3 | ((@r3b $30,000))
--- @rev2
# Spread the rest over __@ti6 remaining life__
big @rv0 Jan 1, Year 3 revision under ASC 250
list plain
- @rv1 New total life: 6 years, so __@rv1b* 4 years remain__
- @rv2 New salvage value: __@rv2b $12,000__
eq @rv3 ($30,000 - $12,000) ÷ 4 | @rv4 = ((@rv4b $4,500))
text @rv5 Year 3 through Year 6 expense: __@rv5b* $4,500 a year__
--- @ch
# Depreciation slows down __@ti4 prospectively__
chart h=500 x=0..6 y=0..60000:15000 $ xt="0 Jan Y1, 2 Jan Y3, 4 End Y4, 6 End Y6"
- @ch1 line gray 0,60000 4,0 at=2.8,6000 ;; Old plan
- @ch2 line green 0,60000 2,30000 6,12000 at=4.2,39000 ;; New plan, $4,500/yr
- @ch3! (ring@ch3+0.3) dot green 2,30000 at=1.1,24000 ;; $30,000
- @ch4! (ring@ch4+0.3) dot green 6,12000 at=5.0,4500 ;; $12,000
small @ch2 ASC 250: Years 1 and 2 are never restated
--- @trp
# Three __@ti5=yellow estimate-change traps__ to avoid
table Wrong Year 3 expense | What went wrong
- @tp1 $3,000 | Divided by __@tp1b=yellow 6 total years__ instead of 4 remaining
- @tp2 $7,500 | Ignored the new __@tp2b=yellow $12,000 salvage value__
- @tp3 $8,000 | Went back to __@tp3b=yellow original $60,000 cost__
text @tp4 Change in estimate is __@tp4b* prospective__; never restate prior years
```

Next, question the useful lives themselves. [l0] Look at Kodiak's fleet: it sold 24 delivery trucks. [l1] Kodiak depreciated them over [l1b] 4 years with zero salvage, [l2] yet kept them [l2b] 5 to 6 years and sold them for 20% of cost. [l3] That produced [ti1] [l3b] gains on 22 of 24 sales. [pat] Know how to read [ti2] the disposal pattern. [pt1] Steady [pt1b] gains mean carrying amounts ran below value because useful lives are [pt1c] too short, or salvage values too low. [pt2] Many [pt2b] fully depreciated assets still running point to lives [pt2c] too short, too. [pt3] Steady [pt3b] losses point the other way: lives are [pt3c] too long. [rev] When management revises a useful life, start from [ti3] carrying amount on the change date. [r0] Say Kodiak bought a truck January 1, Year 1 for [r1] $60,000 on a 4-year life, zero salvage. [r2] After two years at $15,000 a year, [r3] the January 1, Year 3 carrying amount is [r3b] $30,000. [rev2] Now [ti6] spread the rest over remaining life. [rv0] Under ASC 250, revising a useful life or salvage value is a change in accounting estimate. [rv1] With a new 6-year total life, [rv1b] 4 years remain. [rv2] New salvage value is [rv2b] $12,000. [rv3] Subtract $12,000 from $30,000 and divide by 4: [rv4] [rv4b] $4,500. [rv5] Expense for Years 3 through 6 becomes [rv5b] $4,500 a year. [ch] On the chart, [ch1] the old plan dropped to zero in Year 4. [ch2] The new plan bends [ti4] prospectively at [ch3] $30,000, stepping down $4,500 a year to [ch4] $12,000 in Year 6. [trp] Avoid [ti5] three exam traps. [tp1] $3,000 divides by [tp1b] 6 total years instead of 4 remaining. [tp2] $7,500 ignores [tp2b] salvage value. [tp3] And $8,000 goes back to [tp3b] original cost. [tp4] Estimate changes are [tp4b] prospective only; prior years are never restated.

## Spotting impairment indicators (signs)

```screen
# When must you __@ti1 test for impairment__?
[left 38]
image shut-cannery 1:1 w=480
[right]
big @s0 Look for __@s0b* impairment indicators__
list plain
- @s1 An __@s1b idle plant__ or production line
- @s2 Sharp drop in __@s2b market value__
- @s3 Ongoing __@s3b operating losses__ on an asset group
- @s4 Collapse in __@s4b product demand__
--- @not
# Tell indicators from __@ti2=yellow useful-life clues__
table Fact at Kodiak Mills Corp. | Impairment indicator?
- @n1 Production line idle since March // after demand collapsed | __@n1b* Yes__: test for impairment
- @n2 Fully depreciated equipment // still in regular use | __@n2b=yellow No__: zero book value; // useful-life clue
--- @not2
# Two more facts that are __@ti4=yellow not indicators__
table Fact at Kodiak Mills Corp. | Impairment indicator?
- @n3 Land rising in market value | __@n3b=yellow No__: value rose, not fell
- @n4 New warehouse finished on budget | __@n4b=yellow No__: vouch addition instead
--- @hfs
# __@ti3 Held and used__ versus held for sale
buckets h=200
- @hf1 ![factory] Held and used
  - @hf1a __@hf1b* Two-step__ ASC 360 test
  - @hf1c Write down to __@hf1d* fair value__ alone
- @hf2 ![truck-sale] Held for sale
  - @hf2a Compare to fair value // __@hf2b* less costs to sell__
  - @hf2c Stop depreciation once classified
```

Companies do not test buildings and machines every year; they [ti1] test when [s0] [s0b] impairment indicators appear. Watch for [s1] an [s1b] idle plant or line, [s2] a sharp drop in [s2b] market value, [s3] recurring [s3b] operating losses on an asset group, [s4] or collapsing [s4b] product demand. [not] On the exam, tell indicators from [ti2] useful-life clues. [n1] A line idle since March after demand collapsed is [n1b] yes, a clear indicator. [n2] Fully depreciated equipment still running is [n2b] no: it has zero book value left and points to short lives instead. [not2] Two more facts are [ti4] not indicators. [n3] Rising land value is [n3b] no, because value rose. [n4] A new warehouse finished on budget is [n4b] no: vouch the addition instead. [hfs] Also separate [ti3] held and used from held for sale. [hf1] Assets [hf1a] held and used follow the [hf1b] two-step ASC 360 test [hf1c] and write down to [hf1d] fair value alone. [hf2] Assets [hf2a] held for sale compare carrying amount to fair value [hf2b] less costs to sell, [hf2c] and stop depreciating.

## Auditing the two-step impairment test (test)

```screen
# __@ti1 ASC 360__ runs in two steps
fork
- @st1 Step 1: are undiscounted cash flows // below carrying amount? | @st1n No > __@st1b* Stop: $0 impairment loss__
- @st2 Step 2: is fair value below // carrying amount? | @st2n No > __@st2b No loss__
- @st3 (end) Write down to __@st3b* fair value__ // (Book minus fair value)
--- @dat
# Kodiak Mills Corp.'s __@ti2 packaging line__
[left 58]
doc Packaging line, Dec 31, Year 2 ;; Held and used
- @d1 Carrying amount | $2,400,000
- @d2 Undiscounted cash | __@d2b $2,100,000__
- @d3 Present value | $1,900,000
- @d4 Appraisal fair value | __@d4b* $1,800,000__
- @d5 Costs to sell | $40,000
[right]
image npv-cash-ladder 1:1 w=380
--- @s1
# Step 1: test __@ti7 recoverability__ first
stack max=2500000 Carrying amount
- @s1a gray 2400000 $2,400,000
stack max=2500000 Undiscounted future cash flows
- @s1b green 2100000 __@s1c=yellow* $2,100,000__ ;; Falls $300,000 short
text @s1d Carrying amount is __@s1e=yellow* not recoverable__, so move to Step 2
--- @col
# Step 2: write down to __@ti3 fair value__
columns h=320 $
- @cl1 gray Carrying // amount | 2400000
- @cl2 gray Undiscounted // cash flows | 2100000
- @cl3 green Fair // value | 1800000
eq @cl4 $2,400,000 - $1,800,000 | @cl5 = ((@cl5b $600,000 loss))
--- @adj
# Propose __@ti6 the missing adjustment__
journal December 31, Year 2
- @aj1 Dr __@aj1b Impairment loss__ | 300,000
- @aj2 Cr __@aj2b Accumulated impairment / Equipment__ | 300,000
text @aj3 Kodiak Mills Corp. booked __@aj3b=yellow $300,000__ using undiscounted cash; // auditor proposes __@aj3c* $300,000 more__
--- @err
# Three __@ti4=yellow measurement traps__ to catch
table Wrong loss | Why management got it wrong
- @er1 $300,000 | Stopped at __@er1b=yellow undiscounted cash flows__ ($2.1M)
- @er2 $500,000 | Used internal __@er2b=yellow present value__ ($1.9M) instead of fair value
- @er3 $640,000 | Subtracted __@er3b=yellow costs to sell__ ($40k), held-for-sale rule only
--- @flp
# Change one fact: __@ti5 what if cash flows pass__?
[left 48]
stack max=2600000 Carrying amount
- @f1 gray 2400000 $2,400,000
stack max=2600000 Undiscounted cash flows
- @f2 green 2500000 __@f2b $2,500,000__
[right]
big @f3 Impairment loss: __@f3b* $0__
text @f4 Passes Step 1, so __@f4b* stop there__ // even if fair value is $1,800,000
--- @dsc
# Why Step 1 __@ti8=yellow never discounts__ cash flows
table Recoverable line ($2.4M book) | Compared to $2.4M | Result
- @dc1 Undiscounted cash ($2.5M) | Above book | __@dc1b* $0 loss (correct)__
- @dc2 Discounted cash ($1.9M) | Below book | __@dc2b=yellow* False loss reported__
text @dc3 Using discounted cash flows in Step 1 fails __@dc3b=yellow assets that are recoverable__
```

For held-and-used assets, [ti1] ASC 360 runs in two steps. [st1] Step 1 asks whether undiscounted future cash flows are below carrying amount. [st1n] If not, [st1b] stop with zero impairment loss, even if fair value is lower. [st2] If they fall short, Step 2 asks if fair value is below carrying amount; [st2n] if not, [st2b] no loss. [st3] Otherwise, write the asset down to [st3b] fair value. [dat] Apply this to Kodiak's [ti2] packaging line, which stays in use. [d1] Carrying amount is $2,400,000. [d2] Undiscounted future cash flows are [d2b] $2,100,000. [d3] Present value at Kodiak's borrowing rate is $1,900,000. [d4] An independent appraisal sets fair value at [d4b] $1,800,000, [d5] with $40,000 in costs to sell. [s1] Start with Step 1, [ti7] recoverability. [s1a] Carrying amount is $2,400,000, [s1b] while undiscounted cash flows are [s1c] $2,100,000. [s1d] The line is [s1e] not recoverable, so we move to Step 2. [col] Now Step 2 writes the line down to [ti3] fair value, not cash flows. [cl1] Compare $2,400,000 [cl2] past the $2,100,000 cash flows [cl3] all the way to $1,800,000 fair value. [cl4] Subtract $1,800,000 from $2,400,000: [cl5] the loss is [cl5b] $600,000. [adj] Suppose [aj3] Kodiak booked only [aj3b] $300,000 by stopping at undiscounted cash flows. You [ti6] propose [aj3c] $300,000 more: [aj1] debit [aj1b] impairment loss [aj2] and credit [aj2b] the asset account for $300,000. [err] Watch [ti4] three exam traps. [er1] $300,000 stops at [er1b] undiscounted cash flows. [er2] $500,000 uses internal [er2b] present value instead of fair value. [er3] And $640,000 subtracts [er3b] costs to sell, which belong only to held-for-sale assets. [flp] Now flip one fact: [ti5] what if undiscounted cash flows were [f2] [f2b] $2,500,000 [f1] against $2,400,000 book value? [f3] The loss is [f3b] zero. [f4] Step 1 passes, so you [f4b] stop even though fair value is $1,800,000. [dsc] That explains why Step 1 [ti8] never discounts cash flows. [dc1] At $2.5 million undiscounted, the line recovers its cost with [dc1b] zero loss. [dc2] Discounting to $1.9 million triggers a [dc2b] false loss [dc3] on [dc3b] assets that are actually recoverable.

## Challenging forecasts and disclosures (check)

```screen
# Test cash flows as __@ti1 an accounting estimate__
[left 38]
image board 1:1 w=460
[right]
big @b0 Compare management's forecasts with
list numbers
- @b1 __@b1b* Board-approved budgets__
- @b2 The asset group's __@b2b recent results__
- @b3 Management's __@b3b* actual operating plans__
--- @crd
# Spot __@ti5=yellow unrealistic forecasts__
[left 38]
image plan 1:1 w=440
[right]
list
- (x@b4) @b4 Forecast assumes an idle line // restarts at __@b4b=yellow full capacity__
- (v@b5) @b5 Board minutes show management // voted to __@b5b* close the line__
text @b6 The forecast is __@b6b=yellow* not credible__
--- @app
# Evaluate __@ti2 the valuation specialist__
[left 38]
image audit 1:1 w=460
[right]
big @a0 Fair value often rests on an appraisal
list ticks
- (v@a1) @a1 Specialist's __@a1b* competence and objectivity__
- (v@a2) @a2 Reasonableness of __@a2b methods and assumptions__
- (v@a3) @a3 Accuracy of __@a3b source data__ used
--- @dis
# Check __@ti3 five required disclosures__
[left 34]
image notes 1:1 w=420
[right]
list plain
- @ds1 __@ds1b Depreciation methods__ and useful lives
- @ds2 __@ds2b Major asset classes__ and accumulated depreciation
- @ds3 __@ds3b* Impairment losses__ recognized
- @ds4 Assets __@ds4b* pledged as collateral__
- @ds5 Significant __@ds5b purchase commitments__
--- @plg
# Pledged assets __@ti4 stay on the balance sheet__
table Item at Kodiak Mills Corp. | How it is reported
- @pg1 Plant carrying amount ($4.0M) | __@pg1b* Stays in PP&E__ at full $4.0M
- @pg2 Mortgage loan ($1.5M) | Reported separately as __@pg2b debt__
- @pg3 Pledge as collateral | __@pg3b* Disclosed in the notes__
text @pg4 Agree the pledge to the __@pg4b loan agreement__ and __@pg4c bank confirmation__
```

Checking the math is only half the work. You must [ti1] test cash flows as an accounting estimate. [b0] Compare forecasts with [b1] [b1b] board-approved budgets, [b2] [b2b] recent results, [b3] and [b3b] actual operating plans. [crd] Always [ti5] spot unrealistic forecasts. [b4] If a forecast assumes an idle line restarts at [b4b] full capacity, [b5] while board minutes show management voted to [b5b] close it, [b6] the forecast is [b6b] not credible. [app] For fair value, [ti2] evaluate the valuation specialist. [a0] On an appraisal, check [a1] [a1b] competence and objectivity, [a2] [a2b] methods and assumptions, [a3] and [a3b] source data. [dis] Finally, check [ti3] five disclosures: [ds1] [ds1b] depreciation methods and lives, [ds2] [ds2b] major classes and accumulated depreciation, [ds3] [ds3b] impairment losses, [ds4] [ds4b] pledged assets, [ds5] and [ds5b] purchase commitments. [plg] Remember: [ti4] pledged assets stay on the balance sheet. [pg1] A $4 million mortgaged plant [pg1b] stays in PP&E at $4 million, [pg2] the $1.5 million loan stays in [pg2b] debt, [pg3] and the pledge goes [pg3b] in the notes. [pg4] Agree it to the [pg4b] loan agreement and [pg4c] bank confirmation.

## Everything on one screen (recap)

```screen
# Auditing depreciation and __@ti1 impairment__
recap
- @r1 :calculator: Expectation | Drop __@r1b* fully depreciated__ cost; prorate __@r1c* midyear moves__
- @r2 :truck: Useful lives | Steady gains mean __@r2b* too short__; losses mean __@r2c* too long__
- @r3 :calendar-range: ASC 250 | Adjust life changes __@r3b* prospectively__; __@r3c* never restate__
- @r4 :triangle-alert: Indicators | Idle plants and __@r4b* falling demand__ trigger tests
- @r5 :trending-down: ASC 360 | Step 1 __@r5b* undiscounted cash__; Step 2 __@r5c* fair value__
- @r6 :file-check: Evidence | Check __@r6b* budgets__, appraisals, and __@r6c* pledged notes__
```

So put depreciation and [ti1] impairment together. [r1] Build class expectations after dropping [r1b] fully depreciated assets and prorating [r1c] midyear additions. [r2] Steady disposal gains warn lives are [r2b] too short; steady losses warn they are [r2c] too long. [r3] Under ASC 250, apply life and salvage changes [r3b] prospectively and [r3c] never restate prior years. [r4] Watch for idle plants and [r4b] falling demand as impairment indicators. [r5] Under ASC 360, test recoverability with [r5b] undiscounted cash flows, then write down to [r5c] fair value. [r6] And check forecasts against [r6b] board budgets, evaluate appraisals, and confirm [r6c] pledged asset disclosures.

## Where to go next (outro)

Check the math, challenge the estimates behind the numbers, and make sure the notes tell the full story. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we audit cost of sales and inventory prices, from vendor invoices and idle factories to write-downs. [date] See you there.
