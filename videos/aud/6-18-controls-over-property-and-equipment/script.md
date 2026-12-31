---
number: 6.18
title: Controls over // property and equipment
subtitle: Approvals, tags, counts, and disposals from purchase to retirement
bear: watering-can
voice: Rob
spoken: shine
strip: Approve | Classify | Track | Verify | Dispose
links: Controls in Business Processes: the chapter and practice questions
---

## Why equipment controls look different (hook)

```screen
# Property and equipment: __@ti1 few deals, big dollars__
[left 38]
image factory-machine 1:1 w=490
[right]
big @pp Property and equipment
list plain
- @fv __@fv2 Few transactions__ // in a typical year
- @bg Each one carries // __@bg2* large dollar amounts__
--- @mix
# So the process leans on __@ti2 approvals and counts__
buckets h=210
- @au ![audit] Less on automation
  - @au2 Fewer routine daily // edit checks
- @ma ![checklist] More on people
  - @ma2 __@ma2b* Written approvals__ // before buying or retiring
  - @ma3 __@ma3b* Periodic counts__ // of what is still there
--- @cat
# Preventive controls stop errors __@ti3 before recording__
table Preventive control | At Panda Industries
- @c1 __@c1b Authorizations__ | Board approves major purchases
- @c2 __@c2b Verifications__ | Accounting checks invoice coding
- @c4 __@c4b Physical controls__ | Tags and locked plant access
- @c5 __@c5b Segregation of duties__ | Custody kept away from records
--- @det
# Detective controls catch errors __@ti4 afterward__
[left 38]
image ledger 1:1 w=480
[right]
big @c3 Reconciliations and reviews
list plain
- @c3b Tie the fixed asset register // to __@c3c* the general ledger__
- @c3d Review large repair bills // __@c3e* after posting__
```

Property and equipment is [ti1] different from sales or payroll. [pp] Most companies have [fv] [fv2] very few equipment transactions in a year, [bg] yet each one involves [bg2] large dollar amounts. [mix] Because volume is low and stakes are high, the process leans [au] [au2] less on automated transaction checks, and [ma] [ti2] more on people: [ma2] [ma2b] written approvals before buying or retiring an asset, [ma3] and [ma3b] periodic counts to verify it is still there. [cat] Those controls still use the same five types across the cycle. Four of them stop errors [ti3] before recording: [c1] [c1b] authorizations, [c2] [c2b] verifications, [c4] [c4b] physical controls, [c5] and [c5b] segregation of duties. [det] Detective controls catch errors [ti4] afterward in time to fix them, [c3] such as [c3b] reconciling the fixed asset register to [c3c] the general ledger, [c3d] or reviewing large repair bills [c3e] after posting. [title] In this video, we follow Panda Industries' equipment from start to finish: [buy] capital budget approvals, [policy] capitalization versus repairs, [service] construction in progress, [register] asset tags and transfers, [verify] two-way physical counts, [dispose] disposals, [flow] and automated versus report-based controls.

## Capital budget and approval (buy)

```screen
strip 1
strip done 1 @b1 Budget
# Big purchases start with __@ti1 a capital budget__
[left 38]
image budget-blueprint-desk 1:1 w=490
[right]
big Panda Industries, Year 2
list plain
- @b1 Planned spending goes into // __@b1b* an annual capital budget__
- @b2 Every new machine needs // __@b2b a signed purchase request__
- @b3 Checked against the budget // __@b3b* before__ ordering
--- @tier
# Who approves depends on __@ti2 the dollar size__
[left 38]
image board 1:1 w=480
[right]
table Purchase amount | Approval required
- @t1 Up to $25,000 | Plant manager
- @t2 $25,000 to $100,000 | __@t2b Vice president__
- @t3 Over $100,000 | __@t3b* Board of directors__
--- @prs
# A $140,000 press goes straight to __@ti4 the board__
[left 38]
image factory-machine 1:1 w=470
[right]
big @t4 New packaging press: __@t4c $140,000__
list plain
- @t4d Exceeds the $100,000 // __@t4e board threshold__
- @t4b __@t4f* Preventive authorization__ // stops unbudgeted orders
--- @noap
# What if somebody buys __@ti3=yellow without approval__?
[left 38]
image signing 1:1 w=460
[right]
list
- (v@n1) @n1 The invoice matches // the machine on the floor
- (v@n2) @n2 The asset __@n2b really exists__ // in the ledger
- (x@n3) @n3 Cash went to an asset // __@n3b=yellow* nobody agreed to buy__
```

Let's follow Panda Industries through Year 2. [b1] Before the year starts, management puts planned equipment spending into [ti1] [b1b] an annual capital budget. [b2] Any plant requesting a machine completes [b2b] a signed purchase request. [b3] Purchasing checks it against the budget [b3b] before sending an order. [tier] Who signs off depends on [ti2] the dollar size. [t1] Up to $25,000, the plant manager approves. [t2] Between $25,000 and $100,000, [t2b] a vice president signs. [t3] Over $100,000, [t3b] the board of directors must approve. [prs] So when Plant 1 requests [t4] a packaging press for [t4c] $140,000, [t4d] it passes the [t4e] $100,000 threshold and goes straight to [ti4] the board. [t4b] That [t4f] preventive authorization stops unbudgeted orders before money leaves. [noap] What if a manager buys a machine [ti3] without approval? [n1] The invoice matches the machine on the floor, [n2] so the asset [n2b] really exists in the ledger. [n3] The harm is that cash went to something [n3b] nobody agreed to buy.

## Capitalize or expense? (policy)

```screen
strip 2
strip done 2 @p1 Policy
# A written policy draws __@ti1 the dollar line__
[left 38]
image warranty-fix 1:1 w=490
[right]
big Panda Industries' capitalization policy
list plain
- @p1 Written threshold: __@p1b* $3,000__
- @p2 Must extend __@p2b useful life or capacity__ // to be capitalized
- @p3 Routine upkeep goes to // __@p3b repairs expense__
--- @opp
# Two coding mistakes run __@ti2 opposite ways__
table What happened | Property and equipment | Repairs expense
- @o1 $9,000 machine // coded to repairs | __@o1b=yellow* Too low__ ;; Completeness | __@o1c Too high__
- @o2 $12,000 repair // coded to equipment | __@o2b=yellow* Too high__ ;; Existence | __@o2c Too low__
--- @rev
# Accounting reviews __@ti3 large repair invoices__
doc Repairs review ;; Panda Industries, Q4 Year 2
- @r1 Filter | Every repair invoice over __@r1b $3,000__
- @r2 Reviewer | __@r2b Accounting__, outside the plant
- @r3 Check | Vendor description vs. // __@r3b* policy criteria__
--- @hid
# Why look inside __@ti4 repairs expense__?
[left 38]
image magnifier 1:1 w=470
[right]
list plain
- @h1 New machines coded to repairs // never hit __@h1b the asset register__
- @h2 Reviewing large repair bills // catches __@h2b* completeness errors__
- @h3 Works after posting: // a __@h3b* detective control__
```

Once an approved asset arrives, the next choice is whether to capitalize it or expense it. [p1] Panda Industries' written capitalization policy draws [ti1] the dollar line at [p1b] $3,000. [p2] To be capitalized, a purchase must clear $3,000 and [p2b] extend useful life or capacity. [p3] Routine upkeep goes to [p3b] repairs expense. [opp] Watch how [ti2] two coding mistakes push the statements in opposite ways. [o1] Charging a $9,000 machine to repairs leaves property [o1b] too low, a completeness error, and repairs [o1c] too high. [o2] Capitalizing a $12,000 routine repair leaves property [o2b] too high, an existence error, and repairs [o2c] too low. [rev] That is why accounting [ti3] reviews large repair invoices every quarter. [r1] An accountant pulls every repair invoice over [r1b] $3,000, [r2] working [r2b] outside the plant, [r3] and compares the vendor's description with the [r3b] policy criteria. [hid] Why look inside [ti4] repairs expense? [h1] Because a machine expensed by mistake never reaches [h1b] the asset register. [h2] Scanning large repair bills catches those [h2b] completeness errors, [h3] acting as a [h3b] detective control after posting.

## Ready for use, and still waiting (service)

```screen
# An asset in use __@ti1 must start depreciating__
[left 38]
image ski-build 1:1 w=490
[right]
big @ci Construction in progress (CIP)
list plain
- @ci1 Holds assets // __@ci1b not yet ready__ for use
- @ci2 Nothing in CIP // __@ci2b=yellow* is depreciated__
- @ci3 New conveyor: __@ci3b $120,000__ // (10-year life, straight-line)
--- @lat
# Six months late __@ti2=yellow overstates the asset__
timeline 0..12 pad=0
- @t0 year gray 0..12 Year 2
- @t1 0 w=260 January 1 ;; Build starts
- @t2 4 w=320 __@t2b May 1__ ;; Conveyor runs
- @t3 10 w=360 __@t3b=yellow November 1__ ;; Accounting told
- @t4 span gray 0..4 In CIP
- @t5 span green 4..10 __@t5b=yellow* 6 months missed__
--- @dep
# What six silent months __@ti3 do to the books__
eq @e1 $120,000 ÷ 120 months | @e2 = $1,000 a month | @e3 × 6 months = ((@e4 $6,000))
table Line item | Effect of starting late
- @d1 Depreciation expense | __@d1b=yellow Understated by $6,000__
- @d2 Net property and equipment | __@d2b=yellow* Overstated by $6,000__ ;; Accuracy, valuation, and allocation
--- @fix
# Two controls keep CIP __@ti4 up to date__
cards h=240
- @f1 ![signing] __@f1b* Placed-in-service notice__ ;; Plant reports // the start date
- @f2 ![checklist] __@f2b* Monthly CIP review__ ;; Accounting questions // old open projects
```

Sometimes the cost is capitalized properly, and the carrying amount is still wrong. [ci] Construction in progress, or CIP, holds costs of assets [ci1] [ci1b] not yet ready for use. [ci2] While an asset sits in CIP, nothing [ci2b] is depreciated. [ci3] Suppose Panda Industries builds a conveyor for [ci3b] $120,000 with a 10-year straight-line life. [ti1] The day it is ready for use, depreciation must begin. [lat] Look at the Year 2 timeline. [t0] [t1] Building starts January 1 [t4] and stays in CIP for four months. [t2] The conveyor begins running on [t2b] May 1. [t3] Plant staff forget to tell accounting until [t3b] November 1, leaving [t5] [t5b] six months missed, which [ti2] overstates the asset. [dep] See what those six silent months [ti3] do to the books. [e1] Divide $120,000 by 120 months to get [e2] $1,000 a month. [e3] Six missed months equal [e4] $6,000. [d1] Depreciation expense is [d1b] understated by $6,000, [d2] and net property is [d2b] overstated by $6,000, a valuation error. [fix] Two controls keep CIP [ti4] up to date: [f1] a [f1b] placed-in-service notice the day equipment starts running, [f2] and a [f2b] monthly CIP review of projects sitting open too long.

## Tags, the register, and transfers (register)

```screen
strip 3
strip done 3 @rg1 Register
# Every asset gets __@ti1 a tag and a record__
[left 38]
image machine-tags 1:1 w=490
[right]
big @rg1 Fixed asset register
list plain
- @rg2 __@rg2b Tag number__ attached at arrival
- @rg3 Cost, location, and __@rg3b useful life__
- @rg4 __@rg4b Accumulated depreciation__
- @rg5 Reconciled monthly to // __@rg5b the general ledger__
--- @trf
# Moving a machine changes __@ti2 which department pays__
[left 38]
image factory 1:1 w=470
[right]
list
- @m1 A machine moves from // __@m1b Plant 1 to Plant 2__
- (x@m2) @m2 Nobody sends // __@m2b=yellow a signed transfer form__
- (!) @m3 Total equipment is right, but // depreciation hits __@m3b=yellow* the wrong plant__
text @m4 Assertion at risk: __@m4b* classification__
--- @sod
# Never give one person __@ti3=yellow both keys__
[left 38]
image ledger 1:1 w=470
[right]
list
- (x@s1) @s1 Manager holds // __@s1b=yellow spare laptops__ (custody)
- (x@s2) @s2 Same manager edits // __@s2b=yellow the register__ (records)
- (!) @s3 Takes a laptop, deletes its row: // __@s3b=yellow* counts still agree__
text @s4 Keep __@s4b* authorization, custody,__ // and __@s4c* recordkeeping__ apart
```

Once an asset is in service, how does Panda Industries track it? [rg1] Every machine gets [ti1] [rg2] [rg2b] a physical tag number at arrival and a line in the fixed asset register, recording [rg3] cost, location, and [rg3b] useful life, [rg4] plus [rg4b] accumulated depreciation. [rg5] Each month, accounting ties the register total to [rg5b] the general ledger. [trf] Tracking also covers internal transfers. [m1] Say a press moves from [m1b] Plant 1 to Plant 2, [m2] and nobody sends [m2b] a signed transfer form from the receiving plant. [m3] Total equipment stays right, yet depreciation hits [m3b] [ti2] the wrong department. [m4] That is a [m4b] classification error. [sod] And guard segregation of duties so nobody holds [ti3] both keys. [s1] If one manager holds [s1b] spare laptops in storage [s2] and also edits [s2b] the asset register, custody and recordkeeping combine. [s3] That person could take a laptop, delete its row, and [s3b] every count would still agree. [s4] Keep [s4b] authorization, custody, and [s4c] recordkeeping in separate hands.

## Physical verification in both directions (verify)

```screen
strip 4
strip done 4 @v1 Both ways
# One count checks __@ti1 two different directions__
[left 38]
image watched-count 1:1 w=490
[right]
big @v1 Panda Industries, Plant 1
list plain
- @v2 Register lists __@v2b 40 machines__
- @v3 Internal audit counts, // __@v3b* independent__ of plant staff
- @v4 Works __@v4b* in both directions__
--- @r2f
# Register to floor tests __@ti2* existence__
stack max=40 Register: 40 machines
- @e1 green 37 37 ;; Found on the floor
- @e2 gray 3 __@e2b=yellow* 3 scrapped__ ;; No disposal notice
text @e2c Scrapped machines stayed on the register // and __@e2d=yellow kept depreciating__
--- @scr
# What the 3 missing machines __@ti5 carried on the books__
table The 3 scrapped machines | Amount
- @e3 Original cost | $60,000
- @e4 Less accumulated depreciation | 45,000
- (total) @e5 Carrying amount (proceeds: $0) | ((@e5b=yellow $15,000))
text @e6 Property is overstated by // __@e6b=yellow* $15,000__
--- @f2r
# Floor to register tests __@ti3* completeness__
[left 38]
image factory-machine 1:1 w=470
[right]
list plain
- @f1 __@f1b 2 machines__ on the floor // have __@f1c=yellow no asset tags__
- @f2 Cost: $4,500 each, // or __@f2b $9,000 together__
- @f3 Both exceed $3,000, // yet hit __@f3b=yellow repairs expense__
- @f4 Delivered at year-end: // __@f4b* understated by $9,000__
--- @net
# Why the monthly ledger tie-out __@ti4=yellow missed both__
columns h=300 $
- @n1 gray Scrapped (too high) | 15000
- @n2 gray Untagged (too low) | 9000
- @n3 green Net overstated | 6000
text @n4 Register and general ledger agreed: // __@n4b=yellow* both shared the same two errors__
```

Now look at the control that catches what every ledger check misses: [v1] [ti1] physical verification in both directions. [v2] At Plant 1, Panda Industries' register lists [v2b] 40 machines. [v3] Internal audit, [v3b] independent of plant staff, inspects the plant [v4] [v4b] in both directions. [r2f] First, register to floor tests [ti2] existence. [e1] Thirty-seven machines are running. [e2] The other [e2b] three were scrapped with no disposal notice. [e2c] They stayed on the register and [e2d] kept depreciating. [scr] Look at what those three [ti5] carried on the books. [e3] They cost $60,000, [e4] with $45,000 of accumulated depreciation, [e5] leaving a carrying amount of [e5b] $15,000 and zero proceeds. [e6] So property is overstated by [e6b] $15,000. [f2r] Second, floor to register tests [ti3] completeness. [f1] Internal audit spots [f1b] two machines with [f1c] no tags. [f2] They cost $4,500 each, or [f2b] $9,000 together, [f3] both above $3,000, yet coded to [f3b] repairs expense. [f4] Delivered at year-end, they leave property [f4b] understated by $9,000. [net] Combine both errors: [n1] $15,000 too high minus [n2] $9,000 too low equals [n3] $6,000 net overstated. [n4] Why did the monthly tie-out [ti4] miss both? Because the register and ledger [n4b] shared both errors and still agreed.

## Disposals and the correcting entries (dispose)

```screen
strip 5
strip done 5 @ds1 Disposals
# Every disposal needs __@ti1 written approval__
[left 38]
image truck-sale 1:1 w=490
[right]
list numbers
- @ds1 __@ds1b* Written authorization__ // before sale, trade-in, or scrap
- @ds2 __@ds2b* Prenumbered disposal form__ // sent straight to accounting
- @ds3 Inquiry into any __@ds3b scrap cash__ // so proceeds are recorded
--- @je1
# Entry 1: remove the __@ti2 3 scrapped machines__
journal December 31, Year 2
- @j1 Dr Accumulated depreciation | 45,000
- @j2 Dr Loss on disposal of equipment | 15,000
- @j3 Cr Equipment | 60,000
text @j4 Clears cost and depreciation, // and records __@j4b* the $15,000 loss__
--- @je2
# Entry 2: record the __@ti3 2 untagged machines__
journal December 31, Year 2
- @k1 Dr Equipment | 9,000
- @k2 Cr Repairs and maintenance expense | 9,000
text @k3 Moves misclassified machines // __@k3b* onto the asset register__
```

To keep retired assets off the books, disposals need controls of their own. [ds1] Before any sale, trade-in, or scrap, a manager signs [ti1] [ds1b] written authorization. [ds2] Plant staff send a [ds2b] prenumbered disposal form straight to accounting, so missing numbers stand out. [ds3] Accounting also asks about any [ds3b] scrap cash so proceeds are never pocketed or unrecorded. [je1] Now Panda Industries corrects both count findings. First, remove the [ti2] three scrapped machines. [j1] Debit accumulated depreciation for $45,000. [j2] Debit loss on disposal of equipment for $15,000. [j3] Credit equipment for $60,000. [j4] That clears the cost and records [j4b] the $15,000 loss. [je2] Second, record the [ti3] two untagged machines. [k1] Debit equipment for $9,000 [k2] and credit repairs and maintenance expense for $9,000, [k3] putting them [k3b] onto the asset register.

## Automated and manual controls in the flow (flow)

```screen
strip off
# Automated controls depend on __@ti1 ITGCs__
[left 38]
image audit 1:1 w=480
[right]
big @au0 ERP depreciation run
list plain
- @au1 Runs the same way // __@au1b every single month__
- @au2 One test covers the year // only with __@au2b* effective ITGCs__
- @au3 Settings must fit the risk // (useful life and __@au3b salvage value__)
small @au2 ITGCs: IT general controls; ERP: enterprise resource planning
--- @ipe
# Manual reviews often depend on __@ti2 a system report__
[left 38]
image checklist 1:1 w=470
[right]
big @ip0 IT-dependent manual control
list plain
- @ip1 Accountant reviews an ERP list // of __@ip1b repairs over $3,000__
- @ip2 That list is __@ip2b* IPE__ // (information produced by the entity)
- @ip3 If the report drops invoices, // __@ip3b=yellow* the review misses them__
--- @chk
# How we test __@ti3 an IT-dependent review__
stairs
- @q1 Is the report's // logic and filter right? | @q1n No > __@q1b=yellow Incomplete list__
- @q2 Do its totals agree // to the ledger, with ITGCs? | @q2n No > __@q2b=yellow Untested data__
- @q3 (end) Test the review // itself, and rely on it
```

Finally, connect property controls back to IT, because the exam tests how automated and manual controls work together. [au0] In Panda Industries' enterprise resource planning, or ERP, system, monthly depreciation is an automated control. [au1] Once configured, the program calculates depreciation the same way [au1b] every month without fatigue. [au2] An auditor can test that calculation once and rely on it all year, but only if [ti1] [au2b] IT general controls, or {ITGCs|I T G Cs}, prevent unauthorized changes to the program or settings, [au3] and if useful life and [au3b] salvage value are set properly for the risk. [ipe] Now look at the quarterly review of repairs over $3,000. [ip0] A person performs the review, [ip1] yet she works from [ti2] an ERP report of [ip1b] repairs over $3,000. [ip2] That makes it an IT-dependent manual control, and the report is [ip2b] information produced by the entity, or {IPE|I P E}. [ip3] If a bad filter drops invoices, [ip3b] the review controls nothing about them. [chk] So before relying on [ti3] an IT-dependent review, climb two steps first. [q1] Test the report's logic and filter parameters, [q1n] or the list may be [q1b] incomplete. [q2] Agree totals to the ledger and test the {ITGCs|I T G Cs} behind the application, [q2n] or you hold [q2b] untested data. [q3] Only then do we test the review itself and rely on it.

## The whole cycle on one screen (recap)

```screen
strip off
# Recap: __@ti1 property and equipment controls__
recap
- @z1 :stamp: Capital budget | __@z1b* Written approval__ first; board for largest
- @z2 :wrench: Policy | Written threshold; review __@z2b* large repairs__
- @z3 :hard-hat: In service | Start notice and __@z3b* monthly CIP review__
- @z4 :tags: Register | Keep __@z4b* custody and records__ apart
- @z5 :scan-search: Two-way count | Register to floor; __@z5b* floor to register__
- @z6 :file-check: Disposals and IPE | __@z6b* Prenumbered forms__; validate __@z6c* reports__
```

Let's bring [ti1] the whole cycle together. [z1] Start with a capital budget and [z1b] written approval before ordering, with the board signing the largest purchases. [z2] Apply a written capitalization threshold and review [z2b] large repair invoices. [z3] Use a placed-in-service notice and a [z3b] monthly CIP review so depreciation begins on time. [z4] Tag assets on arrival, track transfers with signed forms, and keep [z4b] custody and records in separate hands. [z5] Run independent physical counts both ways: register to floor for existence, and [z5b] floor to register for completeness, because a ledger reconciliation misses both. [z6] Require [z6b] prenumbered disposal forms when assets leave, and always validate [z6c] system reports, or {IPE|I P E}, behind manual reviews.

## Where to go next (outro)

Equipment deals are few, but each missing notice or unrecorded machine moves the numbers fast. [links] The full Controls in Business Processes chapter and practice questions are free on cpabear.com. [next] In the next video, we leave the plant floor for four modern IT risks: spreadsheets, the cloud, AI, and cyberattacks. [date] See you there.
