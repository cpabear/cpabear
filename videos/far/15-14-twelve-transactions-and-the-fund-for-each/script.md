---
number: 15.14
title: Twelve transactions, and // the fund for each
subtitle: Pick the fund and its basis, from property taxes to a new bridge
bear: flag
voice: Rob
spoken: shine
strip: Governmental | Proprietary | Fiduciary | Special assessments
links: Governmental Accounting: the chapter, practice questions, and simulations
---

## One county, twelve transactions (hook)

```screen
# Every activity needs __@ti1 a fund and a basis__
[left 38]
image four-envelopes 1:1 w=480
[right]
big @h1 Under __@h1b GASB__ and __@h1c GASB 34__
list plain
- @h2 __@h2b* Governmental__ (5 funds): current resources, // modified accrual
- @h3 __@h3b* Proprietary__ (2 funds): economic resources, // full accrual
- @h4 __@h4b* Fiduciary__ (4 funds): economic resources, // full accrual
--- @tw
# __@ti2 Two views__ under GASB 34
[left 38]
image government 1:1 w=460
[right]
buckets h=150
- @v1 Fund statements
  - @v2 Track compliance // __@v2b by fund__
- @v3 Government-wide
  - @v4 Full accrual; // __@v4b=yellow* excludes fiduciary__
--- @q3
# Use __@ti3 three questions__ to sort all twelve
fork
- @f1 Held for others? | @f1b Yes > __@f1c Fiduciary__ (accrual)
- @f2 Paid by user fees? | @f2b Yes > __@f2c Proprietary__ (accrual)
- @f3 (end) Governmental (modified accrual)
```

State and local governments follow the [h1] [h1b] Governmental Accounting Standards Board, or GASB, and [h1c] GASB 34. On the exam, every transaction needs [ti1] a fund and a basis of accounting. [h2] Five [h2b] governmental funds track near-term current financial resources using modified accrual. [h3] Two [h3b] proprietary funds track all economic resources on full accrual, like a business. [h4] Four [h4b] fiduciary funds use economic resources and full accrual too. [tw] Under GASB 34, Grizzly County reports [ti2] two views: [v1] fund statements that [v2] [v2b] track legal budget compliance, [v3] and government-wide full accrual statements that [v4] [v4b] exclude fiduciary funds. [q3] [ti3] Three quick questions sort any activity. [f1] Is the money held for others? [f1b] [f1c] Fiduciary. [f2] Is it paid by user fees? [f2b] [f2c] Proprietary. [f3] Everything else is governmental. [title] Let's walk through twelve transactions for Grizzly County: [general] the General Fund, [govfunds] four more governmental funds, [prop] two proprietary funds, [fid] three fiduciary trusts, [special] a two-phase special assessment, [board12] and all twelve together.

## General Fund: modified accrual (general)

```screen
strip 1
# Transaction 1: __@ti1 $6 million property tax levy__
[left 38]
image house 1:1 w=450
[right]
big @f1 General Fund (modified accrual)
list plain
- @f2 Collected in Year 1: __@f2b $5,400,000__
- @f3 Days 1 to 60 of Year 2: __@f3b $280,000__
- @f4 Days 61 to 150 of Year 2: __@f4b $200,000__
- @f5 Uncollectible allowance: __@f5b $120,000__
--- @tl
# Apply the __@ti2 60-day rule__ to Year 1
timeline 0..18 pad=0
- @t0 year gray 0..10 Year 1 (levy year)
- @t0 year gray 10..18 Year 2
- @t1 span green 0..12 Measurable & available: __@t1b* $5,680,000__
- @t2 span gray 12..16.5 Deferred: __@t2b=yellow $200,000__
- @t1 12 w=250 __@t1c Day 60__ ;; +$280k
- @t2 16.5 w=250 __@t2c Day 150__ ;; +$200k
--- @gj
# Record Transaction 1 in __@ti3 the General Fund__
journal General Fund (modified accrual)
- @j1 Dr Property taxes receivable | 6,000,000
- @j2 Cr Allowance for uncollectible taxes | 120,000
- @j3 Cr __@j3b* Property tax revenue__ | 5,680,000
- @j4 Cr __@j4b=yellow* Deferred inflows of resources__ | 200,000
text @j5 Government-wide accrual reports __@j5b $5,880,000__ (no 60-day test)
--- @ea
# What if owners pay __@ti4 $90,000 early__ for Year 2?
journal Early Year 2 taxes collected December, Year 1
- @e1 Dr Cash | 90,000
- @e2 Cr __@e2b=yellow* Deferred inflows of resources__ | 90,000
text @e3 Deferred in __@e3b* both views__ until Year 2 begins
--- @jg
# Transaction 2: __@ti5 $900,000 court judgment__
[left 36]
image gavel 1:1 w=430
[right]
big @g1 General Fund (modified accrual)
list plain
- @g2 Three yearly payments of __@g2b $300,000__
- @g3 First installment due and paid // __@g3b December, Year 1__
- @g4 Fund reports __@g4b* only matured liabilities__
--- @js
# Fund expenditure vs. __@ti6 government-wide expense__
stack max=900000 General Fund (Year 1): $300,000 expenditure, $0 liability
- @s1 green 300000 __@s1b* $300,000__ ;; Matured & paid
- @s2 (hatch) 600000 __@s2b=yellow $600,000__ ;; Waits until due
stack max=900000 Government-wide (Year 1): $900,000 expense
- @s3 green 300000 $300,000 ;; Paid
- @s4 gray 600000 __@s4b $600,000__ ;; Liability reported now
```

Start with Transactions 1 and 2 in the [f1] General Fund, on modified accrual. Transaction 1 is Grizzly County's [ti1] $6 million Year 1 property tax levy. [f2] Homeowners pay [f2b] $5.4 million in Year 1, [f3] [f3b] $280,000 in Days 1 to 60 of Year 2, [f4] and [f4b] $200,000 in Days 61 to 150, [f5] while [f5b] $120,000 is estimated uncollectible. [tl] Apply the [ti2] 60-day rule. [t0] Under modified accrual, property taxes count as revenue only when measurable and available: collected during Year 1 or within [t1c] 60 days after year-end. [t1] That makes [t1b] $5,680,000 of Year 1 revenue. [t2] The [t2b] $200,000 expected up to [t2c] Day 150 is deferred. [gj] In [ti3] the General Fund: [j1] debit property taxes receivable $6 million, [j2] credit allowance $120,000 directly against revenue rather than bad debt expense, [j3] credit [j3b] property tax revenue $5,680,000, [j4] and credit [j4b] deferred inflows of resources $200,000. [j5] Government-wide accrual skips the 60-day test and reports [j5b] $5.88 million. [ea] Watch the early-tax trap: owners pay [ti4] $90,000 in December for Year 2 taxes. [e1] Debit cash [e2] and credit [e2b] deferred inflows of resources. [e3] Early taxes wait in [e3b] both views until the levy year begins. [jg] Transaction 2: a [ti5] $900,000 court judgment against the county, [g1] paid from the General Fund in [g2] three [g2b] $300,000 annual installments, [g3] with the first due and paid [g3b] December, Year 1. [g4] Governmental funds record [g4b] only matured liabilities. [js] Compare [ti6] both views: [s1] the fund books [s1b] $300,000 expenditure and no liability, [s2] leaving the unmatured [s2b] $600,000 off the fund balance sheet. [s3] Government-wide accrual books all $900,000 as expense now, [s4] with a [s4b] $600,000 long-term liability.

## Four more governmental funds (govfunds)

```screen
# Transaction 3: __@ti1 state gas tax__ for road upkeep
[left 38]
image paving 1:1 w=450
[right]
big @r1 __@r1b* Special Revenue Fund__ (modified accrual)
list plain
- @r2 Legally restricted to __@r2b road maintenance__ // (not capital projects or debt service)
- @r3 $1.1M received Jan-Nov + // __@r3b $100,000__ on Jan 25, Year 2
- @r4 Within 60-day window: __@r4b* $1,200,000 revenue__
--- @br
# Transaction 4: bonds at 102 for __@ti2 a new river bridge__
[left 38]
image new-bridge 1:1 w=450
[right]
big @b1 __@b1b* Capital Projects Fund__ (modified accrual)
list plain
- @b2 $4 million general obligation bonds // issued at __@b2b 102__ ($80,000 premium)
- @b3 Underwriter withholds __@b3b $50,000__ // issuance costs; net cash: $4,030,000
--- @bj
# Record __@ti3 the bridge bonds__ in the fund
journal Capital Projects Fund (modified accrual)
- @k1 Dr Cash | 4,030,000
- @k2 Dr __@k2b* Bond issuance expenditures__ | 50,000
- @k3 Cr __@k3b* Other financing sources (face)__ | 4,000,000
- @k4 Cr __@k4b Other financing sources (premium)__ | 80,000
--- @bo
# Compare the bridge __@ti4 in both views__
buckets h=170
- @o1 Capital Projects Fund
  - @o2 Bond proceeds = // __@o2b other financing sources__
  - @o3 Bridge cost = // __@o3b* capital outlay expenditure__
- @o4 Government-wide
  - @o5 Bonds = // __@o5b long-term liability__
  - @o6 Bridge = // __@o6b* capitalized & depreciated__
--- @ds
# Transaction 5: __@ti5 paying bond principal and interest__
[left 38]
image city-bond 1:1 w=450
[right]
big @d1 __@d1b* Debt Service Fund__ (modified accrual)
list plain
- @d2 Follows the __@d2b* when-due rule__ // (no year-end interest accrual)
- @d3 Year 1 due: $200,000 principal + // $120,000 interest = __@d3b $320,000__
--- @de
# Watch the __@ti6 one-month early exception__
[left 38]
image calendar 1:1 w=450
[right]
list plain
- @n1 Cash in fund by Dec 31 for // __@n1b Jan 15, Year 2__ ($250,000)
- @n2 __@n2b* Optional early accrual__ allowed // when due within 1 month
- @n3 $180,000 due April 1: // __@n3b=yellow too far out__ to accrue
--- @pm
strip done 1 @p4 6 done
# Transaction 6: __@ti7 public library endowment__
[left 38]
image library-gift 1:1 w=450
[right]
big @p1 __@p1b* Permanent Fund__ (modified accrual)
list plain
- @p2 Donor gives __@p2b $1 million__: principal // kept intact, earnings fund public library
- @p3 Supports county's own program, // so it is a __@p3b* governmental fund__
- @p4 Trap: __@p4b=yellow* never__ a Private-Purpose Trust
```

Next, four more governmental funds on modified accrual. Transaction 3: [ti1] a state gas tax. [r1] Use a [r1b] Special Revenue Fund, because it's [r2] legally restricted to an operating purpose like [r2b] road maintenance, not capital or debt. [r3] Receipts of $1.1 million plus [r3b] $100,000 on January 25, Year 2 fall inside the county's 60-day availability window, [r4] giving [r4b] $1.2 million of revenue. [br] Transaction 4: selling bonds for [ti2] a new river bridge goes in a [b1] [b1b] Capital Projects Fund. [b2] The county issues $4 million of general obligation bonds at [b2b] 102, creating an $80,000 premium, [b3] and the underwriter withholds [b3b] $50,000 of issuance costs. [bj] In the fund, [ti3] never book a bond liability: [k1] debit net cash $4,030,000, [k2] debit [k2b] bond issuance expenditures $50,000, [k3] credit [k3b] other financing sources for $4 million face, [k4] and credit [k4b] $80,000 for the bond premium. [bo] Contrast [ti4] both views: [o1] the fund treats [o2] proceeds as [o2b] other financing sources [o3] and construction as a [o3b] capital outlay expenditure. [o4] Government-wide, [o5] the bonds are a [o5b] long-term liability [o6] and the bridge is [o6b] capitalized and depreciated. [ds] Transaction 5: [ti5] paying bond principal and interest uses a [d1] [d1b] Debt Service Fund. [d2] Under the [d2b] when-due rule, do not accrue interest between payment dates, [d3] so $200,000 principal plus $120,000 interest due in Year 1 equal [d3b] $320,000 of expenditures. [de] Watch the [ti6] one-month early exception: [n1] if December cash is already in the Debt Service Fund for a $250,000 payment due [n1b] January 15, [n2] the county may [n2b] optionally accrue it early. [n3] Cash held for April 1 debt is [n3b] too far out. [pm] Transaction 6: a donor's [ti7] public library endowment goes in a [p1] [p1b] Permanent Fund. [p2] Keep [p2b] $1 million intact forever; only earnings fund the library, [p3] supporting the county's [p3b] own program. [p4] Voluntary gifts to a government are [p4b] never a Private-Purpose Trust.

## Proprietary funds: business style (prop)

```screen
strip 2
# Transaction 7: __@ti1 county water utility__
[left 38]
image water-company 1:1 w=450
[right]
big @w1 __@w1b* Enterprise Fund__ (full accrual)
list plain
- @w2 Mandatory when debt is secured // __@w2b* solely by user fees__
- @w3 Also mandatory if law or pricing // recovers __@w3b full capital costs__
--- @wy
# Year 1 billing and __@ti2 a new water pump__
[left 38]
image well-pump 1:1 w=450
[right]
list plain
- @y1 Bills residents __@y1b $2,400,000__ // for water service
- @y2 Buys __@y2b $600,000 pump__ on Jan 1 // (10-year straight-line life)
- @y3 Government-wide: // __@y3b business-type activities__
--- @wj
# Entry 1: __@ti3 capitalize the pump__ on full accrual
journal Enterprise Fund (Jan 1, Year 1)
- @u1 Dr __@u1b* Capital assets (pump station)__ | 600,000
- @u2 Cr Cash | 600,000
text @u3 Unlike a governmental fund, __@u3b never expensed upfront__
--- @wd
# Entry 2: __@ti4 depreciate the pump__ over 10 years
journal Enterprise Fund (Dec 31, Year 1)
- @u4 Dr __@u4b* Depreciation expense__ | 60,000
- @u5 Cr Accumulated depreciation | 60,000
text @u6 Economic resources focus: __@u6b full accrual like a business__
--- @is
# Transaction 8: __@ti5 county printing shop__
[left 36]
image print-shop 1:1 w=430
[right]
big @i1 __@i1b* Internal Service Fund__ (full accrual)
blocks 10 ;; County departments: 75% | Nearby towns: 25%
- @i2 green 8
- @i3 gray 2
text @i4 County is the __@i4b* predominant participant__ ($750k of $1M)
--- @ig
strip done 2 @m3 Gov-wide split
# Watch where __@ti6 proprietary funds__ go government-wide
buckets h=170
- @m1 ![water-company] Enterprise Fund
  - @m2 Reported in // __@m2b* business-type activities__
- @m3 ![print-shop] Internal Service Fund
  - @m4 Usually folded into // __@m4b=yellow* governmental activities__
  - @m5 If towns bought over 50%: // __@m5b moves to Enterprise__
```

Now proprietary funds, on economic resources and full accrual like a business. Transaction 7: Grizzly County's [ti1] water utility issues revenue bonds, [w1] so it's an [w1b] Enterprise Fund. [w2] Enterprise funds are mandatory when debt is backed [w2b] solely by user fees, [w3] or when law or pricing policy requires recovering [w3b] full capital costs. [wy] In Year 1, the utility [y1] bills residents [y1b] $2.4 million [y2] and buys [ti2] a [y2b] $600,000 pump with a 10-year life. [y3] Government-wide, it reports in [y3b] business-type activities. [wj] On January 1, [ti3] capitalize the asset: [u1] debit [u1b] capital assets $600,000 [u2] and credit cash, [u3] [u3b] never expensed upfront. [wd] At year-end, [ti4] depreciate it: [u4] debit [u4b] depreciation expense $60,000 [u5] and credit accumulated depreciation, [u6] showing [u6b] full accrual like a business. [is] Transaction 8: the [ti5] county printing shop is an [i1] [i1b] Internal Service Fund on a cost-reimbursement basis. [i2] It bills $750,000, or 75%, to internal county departments [i3] and $250,000 to nearby towns, [i4] making the county the [i4b] predominant participant. [ig] Watch where [ti6] both go government-wide: [m1] Enterprise sits in [m2] [m2b] business-type activities, [m3] while Internal Service usually folds into [m4] [m4b] governmental activities because it serves county departments. [m5] If towns bought over half, it [m5b] moves to Enterprise.

## Fiduciary funds: held for others (fid)

```screen
strip 3
# Transaction 9: __@ti1 employee pension and OPEB trust__
[left 38]
image retired 1:1 w=450
[right]
big @p1 __@p1b* Pension Trust Fund__ (full accrual)
list plain
- @p2 $25 million held in a __@p2b qualifying trust__
- @p3 Covers pensions and __@p3b other postemployment // benefits (OPEB)__
- @p4 Money belongs to __@p4b* employees__, not the county
--- @iv
# Transaction 10: __@ti2 county investment pool__
[left 38]
image bank 1:1 w=450
[right]
big @v1 __@v1b* Investment Trust Fund__ (full accrual)
list plain
- @v2 $40 million pooled in a __@v2b qualifying trust__
- @v3 County's own share: $28 million; // school districts: __@v3b $12 million__
--- @is2
# Report only __@ti3 the external share__
stack max=40 Investment pool in qualifying trust ($ millions)
- @s1 gray 28 $28M ;; County's own funds // (stays in county funds)
- @s2 green 12 __@s2b* $12M__ ;; School districts // (Investment Trust Fund)
--- @pp
# Transaction 11: __@ti4 unclaimed escheat property__
[left 38]
image locked-files 1:1 w=450
[right]
big @e1 __@e1b* Private-Purpose Trust Fund__ (full accrual)
list plain
- @e2 __@e2b $450,000__ held in trust for // rightful outside owners
- @e3 Contrast #6: Permanent Fund serves // __@e3b county's own program__
--- @ex
strip done 3 @x3 Excluded
# All fiduciary funds are __@ti5=yellow left out__ government-wide
[left 38]
image government 1:1 w=450
[right]
list plain
- @x1 Fiduciary statements use // __@x1b economic resources and full accrual__
- @x2 Government-wide statements // __@x2b=yellow* exclude every fiduciary fund__
- @x3 Reason: those assets __@x3b* cannot pay county bills__
```

Transactions 9 through 11 are fiduciary trusts, all on economic resources and full accrual. Transaction 9: Grizzly County's [ti1] employee retirement trust. [p1] That is a [p1b] Pension Trust Fund, [p2] holding $25 million in an irrevocable [p2b] qualifying trust [p3] for pensions and [p3b] other postemployment benefits, or OPEB. [p4] Those assets belong to [p4b] employees, protected from county creditors. [iv] Transaction 10: a [ti2] $40 million county investment pool inside a [v2] [v2b] qualifying trust. [v1] Use an [v1b] Investment Trust Fund: [v3] $28 million belongs to county funds and [v3b] $12 million belongs to outside school districts. [is2] Report only [ti3] the external share: [s1] the county's $28 million stays inside the county's own funds, [s2] and only the [s2b] $12 million school district share goes into the Investment Trust Fund. [pp] Transaction 11: [ti4] unclaimed escheat property held in trust for rightful owners. [e1] Use a [e1b] Private-Purpose Trust Fund [e2] for the [e2b] $450,000 held for outside individuals, [e3] unlike Transaction 6's Permanent Fund for the county's [e3b] own library. [ex] One overarching rule: [x1] fiduciary statements use [x1b] full accrual, [x2] and government-wide statements [ti5] [x2b] exclude every fiduciary fund, [x3] because those assets [x3b] cannot pay county bills.

## Special assessments: two phases (special)

```screen
strip 4
# Transaction 12: __@ti1 neighborhood sidewalk project__
[left 38]
image signpost 1:1 w=450
[right]
big @a1 __@a1b $1.5 million__ special assessment bonds
list plain
- @a2 Benefiting homeowners repay // through __@a2b special assessments__
- @a3 Always split into __@a3b* two phases__: // construction, then debt service
--- @ph1
# Phase 1 construction: __@ti2 Capital Projects Fund__
[left 38]
image paving 1:1 w=440
[right]
list plain
- @c1 Reported like any other // __@c1b capital improvement__
- @c2 __@c2b* Capital Projects Fund__ // (modified accrual)
- @c3 Sidewalk cost is a __@c3b $1.5 million expenditure__
--- @ph2
# Phase 2 debt service: __@ti3 one question decides the fund__
fork
- @q1 Is Grizzly County obligated // __@q1b in some manner__ for the debt? | @q1c Yes > __@q1d* Debt Service Fund__ (modified accrual)
- @q2 (end) Not obligated in any manner: __@q2b* Custodial Fund__ (accrual)
--- @cm
# Compare __@ti4 both debt service outcomes__
table Feature | Obligated | Not obligated
- @m1 Fund | __@m1b* Debt Service__ | __@m1c* Custodial__
- @m2 Basis | Modified accrual | Full accrual
- @m3 Gov-wide debt | __@m3b Liability__ | __@m3c=yellow* Note only__
- @m4 County role | Backstops bonds | __@m4b Agent only__
--- @cu
strip done 4 @u3 Custodial
# What else belongs in a __@ti5 Custodial Fund__?
[left 38]
image public-school 1:1 w=450
[right]
list plain
- @u1 Collecting property taxes for an // __@u1b outside school district__
- @u2 Held __@u2b outside a qualifying trust__ // as a pure collecting agent
- @u3 Full accrual; __@u3b=yellow* excluded__ government-wide
```

Transaction 12 is a classic exam test: a [ti1] neighborhood sidewalk project [a1] funded by [a1b] $1.5 million of special assessment bonds [a2] that benefiting homeowners repay through [a2b] special assessments. [a3] Always split it into [a3b] two separate phases. [ph1] Phase 1 is construction: [c1] treat building the sidewalks like any [c1b] capital improvement, [c2] in a [ti2] [c2b] Capital Projects Fund on modified accrual, [c3] booking a [c3b] $1.5 million capital outlay expenditure. [ph2] In Phase 2, [ti3] one question decides the fund. [q1] Is Grizzly County obligated [q1b] in some manner if homeowners default? That test is broad, covering even secondary backing or a moral pledge. [q1c] If yes, use a [q1d] Debt Service Fund on modified accrual. [q2] Only with zero obligation, such as when law bars payment, does the county act as a pure agent in a [q2b] Custodial Fund, on full accrual. [cm] Compare [ti4] both outcomes. [m1] Obligated uses [m1b] Debt Service; no obligation uses [m1c] Custodial. [m2] That switches modified accrual to full accrual. [m3] Government-wide, obligated debt is a [m3b] liability, while no-obligation debt is [m3c] note only. [m4] With no obligation, the county is [m4b] an agent only. [cu] That same [ti5] Custodial Fund handles any fiduciary cash like [u1] collecting property taxes for an [u1b] outside school district [u2] [u2b] outside a qualifying trust, [u3] reporting additions and deductions on full accrual and [u3b] excluded government-wide.

## All twelve on two boards (board12)

```screen
strip off
# Transactions 1 to 6: __@ti1 governmental funds__ (modified accrual)
table # | Transaction | Fund
- @g1 1 | Property tax levy (60-day rule) | __@g1b General Fund__
- @g2 2 | Court judgment (matured only) | General Fund
- @g3 3 | State gas tax for road upkeep | __@g3b Special Revenue__
- @g4 4 | Bonds at 102 for new river bridge | __@g4b Capital Projects__
- @g5 5 | Bond principal, interest, early Jan 15 | __@g5b Debt Service__
- @g6 6 | Donor public library endowment | __@g6b* Permanent Fund__
--- @p7
# Transactions 7 to 12: __@ti2 proprietary, fiduciary, and special__
table # | Transaction | Fund (basis)
- @f7 7 | Water utility with revenue bonds | __@f7b Enterprise__ (accrual)
- @f8 8 | Print shop (75% county departments) | __@f8b Internal Service__ (accrual)
- @f9 9 | Employee pension & OPEB trust | __@f9b Pension Trust__ (accrual)
- @f10 10 | School districts' pool share ($12M) | __@f10b Investment Trust__ (accrual)
- @f11 11 | Unclaimed escheat property | __@f11b Private-Purpose Trust__ (accrual)
- @f12 12 | Sidewalk special assessment | __@f12b* Capital + Debt or Custodial__
```

Scan all twelve together. First, [ti1] Transactions 1 to 6, all governmental funds on modified accrual: [g1] property taxes in the [g1b] General Fund, [g2] matured judgments in the General Fund, [g3] road gas taxes in [g3b] Special Revenue, [g4] bridge bonds in [g4b] Capital Projects, [g5] bond payments in [g5b] Debt Service, [g6] and the library endowment in a [g6b] Permanent Fund. [p7] Next, [ti2] Transactions 7 to 12: [f7] the water utility in an [f7b] Enterprise Fund, [f8] the 75% county print shop in [f8b] Internal Service, [f9] employee retirement in a [f9b] Pension Trust, [f10] the external $12 million pool share in [f10b] Investment Trust, [f11] escheat property in [f11b] Private-Purpose Trust, [f12] and sidewalks in [f12b] Capital Projects plus Debt Service or Custodial.

## The whole thing on one screen (recap)

```screen
# Sort every government activity __@ti1 in seconds__
recap
- @r1 :landmark: Governmental (5) | @r1b Current resources, __@r1c* modified accrual__
- @r2 :calendar: Property taxes | @r2b __@r2c* 60-day rule__ in fund; early cash deferred
- @r3 :building-2: Bonds and outlays | @r3b Face & premium: __@r3c* other financing sources__
- @r4 :droplets: Proprietary (2) | @r4b Full accrual; __@r4c* Internal Service__: gov. activities
- @r5 :shield: Fiduciary (4) | @r5b Full accrual; __@r5c=yellow* excluded__ government-wide
- @r6 :signpost: Special assessments | @r6b Obligated = __@r6c* Debt Service__; else __@r6d Custodial__
```

Here it is on one screen to sort every activity [ti1] in seconds. [r1] The five governmental funds track current resources using [r1b] [r1c] modified accrual. [r2] Property taxes follow the [r2b] [r2c] 60-day rule, while early payments wait in both views. [r3] Bond face and premium are [r3b] [r3c] other financing sources, and issuance costs are expenditures. [r4] Proprietary funds use full accrual, and [r4b] [r4c] Internal Service usually folds into governmental activities. [r5] Fiduciary funds hold others' money and are [r5b] [r5c] excluded government-wide. [r6] Special assessment debt service goes to [r6b] [r6c] Debt Service if obligated, or [r6d] Custodial if not obligated at all.

## Where to go next (outro)

Match each activity to whose money it is, pick the right fund, and the measurement focus and basis follow automatically. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we leave governments behind and step into public company reporting with Forms 10-K, 10-Q, and 8-K. [date] See you there.
