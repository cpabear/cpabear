---
number: 4.8
title: What a company watches // tells you what it might fake
subtitle: Performance measures and accounting choices as signs of risk
bear: books
voice: Rob
spoken: shine
links: Understanding the Entity and Its Environment: the chapter, practice questions, and simulations
---

## Follow the scoreboard (hook)

```screen
# People manage __@ti1 what they are measured on__
[left 38]
image dashboard-inspector 1:1 w=480
[right]
big Performance measures
list plain
- @pm1 Budgets, bonuses, __@pm1b KPIs__, and debt covenants
- @pm2 Auditors do not use them to __@pm2b=yellow grade managers__
- @pm3 They use them to spot __@pm3b* pressure to misstate__
small KPI: key performance indicator
--- @lev
# Pressure turns into __@ti2 accounting choices__
cards h=220
- @c1 ![commission-win] __@c1b* Bonus targets__ ;; Pull revenue forward
- @c2 ![bank] __@c2b* Debt covenants__ ;; Hide costs or debt
- @c3 ![tilted-scale] __@c3b* Policy levers__ ;; Bend rules and estimates
--- @two
# Watch __@ti3 both sides__ during risk assessment
buckets h=200
- @b1 ![dashboard-inspector] What the company watches
  - @b1b Internal targets and __@b1c budgets__
  - @b1d External lenders and __@b1e ratings__
- @b2 ![law-books] How the company reports
  - @b2b Accounting __@b2c* policies__
  - @b2d Significant __@b2e* estimates__
```

People manage [ti1] what they're measured on. [pm1] Every company tracks [pm1b] {KPIs|K P I's}, or key performance indicators, along with budgets, bonuses, and debt covenants. [pm2] Auditors don't read those dashboards to [pm2b] grade managers. [pm3] They read them to spot [pm3b] pressure to misstate the financial statements. [lev] Tight targets quickly turn into [ti2] accounting choices. [c1] [c1b] Bonus targets pull sales into December. [c2] [c2b] Debt covenants hide costs or short-term debt. [c3] And [c3b] policy and estimate levers quietly bend results. [two] That's why standards require studying [ti3] both sides: [b1] what management watches, [b1b] [b1c] internal budgets and [b1d] [b1e] external lenders, [b2] and how it reports, through [b2b] [b2c] accounting policies and [b2d] [b2e] significant estimates. [title] In this video, we'll meet [kodiak] a trucking company under pressure, [covenant] test two bank covenants with numbers, and [bonus] watch a quarter-end bonus push. Then we'll apply [policies] four policy checks, catch [deprec] a useful-life switch, a stale rate, and a closing terminal, and [connect] tie every pressure to an assertion.

## What Kodiak Freight Corp. watches (kodiak)

```screen
# Meet __@ti1 Kodiak Freight Corp.__
[left 38]
image three-trucks 1:1 w=480
[right]
big Kodiak Freight Corp.
list plain
- @tr Runs __@trb 180 delivery trucks__
- @pr Private company: __@prb* AICPA standards__
- @bp Audited by __@bpb Bear Partners LLP__
small @pc0 __@pc1 PCAOB standards__ require the same focus on measures and policies for public issuers
--- @int
# Measures __@ti2 inside the company__
buckets h=190
- @i1 ![dashboard-inspector] Dashboards and budgets
  - @i1b __@i1c* Operating margin__ KPI
  - @i2 __@i2b Budgets__ and variance reports
- @i3 ![commission-win] Pay and divisions
  - @i3b __@i3c* Incentive pay__ on quarterly sales
  - @i4 Monthly __@i4b terminal reports__
small KPI: key performance indicator
--- @ext
# Measures __@ti3 outside the company__
buckets h=190
- @e1 ![loan] Lenders and ratings
  - @e1b __@e1c* Debt covenants__ in loan terms
  - @e2 __@e2b Credit ratings__ and loan rates
- @e3 ![shareholders] Markets and peers
  - @e3b __@e3c Analysts' forecasts__ for issuers
  - @e4 Margins of __@e4b rival carriers__
--- @src
# Where auditors find __@ti4 what management watches__
doc Planning sources ;; Bear Partners LLP
- @sr1 __@sr1b* Board minutes__ | Approved budgets, bonuses, and strategic plans
- @sr2 __@sr2b* Loan agreements__ | Exact covenant formulas and default triggers
- @sr3 __@sr3b* Variance reports__ | Monthly targets versus actual terminal results
--- @why
# Why auditors read __@ti5 every performance measure__
[left 38]
image audit 1:1 w=480
[right]
list
- (x@w1) @w1 Not to grade __@w1b=yellow management skill__
- (v@w2) @w2 Spot __@w2b* pressure__ to hit hard targets
- (v@w3) @w3 Catch __@w3b* unexpected trends__ or results
- (v@w4) @w4 Identify misstatement and __@w4b* fraud risk__
```

Meet [ti1] Kodiak Freight Corp. [tr] It operates [trb] 180 regional delivery trucks. [pr] It's private, so [prb] AICPA standards apply, [bp] and [bpb] Bear Partners LLP is planning the Year 2 audit. [pc0] Public issuers under [pc1] PCAOB standards follow the same core rule. [int] First, look [ti2] inside Kodiak Freight. [i1] Executives track [i1b] [i1c] operating margin as their core {KPI|K P I}, [i2] and review [i2b] budgets and monthly variance reports. [i3] Managers earn [i3b] [i3c] incentive pay on quarterly sales, [i4] tracked in monthly [i4b] terminal reports. [ext] Next, look [ti3] outside the company. [e1] The bank enforces [e1b] [e1c] debt covenants, [e2] and [e2b] credit ratings drive borrowing costs. [e3] For public companies, [e3b] [e3c] analysts set earnings targets, [e4] alongside comparisons with [e4b] rival carriers. [src] How do you uncover [ti4] what management watches? [sr1] Read [sr1b] board minutes for approved budgets, bonus plans, and strategic moves. [sr2] Read [sr2b] loan agreements for exact covenant formulas. [sr3] And scan monthly [sr3b] variance reports across divisions. [why] Keep in mind why auditors study [ti5] every measure. [w1] Never to grade [w1b] management skill. [w2] Always to spot [w2b] pressure from hard targets, [w3] catch [w3b] unexpected trends, [w4] and flag misstatement and [w4b] fraud risk.

## Two bank covenants on the edge (covenant)

```screen
# Covenant one: __@ti1 interest coverage__
[left 36]
image bank 1:1 w=450
[right]
big @ic0 Operating income ÷ interest: __@ic1* at least 3.0__
eq @ic2 __@ic2b $3,100,000__ | @ic3 ÷ __@ic3b $1,000,000__ | @ic4 = ((@ic4b **3.10**))
text @ic5 Safe on paper, just __@ic5b=yellow 0.10 above__ the bank's floor
--- @rep
# One hidden repair bill __@ti2=yellow breaks the loan__
table If $250,000 of repairs is | Capitalized | Expensed
- @r1 Operating income | $3,100,000 | @r1b __@r1c $2,850,000__
- @r2 Interest expense | $1,000,000 | $1,000,000
- (total) @r3 Coverage ratio | ((@r3a=black 3.10)) | @r3b ((@r3c=black 2.85))
text @r4 At __@r4b=yellow* 2.85__, Kodiak Freight Corp. violates its loan covenant
--- @cur1
# Covenant two: __@ti3 the current ratio__
[left 36]
image loan 1:1 w=450
[right]
big @cr0 Current assets ÷ current liabilities: __@cr1* at least 1.50__
eq @cr2 __@cr2b $6,000,000__ | @cr3 ÷ __@cr3b $3,900,000__ | @cr4 = ((@cr4b **1.54**))
text @cr5 Barely clear of the bank's __@cr5b=yellow 1.50 minimum__
--- @cur2
# Reclassifying one note __@ti4=yellow triggers default__
table Kodiak Freight Corp. | As reported | Corrected
- @c1 Current assets | $6,000,000 | $6,000,000
- @c2 Current liabilities | $3,900,000 | @c2b __@c2c $4,300,000__
- (total) @c3 Current ratio | ((@c3a=black 1.54)) | @c3b __@c3c=yellow* 1.40__
text @c4 A __@c4b $400,000 note__ due in 6 months was parked in long-term debt
--- @dir
# Know __@ti5 which way__ the pressure pushes
table tight Accounting move | Current ratio | Matches pressure?
- @d1 Current debt shown as long-term | __@d1b Raises ratio__ | __@d1c* Yes__
- @d2 Current assets shown as noncurrent | Lowers ratio | @d2b __@d2c=yellow No__
- @d3 Year 2 sales pushed to Year 3 | Lowers ratio | @d3b __@d3c=yellow No__
- @d4 Long-term debt shown as current | Lowers ratio | @d4b __@d4c=yellow No__
```

Put numbers on Kodiak Freight's two bank covenants. [ic0] Covenant one tests [ti1] interest coverage, operating income divided by interest expense, which must stay [ic1] at least 3.0. [ic2] Kodiak reports [ic2b] $3,100,000 of operating income [ic3] on [ic3b] $1,000,000 of interest, [ic4] giving [ic4b] 3.10. [ic5] That sits just [ic5b] 0.10 above the floor. [rep] Now suppose $250,000 of routine repairs got capitalized instead of expensed. [r1] Correct it, and operating income falls to [r1b] [r1c] $2,850,000. [r2] Interest stays $1,000,000. [r3] Coverage drops from [r3a] 3.10 to [r3b] [r3c] 2.85, [r4] so one hidden bill [ti2] [r4b] breaks the loan. [cur1] Covenant two tests [ti3] the current ratio: [cr0] current assets divided by current liabilities must stay [cr1] at least 1.50. [cr2] Reported current assets are [cr2b] $6,000,000 [cr3] over [cr3b] $3,900,000 of current liabilities, [cr4] giving [cr4b] 1.54, [cr5] barely above [cr5b] 1.50. [cur2] [c4] But a [c4b] $400,000 bank note due in six months was parked in long-term debt. [c1] Current assets stay $6,000,000. [c2] Moving that note back raises current liabilities to [c2b] [c2c] $4,300,000, [c3] dropping the ratio from [c3a] 1.54 to [c3b] [c3c] 1.40, [ti4] triggering default. [dir] Always trace [ti5] which way pressure runs. [d1] Showing current debt as long-term [d1b] raises the ratio, so [d1c] yes, that fits the pressure. [d2] Moving current assets to noncurrent, [d3] pushing Year 2 sales into Year 3, [d4] or shifting long-term debt into current all lower the ratio, so [d2b] [d2c] [d3b] [d3c] [d4b] [d4c] pressure runs the other way.

## Bonus pressure and odd patterns (bonus)

```screen
# Four days left, __@ti1=yellow $350,000 short__
[left 36]
image channel-stuffing-crates 1:1 w=460
[right]
stack max=8000000 Quarterly bonus target: $8,000,000
- @bn1 green 7650000 __@bn1b $7,650,000__ ;; By December 27
- @bn2 (hatch) 350000 __@bn2b=yellow $350,000__ ;; Short
text @bn3 Pressure to pull Year 3 loads // into December: __@bn3b* cutoff__
--- @tm
# Freight leaves __@ti2=yellow in Year 3__, booked in Year 2
timeline 25.4..36.4 pad=0
- year gray 25.4..32 Year 2
- year green 32..36.4 Year 3
- @tm1 27 w=290 December 27 ;; $350,000 short
- @tm2 31 w=310 __@tm2b=yellow December 31__ ;; Invoice booked
- @tm3 34.2 w=310 __@tm3b January 3__ ;; Trucks leave dock
text @tm4 Assertions at risk: __@tm4b* cutoff__ and __@tm4c* occurrence__
--- @perf
# One hub hits budget __@ti3=yellow every single quarter__
columns h=430 $ lines=1
- (legend) gray Terminal budget, in thousands
- (legend) green Actual revenue, in thousands
- @q1 Q1 | 2400 | 2401
- @q2 Q2 | 2550 | 2551
- @q3 Q3 | 2700 | 2702
- @q4 Q4 | 2850 | ((@q4b 2851))
--- @clean
# Results that look __@ti4=yellow too clean__ raise questions
[left 38]
image audit 1:1 w=480
[right]
list plain
- @cl1 Freight sales bounce with __@cl1b weather and fuel__
- @cl2 Landing within $1,000 four times is __@cl2b=yellow* an outlier__
- @cl3 Ask who sets budgets and who __@cl3b records sales__
- @cl4 Test __@cl4b* quarter-end cutoff__ and late entries
```

Internal targets pull just as hard. Regional managers earn a bonus at $8,000,000 of quarterly revenue. [bn1] On December 27, the eastern hub sits at [bn1b] $7,650,000, [bn2] [ti1] [bn2b] $350,000 short with four days left, [bn3] putting [bn3b] cutoff under immediate pressure. [tm] Watch the calendar. [tm1] On December 27, sales are short. [tm2] An invoice gets booked on [tm2b] December 31, [tm3] even though the trucks don't roll off the dock until [tm3b] January 3, [ti2] in Year 3. [tm4] That puts both [tm4b] cutoff and [tm4c] occurrence at risk. [perf] Measures also expose strange patterns. Look at the northern hub. [q1] Quarter one beats budget by $1,000. [q2] Quarter two, $1,000. [q3] Quarter three, $2,000. [q4] Quarter four, [q4b] $1,000 again. It lands [ti3] right on budget every single quarter. [clean] Even good news that looks [ti4] too clean demands skepticism. [cl1] Trucking sales move with [cl1b] weather and fuel costs. [cl2] Landing within $1,000 four straight times is [cl2b] an outlier. [cl3] Ask who sets budgets and who [cl3b] records sales, [cl4] and test [cl4b] quarter-end cutoff and late entries.

## Four tests for every policy (policies)

```screen
# First, know the __@ti1 reporting framework__
[left 38]
image law-books 1:1 w=480
[right]
big Applicable framework
list plain
- @fw1 __@fw1b* U.S. GAAP__: most U.S. companies
- @fw2 __@fw2b* IFRS__: international filers
- @fw3 __@fw3b* Special-purpose__: tax or cash basis
- @fw4 Every policy must __@fw4b fit the framework__
small IFRS: International Financial Reporting Standards
--- @cov
# Which policies __@ti2 the auditor reviews__
doc Accounting policies to understand ;; Bear Partners LLP
- @pv1 __@pv1b* Revenue and inventory__ | Recognition timing and costing rules
- @pv2 __@pv2b* Depreciation and estimates__ | Useful lives and key assumptions
- @pv3 __@pv3b* Changes and new rules__ | Policy switches and newly adopted GAAP
--- @four
# Check every policy against __@ti3 four tests__
buckets h=190
- @t1 ![law-books] Rule and continuity
  - @t1b __@t1c* Appropriateness__: allowed by GAAP?
  - @t2 __@t2b* Consistency__: same each year?
- @t3 ![notes] Notes and judgment
  - @t3b __@t3c* Disclosure__: clear in the notes?
  - @t4 __@t4b* Estimates__: supportable inputs?
--- @pol
# Kodiak Freight Corp.'s __@ti4 five-year repair policy__
[left 38]
image truck-repair 1:1 w=480
[right]
big Routine maintenance on 180 trucks
list plain
- @rp1 Oil changes and tires __@rp1b=yellow capitalized__ // into truck cost
- @rp2 Same rule applied for __@rp2b five years straight__
- @rp3 Clearly described in __@rp3b the notes__
--- @test
# Consistency and notes __@ti5=yellow cannot save a bad rule__
fork
- @fk1 Applied consistently and // __@fk1b disclosed in notes__? ;; Five straight years, clear notes | No > Fix consistency or notes
- @fk2 (no) Allowed under __@fk2b U.S. GAAP__? ;; __@fk2c Routine repairs add no life__ | @fk3 No > __@fk3b=yellow* Inappropriate__: __@fk3c=yellow* expense it__
- (end) Policy passes
--- @imp
# What capitalizing $250,000 __@ti6 does to the statements__
table Statement line | Misstatement | Assertion
- @im1 Delivery trucks | __@im1b=yellow Overstated $250,000__ | __@im1c* Classification__
- @im2 Repair expense | __@im2b=yellow Understated $250,000__ | __@im2c* Completeness__
- @im3 Operating income | __@im3b=yellow Overstated $250,000__ | __@im3c=yellow Hides 2.85 coverage__
```

Now check the second source of risk: accounting policies. Start with the [ti1] applicable financial reporting framework. [fw1] Most U.S. companies use [fw1b] U.S. GAAP. [fw2] International filers use [fw2b] IFRS, or International Financial Reporting Standards. [fw3] Smaller entities may use a [fw3b] special-purpose framework like tax or cash basis. [fw4] Every policy must [fw4b] fit its framework. [cov] What policies does [ti2] the auditor review? [pv1] [pv1b] Revenue recognition and inventory costing, [pv2] [pv2b] depreciation and significant estimates, [pv3] plus [pv3b] policy changes and any new GAAP standards adopted this year. [four] Run every policy through [ti3] four tests: [t1] [t1b] [t1c] appropriateness under the framework, [t2] [t2b] consistency from period to period, [t3] [t3b] [t3c] clear disclosure in the notes, [t4] and supportable assumptions behind [t4b] significant estimates. [pol] Apply all four to [ti4] Kodiak Freight's repair policy. [rp1] For five years, it [rp1b] capitalized routine oil changes and tires into truck cost. [rp2] It followed that rule [rp2b] five years straight, [rp3] and explained it in [rp3b] the notes. [test] Walk down the fork. [fk1] Consistent and [fk1b] disclosed? Yes. [fk2] Appropriate under [fk2b] U.S. GAAP? [fk3] [fk3b] No. [fk2c] Routine maintenance keeps trucks running without adding useful life or capacity, so GAAP requires [fk3c] expensing it. [ti5] Consistency and clear notes never rescue an inappropriate policy. [imp] Look at [ti6] the misstatement from $250,000 of capitalized repairs. [im1] Trucks are [im1b] overstated, a [im1c] classification error. [im2] Repair expense is [im2b] understated, a [im2c] completeness error. [im3] And operating income is [im3b] overstated by $250,000, which [im3c] hides that 2.85 covenant breach.

## Useful lives, rates, and closures (deprec)

```screen
# Year 2 change: __@ti1 stretching truck lives__
table $12,000,000 fleet, zero salvage | Year 1: 5 years | Year 2: 8 years
- @dp1 Annual depreciation | ((@dp1a=black $2,400,000)) | @dp1b ((@dp1c $1,500,000))
- (total) @dp2 Operating income boost | | @dp2b __@dp2c* +$900,000__
text @dp3 Same trucks and miles, yet operating income jumps __@dp3b $900,000__
--- @bar
# __@ti2 $900,000 more profit__, zero extra loads
columns h=420 $ lines=1
- (legend) gray Year 1: 5-year useful life
- (legend) green Year 2: 8-year useful life
- @br1 Annual truck depreciation | ((@br1a=black 2400000)) | ((@br1b 1500000))
text @br2 Ask for __@br2b* fleet maintenance proof__ and check __@br2c* estimate-change disclosure__
--- @gw
# Estimate check: __@ti3=yellow a stale 8% discount rate__
[left 38]
image tilted-scale 1:1 w=480
[right]
big Goodwill impairment test
list plain
- @gw1 Market bond yields jumped __@gw1b +3 points__, // from 8% to __@gw1c* 11%__
- @gw2 Kodiak Freight Corp. kept last year's // __@gw2b=yellow 8% discount rate__
- @gw3 Ignores higher return investors demand
--- @chain
# How a low rate __@ti4=yellow hides goodwill impairment__
svg h=370
<trail y="152" stops="ch1 190, ch2 610, ch3 1020, ch4 1430" />
<g data-at="ch1"><icon name="trending-up" x="190" y="30" size="80" /><text x="190" y="236" text-anchor="middle" font-weight="500">Yields rise</text><text class="ax" x="190" y="296" text-anchor="middle">Market rates</text><text class="ax" x="190" y="346" text-anchor="middle">up 3 points</text></g>
<g data-at="ch2"><icon name="lock" x="610" y="30" size="80" /><text x="610" y="236" text-anchor="middle" font-weight="500" hl="ch2b">Rate stays 8%</text><text class="ax" x="610" y="296" text-anchor="middle">Too low for</text><text class="ax" x="610" y="346" text-anchor="middle">current risk</text></g>
<g data-at="ch3"><icon name="arrow-up-right" x="1020" y="30" size="80" /><text x="1020" y="236" text-anchor="middle" font-weight="500" hl="ch3b">Value too high</text><text class="ax" x="1020" y="296" text-anchor="middle">Present value</text><text class="ax" x="1020" y="346" text-anchor="middle">is overstated</text></g>
<g data-at="ch4"><icon name="eye-off" x="1430" y="30" size="80" /><text x="1430" y="236" text-anchor="middle" font-weight="500" hl="ch4b">Loss hidden</text><text class="ax" x="1430" y="296" text-anchor="middle">Impairment is</text><text class="ax" x="1430" y="346" text-anchor="middle">understated</text></g>
--- @scr
# Board approves closing a depot __@ti5 in Year 3__
[left 38]
image cognitive-bias-anchor 1:1 w=480
[right]
list plain
- @sc1 December, Year 2 minutes: close depot // and scrap __@sc1b $4,000,000__ of lifts
- @sc2 Year 3 closing date does __@sc2b=yellow* not delay__ // Year 2 impairment testing
- @sc3 Significant estimates must match // __@sc3b* current facts and yields__
```

Now test policy changes and estimates. [dp1] Kodiak Freight owns $12,000,000 of trucks with zero salvage value. On a 5-year life, Year 1 depreciation was [dp1a] $2,400,000. In Year 2, management [ti1] stretches useful lives to 8 years, [dp1b] cutting depreciation to [dp1c] $1,500,000. [dp2] Operating income jumps [dp2b] [dp2c] $900,000, [dp3] using the same trucks to add [dp3b] $900,000 on paper. [bar] [br1] Dropping depreciation from [br1a] $2,400,000 to [br1b] $1,500,000 adds [ti2] $900,000 without one extra load. [br2] Demand [br2b] fleet maintenance proof and check the [br2c] estimate-change disclosure. [gw] Next, test estimates on Kodiak Freight's warehouse goodwill. [gw1] Bond yields of similar risk jumped [gw1b] 3 percentage points, from 8% to [gw1c] 11%. [gw2] Yet Kodiak kept last year's [ti3] [gw2b] 8% discount rate, [gw3] ignoring what investors now require. [chain] Trace the direction so you never flip it. [ch1] Yields climb 3 points. [ch2] Management keeps the rate [ch2b] too low at 8%. [ch3] Discounting cash flows at a lower rate makes present value [ch3b] too high. [ch4] That inflated fair value [ch4b] understates or [ti4] hides goodwill impairment. [scr] Watch one more board-minute clue. [sc1] Suppose December, Year 2 minutes approve closing a depot [ti5] in Year 3 and scrapping [sc1b] $4,000,000 of lifts. [sc2] That future closing date does [sc2b] not postpone Year 2 impairment risk, because the decision happened in Year 2. [sc3] Significant estimates always have to rest on [sc3b] current facts and market yields, never last year's anchor.

## Connect pressure to assertions (connect)

```screen
# One map: from __@ti1 pressure to assertion__
table tight What Kodiak Freight Corp. watches | Risky choice | Assertion at risk
- @m1 Interest coverage >= 3.0 | Capitalize repairs; // stretch truck lives | __@m1b* Classification__, // __@m1c* valuation__
- @m2 Current ratio >= 1.50 | Park short note // in long-term debt | __@m2b* Classification__
- @m3 Quarterly revenue bonus | Book January loads // in December | __@m3b* Cutoff__, // __@m3c* occurrence__
- @m4 Profit and debt watch | Keep stale 8% // discount rate | __@m4b* Valuation__
--- @wp
# Document the links __@ti2 in the planning file__
doc Risk assessment summary ;; Bear Partners LLP, Year 2
- @wp1 Truck repairs | Vouch large __@wp1b* asset additions__
- @wp2 Bank debt | Inspect __@wp2b* maturity dates__ and covenants
- @wp3 Freight sales | Trace __@wp3b* year-end shipping logs__
- @wp4 Goodwill | Recalculate model at __@wp4b* 11% market rate__
--- @std
# Same risk lens for __@ti3 private and public audits__
buckets h=200
- @s1 ![law-books] Nonissuers (AICPA)
  - @s1b Study internal and // __@s1c external measures__
  - @s1d Check all __@s1e* four policy tests__
- @s2 ![board] Issuers (PCAOB)
  - @s2b Same core focus on // __@s2c pressure and policies__
  - @s2d Extra scrutiny on // __@s2e analyst forecasts__
```

Put Kodiak Freight on one map, straight from [ti1] pressure to assertion. [m1] Interest coverage at 3.0 pressures capitalizing repairs or stretching lives, hitting [m1b] classification and [m1c] valuation. [m2] Current ratio at 1.50 pressures classifying a 6-month note as long-term, hitting [m2b] classification. [m3] The revenue bonus pulls January loads into December, hitting [m3b] cutoff and [m3c] occurrence. [m4] And profit pressure keeps an 8% discount rate, hitting [m4b] valuation. [wp] Then document every link [ti2] in the planning workpaper, pairing each sign with a test: [wp1] vouch large [wp1b] asset additions, [wp2] inspect [wp2b] debt maturity dates and covenants, [wp3] trace [wp3b] year-end shipping logs, [wp4] and retest goodwill at [wp4b] 11%. [std] That same risk lens guides [ti3] private and public audits alike. [s1] Under AICPA standards, study [s1b] [s1c] internal and external measures and run [s1d] [s1e] all four policy tests. [s2] Under PCAOB standards for issuers, apply the same focus on [s2b] [s2c] pressure and policies, with added attention to [s2d] [s2e] public analyst forecasts.

## Reading pressure on one screen (recap)

```screen
# Measures and policies as signs of risk
recap
- @r1 :gauge: Measures | Spot __@z1* pressure__ and odd trends, not grade managers
- @r2 :compass: Direction | Know which way a ratio __@z2* pushes management__
- @r3 :activity: Odd trends | Hitting budget every quarter __@z3* demands questions__
- @r4 :scale: Appropriateness | Notes never save __@z4* a rule GAAP forbids__
- @r5 :sliders-horizontal: Policy shifts | Demand proof for longer lives and __@z5* estimate changes__
- @r6 :trending-up: Estimates | A too-low discount rate __@z6* understates impairment__
```

Keep these six rules close whenever you plan an audit. [r1] Read {KPIs|K P I's}, budgets, bonuses, and covenants to spot [z1] pressure and odd trends, not to grade managers. [r2] Check which way a ratio [z2] pushes management so you test the right risk. [r3] When a hub lands right on budget every quarter, treat it as an outlier that [z3] demands questions. [r4] Remember that consistency and clear disclosure never rescue [z4] a rule GAAP forbids. [r5] Demand real proof whenever management stretches asset lives or makes [z5] estimate changes. [r6] And test assumptions against the market, remembering that a discount rate kept too low [z6] understates impairment.

## Where to go next (outro)

Once you know the scoreboard a company plays for, you know which accounting lines to open first. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we set materiality for one sensitive item and for an odd year, and see how small mistakes can still change a reader's mind. [date] See you there.
