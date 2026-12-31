---
number: 11.8
title: A lease with extras
subtitle: Maintenance, incentives, initial direct costs, and a build-out
bear: watering-can
voice: Rob
spoken: shine
strip: Split or combine | Deal costs | Build-out | Year 1 results
links: Lease Accounting: the chapter, practice questions, and simulations
---

## What comes bundled with a lease (hook)

```screen
# Most leases come with __@ti1 more than rent__
[left 42]
image lease-buildout-toolbox 1:1 w=480
[right]
big @h1 Under ASC 842, // __@h1b* every extra__ has a home
list plain
- @h2 Maintenance and __@h2b landlord costs__
- @h3 Commissions and __@h3b legal fees__
- @h4 Cash incentives and __@h4b* build-out money__
--- @co
# __@ti2 Kodiak Warehousing Co.__ signs one busy lease
cards h=175
- @c1 ![warehouse] __@c1b Warehouse__ ;; 5-year lease
- @c2 ![truck-repair] __@c2b Maintenance__ ;; Bundled service
- @c3 ![commission-win] __@c3b Deal costs__ ;; Three upfront bills
- @c4 ![inside-walls] __@c4b Build-out__ ;; Landlord allowance
```

A real lease rarely stops at a rent check. [h1] Under ASC 842, contracts come with [ti1] extras, and [h1b] each one has its own home in the books. [h2] One bill may bundle upkeep with [h2b] what the landlord pays for taxes and coverage. [h3] Getting a lease signed brings broker fees and [h3b] legal bills. [h4] And landlords often give cash back or [h4b] money to build out the space. [co] To see where every piece goes, let's follow [ti2] Kodiak Warehousing Co. through one busy deal. [c1] It signs a five-year operating lease for [c1b] a warehouse. [c2] The yearly check covers [c2b] upkeep too. [c3] Closing the lease brings [c3b] three upfront bills. [c4] And the company puts up [c4b] new walls inside, with cash back from the landlord. [title] In this video, we'll [split] split lease and service costs, test [expedient] the practical expedient, sort [costs] initial direct costs from plain expenses, work through [allowance] a tenant improvement allowance, check [lessor] what changes if the landlord owns the walls, and tie out [yearone] Year 1 on both statements.

## Lease and non-lease components (split)

```screen
strip 1
# Sort __@ti1 three items__ inside the payment
[left 38]
image warehouse 1:1 w=460
[right]
big @a1 Total payment: // __@a1b $60,000__ each December 31
list plain
- @a2 Space and __@a2b maintenance__: $55,000
- @a3 Landlord's taxes and // __@a3b insurance__: $5,000
- @a4 Incremental borrowing rate: __@a4b 6%__
--- @sort
# Only __@ti2 two of them__ are components
buckets h=165
- @s1 ![warehouse] Lease
  - @s1b Right to use // __@s1c* the warehouse__
- @s2 ![truck-repair] Non-lease
  - @s2b Common area // __@s2c* maintenance__
- @s3 ![receipts] Not a component
  - @s3b Taxes and // insurance
  - @s3c __@s3d=yellow* Split across__ // the other two
--- @ssp
# Allocate by __@ti3 relative standalone prices__
stack max=72000 Standalone prices for one year: $72,000
- @p1 green 54000 __@p1b $54,000__ ;; Warehouse lease: __@p1c* 75%__
- @p2 gray 18000 __@p2b $18,000__ ;; Maintenance: __@p2c 25%__
text @p3 Separate prices total $72,000, // yet Kodiak Warehousing Co. pays __@p3b $60,000__
--- @alloc
# Split __@ti4 the actual $60,000__, not $72,000
table Component | Share | Annual share
- @t1 Warehouse lease | 75% | ((@t1b* $45,000))
- @t2 Maintenance service | 25% | ((@t2b=black $15,000))
- @t3 (total) Total payment | 100% | $60,000
text @t4 The $5,000 for taxes and insurance // __@t4b* rides inside__ this split
--- @pv
# Discount __@ti5 only the lease component__
timeline 0..5 pad=0
- @pv year gray 0..1 Year 1
- @pv year gray 1..2 Year 2
- @pv year gray 2..3 Year 3
- @pv year gray 3..4 Year 4
- @pv year gray 4..5 Year 5
- @v1 1 w=240 $45,000
- @v1+0.3 2 w=240 $45,000
- @v1+0.6 3 w=240 $45,000
- @v1+0.9 4 w=240 $45,000
- @v1+1.2 5 w=240 $45,000
eq @v2 $45,000 × __@v2b 4.212364__ = | @v3 ((@v3b* $189,556))
small @v4 Ordinary annuity, 5 periods at 6%. __@v4b Maintenance is expensed__ as received.
strip done 1 @v3 $189,556
--- @trap1
# Trap 1: __@ti6=yellow discounting the list price__
[left 38]
image receipts 1:1 w=450
[right]
big @w1 $54,000 × 4.212364 = // __@w1b=yellow $227,468__
list plain
- @w2 Uses the list price, // __@w2b=yellow* not the rent paid__
- @w3 Always split __@w3b the actual $60,000__
--- @trap2
# Trap 2: __@ti7=yellow pulling out $5,000 of taxes__
[left 38]
image contract 1:1 w=450
[right]
big @x1 75% of $55,000 = $41,250 // gives __@x1b=yellow $173,760__
list plain
- @x2 Property taxes and insurance // are __@x2b=yellow* not a component__
- @x3 Keep all __@x3b $60,000__ in the split
```

Start with the yearly check. [a1] Kodiak Warehousing Co. pays [a1b] $60,000 each December 31 for five years. [a2] $55,000 covers the space and [a2b] upkeep, [a3] plus $5,000 for landlord taxes and [a3b] insurance. [a4] Its borrowing rate is [a4b] 6%. First, sort [ti1] these three parts. [sort] Under the lease rules, [ti2] only two are components. [s1] Using [s1b] [s1c] the warehouse is a lease piece. [s2] [s2b] [s2c] Common area maintenance is a non-lease service. [s3] The landlord's [s3b] taxes and coverage transfer no new service, so they aren't a component. [s3c] They get [s3d] split across the other two. [ssp] Allocate the check by [ti3] relative standalone prices. [p1] Alone, space rents for [p1b] $54,000, [p1c] 75%. [p2] Upkeep costs [p2b] $18,000, [p2c] 25%. [p3] List prices total $72,000, while Kodiak pays [p3b] $60,000. [alloc] Apply those shares to [ti4] the actual $60,000. [t1] 75% goes to the lease: [t1b] $45,000. [t2] 25% goes to upkeep: [t2b] $15,000. [t3] That totals $60,000, [t4] with taxes and coverage [t4b] riding inside. [pv] Now discount [ti5] only the lease piece. [v1] Five checks of $45,000, [v2] times [v2b] 4.212364, [v3] give [v3b] $189,556. [v4] The $15,000 [v4b] upkeep hits expense each year. [trap1] Watch Trap 1: [ti6] discounting $54,000 [w1] gives [w1b] $227,468. [w2] That uses list price, [w2b] not actual rent. [w3] Always split [w3b] the $60,000 paid. [trap2] Trap 2: [ti7] pulling $5,000 out [x1] gives [x1b] $173,760. [x2] Taxes and insurance are [x2b] not a component, [x3] so keep all [x3b] $60,000 in the split.

## The practical expedient to combine (expedient)

```screen
# Or elect to __@ti1 combine both components__
[left 38]
image contract 1:1 w=460
[right]
big @e1 Practical expedient // under ASC 842
list plain
- @e2 Treat both as __@e2b* one lease__
- @e3 Elected by __@e3b* class of asset__, // not lease by lease
- @e4 Whole __@e4b $60,000__ enters // the liability
--- @cmp
# Combining adds __@ti2 $63,186 more debt__
columns h=370 $
- @k1 gray Separated // ($45,000 / yr) | ((@k1b=black 189556))
- @k2 green Combined // ($60,000 / yr) | ((@k2b 252742))
eq @k3 $60,000 × 4.212364 = | @k4 ((@k4b $252,742))
--- @test
# Combining can push a lease over __@ti3 the 90% line__
stack max=270000 Fair value: $270,000 (90% = $243,000)
- @m1 gray 189556 $189,556 ;; Separated: __@m1b 70%__ (operating)
- @m2 (mark) 243000 90% line
stack max=270000
- @m3 green 252742 $252,742 ;; Combined: __@m3b=yellow* 94%__ (finance)
- @m4 (mark) 243000 90% line
--- @choice
# Kodiak Warehousing Co. __@ti4 separates the two__
[left 38]
image forklift 1:1 w=460
[right]
big @ch1 Operating lease liability: // __@ch1b* $189,556__
list plain
- @ch2 Lease payment: __@ch2b $45,000__ a year
- @ch3 Maintenance: __@ch3b $15,000__ expensed
```

Finding separate prices takes time. [e1] So ASC 842 offers a shortcut called the practical expedient: [ti1] put both pieces together [e2] as [e2b] one single lease. [e3] One catch: you pick this rule by [e3b] class of asset, like all buildings, never one lease at a time. [e4] With it, the full [e4b] $60,000 a year becomes rent. [cmp] Here's what that shortcut does to the books. [k1] Splitting kept the debt at [k1b] $189,556. [k2] Joining them discounts all [k3] $60,000 [k4] [k2b] [k4b] up to $252,742. That adds [ti2] $63,186 more debt to the balance sheet. [test] It can even change the kind of lease. Say the building is worth $270,000. [m2] 90% of that is $243,000. [m1] Split apart, the debt is [m1b] 70% of fair value, an operating lease. [m3] Joined, it jumps to [m3b] 94%, [m4] crossing [ti3] the 90% line into a finance lease! [choice] Here, Kodiak [ti4] splits the two parts, [ch1] keeping its [ch1b] operating lease debt at $189,556, [ch2] with [ch2b] $45,000 in rent [ch3] and [ch3b] $15,000 in upkeep expense.

## Initial direct costs versus deal expenses (costs)

```screen
strip 2
# One test sorts __@ti1 initial direct costs__
fork
- @f1 Paid __@f1b only if the lease is signed__? | @f2 No > __@f2b=yellow* Expense as incurred__
- @f3 (end) __@f3b* Initial direct cost__: // add to right-of-use (ROU) asset
--- @three
# Kodiak Warehousing Co. pays __@ti2 three upfront bills__
cards h=180
- @u1 ![commission-win] __@u1b Broker fee__ ;; $10,000 at signing
- @u2 ![lawyer] __@u2b Legal fees__ ;; $4,000 to negotiate
- @u3 ![desk] __@u3b Staff salary__ ;; $2,500 allocated
--- @sortc
# Only __@ti3 the $10,000 commission__ enters the ROU asset
table Upfront bill | Amount | Treatment
- @r1 Broker commission | ((@r1b* $10,000)) | Add to __@r1c* ROU asset__
- @r2 Attorney fees | $4,000 | __@r2b=yellow Expense now__
- @r3 Staff salary | $2,500 | __@r3b=yellow Expense now__
strip done 2 @r1 +$10,000
--- @vac
# Paying an old tenant out __@ti4 also qualifies__
[left 38]
image keys 1:1 w=460
[right]
big @v1 Payment to an existing tenant // to __@v1b give up its lease__
list plain
- @v2 Paid __@v2b only to get__ the new lease
- @v3 Add it to __@v3b* the ROU asset__
--- @je1
# Recording __@ti5 the $16,500 of deal costs__
journal January 1, Year 1
- @j1 Dr __@j1b Right-of-use asset__ | 10,000
- @j2 Dr __@j2b Legal and operating expenses__ | 6,500
- @j3 Cr __@j3b Cash__ | 16,500
text @j4 Legal bills and payroll __@j4b=yellow* never enter__ the ROU asset
```

Now turn to the upfront bills it took to close the deal. [f1] One sharp test sorts [ti1] initial direct costs: would the company pay the bill [f1b] only if the lease gets signed? [f2] If it owes that bill win or lose, [f2b] expense it right away. [f3] Only an added cost of signing [f3b] goes into the right-of-use asset, or ROU asset. [three] Kodiak pays [ti2] three bills at the start: [u1] a [u1b] $10,000 broker fee due only if the deal closes, [u2] [u2b] $4,000 to lawyers for talks and drafts, [u3] and [u3b] $2,500 of pay for its own manager's hours. [sortc] Test each bill. [r1] Only [ti3] the [r1b] $10,000 fee passes, so only it enters [r1c] the ROU asset. [r2] Lawyers get paid even if talks fail, so [r2b] expense that $4,000 now. [r3] Your own staff gets paid either way, so [r3b] expense that $2,500 too. [vac] One more cost [ti4] passes on the exam: [v1] paying an old tenant to [v1b] give up its lease early. [v2] You pay that [v2b] only to land the new lease, [v3] so put it in [v3b] the ROU asset. [je1] Here's the entry for [ti5] all $16,500 paid out: [j1] debit [j1b] right-of-use asset $10,000, [j2] debit [j2b] legal and operating expenses $6,500, [j3] and credit [j3b] cash. [j4] Legal bills and staff pay [j4b] stay out of the ROU asset.

## The tenant improvement allowance (allowance)

```screen
strip 3
# The landlord pays __@ti1 $25,000 toward a build-out__
[left 42]
image lease-buildout-toolbox 1:1 w=480
[right]
big @b1 Interior walls and shelving: // __@b1b $75,000__
list plain
- @b2 Kodiak Warehousing Co. // __@b2b* owns__ the walls
- @b3 10-year life, __@b3b 5-year lease__
- @b4 Landlord pays __@b4b $25,000__ // on day one
--- @two
# Two assets, __@ti2 never netted together__
buckets h=190
- @t1 ![inside-walls] Leasehold improvements
  - @t1b Full cost: __@t1c* $75,000__
  - @t1d Never net to __@t1e=yellow $50,000__
  - @t1f 5-year term: __@t1g $15,000/yr__
- @t2 ![office] The warehouse lease
  - @t2b $25,000 is a __@t2c* lease incentive__
  - @t2d Subtract off // __@t2e* the ROU asset__
--- @br
# Building __@ti3 the day-one ROU asset__
bridge h=380 $
- @br1 (start) Lease // liability | ((@br1b=black 189556))
- @br2 Initial direct // cost | ((@br2b +10000))
- @br3 Lease // incentive | ((@br3b -25000))
- @br4 (total) ROU // asset | ((@br4b* 174556))
strip done 3 @br4 $174,556
--- @je2
# Day-one entry for __@ti4 the lease and allowance__
journal January 1, Year 1
- @k1 Dr __@k1b Right-of-use asset__ | 164,556
- @k2 Dr __@k2b Cash__ (allowance) | 25,000
- @k3 Cr __@k3b Lease liability__ | 189,556
text @k4 Plus $10,000 broker fee = // __@k4b* $174,556__ ROU asset
--- @je3
# The build-out gets __@ti5 its own asset entry__
journal January 1, Year 1
- @m1 Dr __@m1b Leasehold improvements__ | 75,000
- @m2 Cr __@m2b Cash__ | 75,000
text @m3 Under ASC 842, __@m3b=yellow* no deferred credit__: // the allowance lowers the ROU asset
--- @later
# What if the allowance __@ti6 arrives later__?
buckets h=175
- @l1 ![check] Paid on or before day one
  - @l1b Liability stays __@l1c $189,556__
  - @l1d Subtract $25,000 from // __@l1e* the ROU asset__
- @l2 ![calendar] Receivable after day one
  - @l2b Reduces future // __@l2c* lease payments__
  - @l2d Lowers __@l2e* both__ // liability and ROU asset
```

Next comes the build-out. [b1] Kodiak spends [b1b] $75,000 on walls and shelves inside the space, [b2] and [b2b] owns them. [b3] They'd last 10 years, yet the lease runs just [b3b] five years. [b4] On day one, the landlord hands back [b4b] $25,000, [ti1] a tenant improvement allowance. [two] Don't net the two numbers to $50,000. You have [ti2] two assets here. [t1] Put the walls on the books at full cost, [t1b] [t1c] $75,000, [t1d] never [t1e] $50,000. [t1f] Spread them over the shorter five-year lease at [t1g] $15,000 a year. [t2] The $25,000 from the landlord is [t2b] [t2c] a lease incentive, [t2d] so take it off [t2e] the ROU asset. [br] Now build [ti3] the day-one ROU asset. [br1] Start from the [br1b] lease debt. [br2] Add the [br2b] $10,000 broker fee. [br3] Take off the [br3b] $25,000 incentive. [br4] The ROU asset begins at [br4b] $174,556. [je2] Here's the entry for [ti4] the lease and cash back: [k1] debit [k1b] right-of-use asset $164,556, [k2] debit [k2b] cash $25,000, [k3] credit [k3b] lease liability. [k4] Add the broker fee we booked a moment ago, and the ROU asset stands at [k4b] $174,556. [je3] The walls get [ti5] their own entry: [m1] debit [m1b] leasehold improvements $75,000, [m2] credit [m2b] cash. [m3] Under ASC 842, you book [m3b] no deferred credit on the liability side; the cash back shrinks the ROU asset instead. [later] Watch one timing twist: what if that money [ti6] shows up after day one? [l1] Paid on day one, [l1b] the debt [l1c] stays put [l1d] and you cut [l1e] only the ROU asset. [l2] Owed later, it cuts future [l2b] [l2c] lease payments in the math, [l2d] which lowers [l2e] both the debt and the ROU asset.

## What if the landlord owns the walls? (lessor)

```screen
# Change one fact: __@ti1 the landlord owns__ the work
[left 38]
image builder 1:1 w=460
[right]
big @o1 Base-building upgrades // belonging to the lessor
list plain
- @o2 Kodiak Warehousing Co. // records __@o2b=yellow* no improvements__
- @o3 The $25,000 is __@o3b* a reimbursement__, // not a lease incentive
- @o4 So the ROU asset // __@o4b stays unchanged__
--- @comp
# Ownership decides __@ti2 which rule applies__
table Who owns the work? | Improvements | The $25,000 payment
- @q1 Lessee owns it | __@q1b* $75,000 asset__ | __@q1c* Lease incentive__ (off ROU)
- @q2 Lessor owns it | __@q2b=yellow None__ on books | __@q2c Reimbursement__ (not off ROU)
```

Now flip one fact: what if [ti1] the landlord owns the work, [o1] like new roof or heating gear Kodiak hires a crew to install for the building? [o2] Because Kodiak doesn't own it, it books [o2b] no leasehold improvements. [o3] The landlord's $25,000 check is [o3b] a payback for work on the landlord's building, not a lease incentive, [o4] so the ROU asset [o4b] does not shrink. [comp] [ti2] Ownership picks the rule. [q1] If the tenant owns the walls, book [q1b] the full $75,000 asset and take [q1c] the incentive off the ROU asset. [q2] If the landlord owns the work, book [q2b] no asset for it and treat the check as [q2c] a plain payback, leaving the ROU asset alone.

## Putting Year 1 together (yearone)

```screen
strip 4
# Straight-line lease cost spreads __@ti1 the net total__
bridge h=340 $
- @y1 (start) Five lease // payments | ((@y1b=black 225000))
- @y2 Initial direct // cost | +10000
- @y3 Lease // incentive | -25000
- @y4 (total) Net total // lease cost | ((@y4b 210000))
eq @y5 $210,000 ÷ 5 years = | @y6 ((@y6b* $42,000)) a year
strip done 4 @y6 $42,000
--- @math
# Year 1 interest and __@ti2 the ROU asset plug__
table Year 1 operating lease | Formula | Amount
- @n1 Interest on liability | $189,556 × 6% | ((@n1b=black $11,373))
- @n2 Liability reduction | $45,000 - $11,373 | __@n2b $33,627__
- @n3 ROU asset amortization | $42,000 - $11,373 | __@n3b* $30,627__
text @n4 The $3,000 gap is one-fifth of // the __@n4b $15,000 net offset__
--- @y1je
# The Year 1 __@ti3 operating lease entry__
journal December 31, Year 1
- @j1 Dr __@j1b Lease expense__ | 42,000
- @j2 Dr __@j2b Lease liability__ | 33,627
- @j3 Cr __@j3b Right-of-use asset__ | 30,627
- @j4 Cr __@j4b Cash__ | 45,000
--- @tacc
# Both lease balances at __@ti4 December 31, Year 1__
[left 50]
tacct Lease liability
- @ta1 right Start | 189,556
- @ta2 left Principal | 33,627
- @ta3 right (total) End | ((@ta3b=black 155,929))
[right]
tacct ROU asset
- @tb1 left Start | 174,556
- @tb2 right Amort. | 30,627
- @tb3 left (total) End | ((@tb3b 143,929))
[full]
text @tc1 The gap drops from $15,000 to __@tc1b* $12,000__
--- @stmt
# Every Year 1 cost lands __@ti5 on its own line__
statement Kodiak Warehousing Co. ;; Year 1 expenses | Year 1
- @st1 __@st1b Lease expense__ (operating) | $42,000
- @st2 __@st2b Maintenance expense__ (non-lease) | 15,000
- @st3 __@st3b Leasehold improvement__ amortization | 15,000
- @st4 __@st4b Legal and deal costs__ | 6,500
- @st5 (total) __@st5b=arrow Total Year 1 expense__ | $78,500
--- @bs
# Where the balances sit at __@ti6 December 31, Year 1__
[left 38]
image ledger 1:1 w=460
[right]
statement Kodiak Warehousing Co. ;; Balance sheet, Dec 31, Year 1 | Year 1
- @bs1 __@bs1b Operating lease ROU asset__ | $143,929
- @bs2 __@bs2b Leasehold improvements, net__ | 60,000
- @bs3 __@bs3b Operating lease liability__ | 155,929
--- @cf
# Where Year 1 cash goes on __@ti7 the cash flow statement__
table Year 1 cash paid | Amount | Cash flow section
- @cf1 Operating lease + upkeep | $60,000 | __@cf1b* Operating__ outflow
- @cf2 Leasehold improvements | $75,000 | __@cf2b* Investing__ outflow
- @cf3 Day-one ROU and debt | $0 cash | __@cf3b Noncash__ disclosure
```

[y1] Go back to the tenant-owned walls and run Year 1: [ti1] operating lease cost spreads the net total evenly over five years. Five checks of $45,000 total [y1b] $225,000. [y2] Add the $10,000 fee, [y3] less the $25,000 incentive, [y4] for [y4b] $210,000. [y5] Over five years, [y6] expense is [y6b] $42,000 a year. [math] Now work out Year 1. [n1] 6% interest on starting debt is [n1b] $11,373. [n2] Out of $45,000 paid, [n2b] $33,627 cuts the debt. [n3] For [ti2] the ROU asset plug, $42,000 less interest leaves [n3b] $30,627. [n4] That $3,000 gap is one-fifth of the [n4b] $15,000 net start offset. [y1je] Book [ti3] the Year 1 entry: [j1] debit [j1b] lease expense $42,000, [j2] debit [j2b] lease liability $33,627, [j3] credit [j3b] right-of-use asset $30,627, [j4] credit [j4b] cash $45,000. [tacc] Check both T accounts at [ti4] year-end. [ta1] Debt started at $189,556, [ta2] fell $33,627, [ta3] ending at [ta3b] $155,929. [tb1] The ROU asset started at $174,556, [tb2] fell $30,627, [tb3] ending at [tb3b] $143,929. [tc1] The gap shrank to [tc1b] $12,000. [stmt] On the income statement, every extra lands [ti5] on its own line: [st1] [st1b] $42,000 lease cost, [st2] [st2b] $15,000 upkeep, [st3] [st3b] $15,000 for walls, [st4] [st4b] $6,500 deal bills, [st5] [st5b] totaling $78,500. [bs] At [ti6] year-end on the balance sheet: [bs1] [bs1b] ROU asset $143,929, [bs2] [bs2b] net walls $60,000, [bs3] and [bs3b] lease debt $155,929. [cf] Last, check [ti7] cash flows: [cf1] the $60,000 lease and upkeep check is an [cf1b] operating outflow, [cf2] the $75,000 build-out is an [cf2b] investing outflow, [cf3] and booking the lease itself is a [cf3b] noncash note.

## The whole thing on one screen (recap)

```screen
# Every extra in a lease __@ti1 has one right home__
recap
- @r1 :split: Lease and services | @r1b Allocate by __@z1* standalone prices__
- @r2 :layers: Practical expedient | @r2b Combine by __@z2* asset class__, larger debt
- @r3 :badge-dollar-sign: Initial direct costs | @r3b Only __@z3* incremental__ costs enter ROU
- @r4 :hammer: Lessee build-out | @r4b Record improvements at __@z4* full cost__
- @r5 :hand-coins: Improvement allowance | @r5b A __@z5* lease incentive__, off the ROU asset
- @r6 :calculator: Straight-line cost | @r6b Net total __@z6* spread evenly__ over term
```

Here it is on one screen: every extra [ti1] has one right home. [r1] Split bundled deals [r1b] by [z1] standalone prices, with landlord taxes riding inside. [r2] With the practical expedient, [r2b] you can join them by [z2] class of asset, though debt goes up. [r3] Only [r3b] [z3] added signing costs like broker fees enter the ROU asset; legal bills and staff pay hit expense. [r4] Book tenant-owned walls [r4b] at [z4] full cost. [r5] Treat landlord cash back as [r5b] a [z5] lease incentive off the ROU asset. [r6] And spread the [r6b] [z6] net lease cost evenly over the term.

## Where to go next (outro)

Check who owns the walls and which bills happen only at signing, and every extra falls right into place. [links] The full chapter is free on cpabear.com, with practice questions and simulations on this topic. [next] In the next video, we'll look at uneven rent, why the right-of-use asset and the lease liability drift apart, and what happens when that asset loses value. [date] See you there.
