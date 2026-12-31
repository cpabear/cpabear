---
number: 4.9
title: Compare the // retirement plans
subtitle: Five plans side by side, from an IRA to a pension
bear: coins
voice: Rob
spoken: shine
strip: IRAs | 401(k) | SEP & SIMPLE | Defined benefit
links: Personal Financial Planning: the chapter, practice questions, and a simulation
---

## Five plans, one comparison schedule (hook)

```screen
# Five retirement plans answer __@ti1 four questions__
[left 40]
image roth-trad-buckets 1:1 w=480
[right]
big @five From an IRA to a pension
list plain
- @q1 __@q1b Who is eligible__: individual, small firm, or solo owner
- @q2 __@q2b How much fits__: employee deferrals, employer match, catch-ups
- @q3 __@q3b Who bears the risk__: employee or employer
- @q4 __@q4b What rules apply__: vesting, loans, and early withdrawals
--- @gabe
# Meet __@ti2 one owner__ comparing all five in 2026
[left 38]
image owner 1:1 w=470
[right]
big @gb Gabe, age 52, single (24% bracket)
list plain
- @co Sole owner of // __@co2 Kodiak Design Inc.__ (an S corporation)
- @sal W-2 salary: __@s120 $120,000__, with no other employees yet
- @idx Limits are indexed yearly; // we use __@y26* 2026 limits__ as facts
```

Choosing a retirement plan goes far beyond Traditional versus Roth. An earlier video showed that your tax rate at withdrawal decides between pretax and Roth. Here, we compare [five] the five major plan structures side by side, answering [ti1] four questions on every exam comparison schedule: [q1] [q1b] who qualifies for each plan, [q2] [q2b] how much money fits inside, [q3] [q3b] who bears the investment risk, [q4] and [q4b] what rules govern vesting, loans, and early access. [gabe] Meet [ti2] Gabe. [gb] Gabe is 52, single, and in the 24% bracket. [co] He is the sole owner of [co2] Kodiak Design Inc., an S corporation, [sal] paying himself a [s120] $120,000 W-2 salary in 2026 with no other employees yet; note that S corporation distributions never count as earned income for retirement plans. [idx] Dollar limits index yearly, so the exam gives them as facts; we use [y26] 2026 limits here. [title] In this video, we'll compare [iras] Traditional and Roth IRAs, [plan401k] 401(k) and Solo 401(k) plans, [sepsimple] small-employer plans, and [pension] defined benefit pensions, then assemble [schedule] the full comparison schedule.

## Traditional and Roth IRAs (iras)

```screen
strip 1
# Individual IRAs share __@ti1 one combined limit__
cards h=220
- @tr ![piggybank] __@tr+0.2 Traditional IRA__ ;; Deductible unless covered // by a plan and __@tr2 MAGI too high__
- @ro ![safe] __@ro+0.2 Roth IRA__ ;; Never deductible; direct // contributions __@ro2 phase out__
eq @lim 2026 limit: $7,500 + $1,100 age-50 catch-up | @tot = ((@i86 **$8,600**))
small @conv Combined limit; due April 15 (no extensions)
--- @convb
# Roth conversions ignore income caps, __@ti2 not the pro rata rule__
[left 38]
image tax-shelter 1:1 w=450
[right]
big @bk Backdoor Roth conversion rules
list plain
- @bk1 __@bk1b Anyone can convert__ a Traditional IRA to Roth, // at any income, with __@bk1c no 10% extra tax__
- @bk2 __@bk2b=yellow* Pro rata trap__: combines all Traditional, // SEP, and SIMPLE IRAs (not 401(k)s)
- @bk3 Each conversion starts its own // __@bk3b 5-year clock__ for early withdrawals
--- @rules
strip done 1 @i86b $8,600
# Know the IRA rules on __@ti3 withdrawals, RMDs, and loans__
[left 38]
image calendar 1:1 w=450
[right]
big @ir Key IRA mechanics
list plain
- @ear Early withdrawal before 59½: __@e10=yellow* 10% extra tax__ // (Roth returns __@rcb contributions first__)
- @rmd Traditional IRA __@rm2 RMDs__ start at 73 (75 if born 1960+); // Roth IRA has __@rm3* none during life__
- @lon IRAs __@ln0=yellow* cannot make loans__ to the owner
- @gb1 Gabe's IRA ceiling at age 52: __@i86b $8,600__
```

Start with individual accounts: [tr] Traditional IRAs and [ro] Roth IRAs. Both share [ti1] one combined annual limit. [lim] For 2026, the base limit is $7,500 plus a $1,100 catch-up at age 50 or older, [tot] totaling [i86] $8,600, [conv] due April 15 with no extensions. A Traditional IRA is deductible unless the taxpayer or spouse has a workplace plan and [tr2] modified AGI exceeds the phase-out range; nondeductible contributions create basis. A Roth IRA is never deductible, and direct contributions [ro2] phase out at higher modified AGI. [convb] What if a high earner wants money in a Roth IRA anyway? [bk] Watch [ti2] the Roth conversion rules. [bk1] [bk1b] Anyone can convert a Traditional IRA to a Roth at any income, with [bk1c] no 10% early tax, though conversions cannot be undone. [bk2] The [bk2b] pro rata trap aggregates all Traditional, {SEP|sep}, and {SIMPLE|simple} IRAs at year-end, so existing pretax IRA balances make most of a backdoor conversion taxable, whereas a 401(k) stays outside that pool. [bk3] And each conversion starts its own [bk3b] five-year clock before age {59½|59 and a half}. [rules] Keep [ir] three IRA rules straight on [ti3] withdrawals, required distributions, and loans. [ear] Pulling earnings before {59½|59 and a half} triggers a [e10] 10% extra tax, though Roth IRAs return [rcb] contributions first, tax-free and penalty-free, and exceptions waive only the 10% tax. [rmd] Traditional IRAs require [rm2] {RMDs|R M D's} at 73, or 75 if born in 1960 or later; Roth IRAs have [rm3] no lifetime RMDs. [lon] IRAs [ln0] cannot make loans. [gb1] At [i86b] $8,600, an IRA is only a starter bucket.

## 401(k) and Solo 401(k) plans (plan401k)

```screen
strip 2
# In a Solo 401(k), Gabe contributes __@ti1 as employee and employer__
stack max=65000 Gabe's 2026 Solo 401(k) on a $120,000 W-2 salary (age 52)
- @emp green 24500 __@v24 $24,500__ ;; Employee deferral
- @er gray 30000 __@v30 $30,000__ ;; Employer (25% of W-2)
- @cup green 8000 __@v8 $8,000__ ;; Age-50 catch-up
eq @sum $24,500 + $30,000 + $8,000 | @k62 = ((@t625 **$62,500**))
small @cap7 Base cap is $72,000 before catch-ups; Roth 401(k) has no lifetime RMDs since 2024
--- @catch
# Catch-ups jump at __@ti2 ages 60-63__, with __@ti3 Roth rules__
timeline 50..65 pad=90
- @a50 50 __@t50 Age 50+__ ;; $8,000 catch-up
- @s60 span green 60..63 __@t60* $11,250__
- @a64 64 __@t64 Age 64+__ ;; Back to $8,000
text @sup Ages 60 through 63 jump to a __@sup2* $11,250 super catch-up__ ($65,750 for Gabe)
note @r150 New for 2026: mandatory Roth catch-up ;; Prior-year FICA wages from the employer over __@w150=yellow* $150,000__: 401(k) catch-ups must be __@rth Roth__.
--- @perks
strip done 2 @k625 $62,500
# Three __@ti4 401(k) advantages__ over an IRA
cards h=220
- @ln ![banker] __@ln+0.2 Plan loans__ ;; Lesser of __@ln5* $50,000__ or // greater of 50% vested or $10,000
- @ro ![check] __@ro+0.2 Direct rollover__ ;; Avoids mandatory __@w20=yellow* 20% withholding__ // and the 60-day clock
text @a55 Extras: __@a55b* age-55 separation exception__ (no 10% tax), still-working RMD delay, and __@k625 $62,500__ shelter
```

Now scale up to a 401(k). With no other employees, Gabe opens a Solo 401(k) and contributes [ti1] wearing both hats. [emp] As employee, he defers [v24] $24,500 from W-2 pay by December 31. [er] As employer, Kodiak Design Inc. adds 25% of his W-2 wages, or [v30] $30,000, [cap7] keeping the $54,500 base well within the $72,000 annual cap. [cup] At age 52, he adds an [v8] $8,000 catch-up. [sum] Add all three, [k62] and Gabe shelters [t625] $62,500, with a Roth 401(k) option carrying no lifetime RMDs since 2024. [catch] Watch two catch-up rules. [a50] At [t50] age 50 and up, the 2026 catch-up is $8,000. [s60] At [ti2] ages 60 through 63, [t60] it jumps to [sup] [sup2] $11,250, pushing Gabe's Solo 401(k) to $65,750, [a64] before returning to $8,000 at [t64] age 64. [r150] Starting in 2026, [ti3] employees whose prior-year FICA wages from that employer exceeded [w150] $150,000 must make 401(k) catch-ups as [rth] Roth. Gabe's $120,000 stays under, keeping his catch-up pretax. [perks] Employer 401(k) plans also beat IRAs on [ti4] three access rules. [ln] Plans may lend up to the lesser of [ln5] $50,000 or the greater of half the vested balance or $10,000; on a $90,000 balance with $70,000 vested, the limit is $35,000. [ro] Direct rollovers skip mandatory [w20] 20% withholding, whereas indirect rollovers force you to replace that 20% out of pocket within 60 days. [a55] Leaving a job at [a55b] age 55 or older waives the 10% early tax on that plan, non-5% owners delay RMDs from a current employer's plan while still working, and Gabe locks in [k625] $62,500.

## SEP and SIMPLE IRAs (sepsimple)

```screen
strip 3
# Small-employer IRA plans: __@ti1 SEP__ versus __@ti2 SIMPLE__
buckets h=190
- @sep ![coins] SEP IRA (Simplified Employee Pension)
  - @sp1 __@sp1b Employer only__: up to 25% of W-2 (cap $72,000)
  - @sp2 __@sp2b Discretionary__, 100% vested; __@sp2c=yellow* no catch-up__
  - @sp3 Gabe at $120,000 W-2: __@sp30* $30,000__ (extended due date)
- @smp ![w2] SIMPLE IRA (100 or fewer employees)
  - @sm1 Employee deferral: __@sm1b $17,000__ + __@sm1c $4,000__ (50+)
  - @sm2 __@sm2b* Mandatory employer__: 3% match or 2% nonelective
  - @sm3 Gabe (3% match = $3,600): __@sm24* $24,600__
--- @traps
# Two exam traps on __@ti3 SEP and SIMPLE__ IRAs
[left 38]
image calculator-tape 1:1 w=450
[right]
list plain
- @se __@se1 Sole proprietor SEP__: effective rate is // __@se2* 20%__ after half of SE tax // ($100,000 profit: $92,935 × 20% = __@se3 $18,587__)
- @t25 __@t25b SIMPLE IRA 2-year penalty__: early withdrawal // in first 2 years triggers __@t25c=yellow* 25% extra tax__ // (and __@t25d no age-55 exception__)
--- @hire
strip done 3 @cost $30,000 / $24,600
# What if Gabe __@ti4 hires three employees__ ($60,000 each)?
[left 40]
image team 3:2 w=480
[right]
table Cost on $180,000 staff pay | Staff cost
- @h1 SEP IRA (same 25% for all) | ((@c45=black $45,000))
- @h2 SIMPLE IRA (3% match) | ((@c54 $5,400))
- @h3 SIMPLE IRA (2% nonelective) | ((@c36 $3,600))
text @cost Solo 401(k) ends once staff join; // __@h4* payroll shifts the winner__
```

Small employers often skip 401(k) testing and choose IRA-based plans: [ti1] a {SEP|sep} IRA or [ti2] a {SIMPLE|simple} IRA, both defined contribution plans with 100% immediate vesting. [sep] A {SEP|sep}, or Simplified Employee Pension, is [sp1] [sp1b] employer-only, up to 25% of W-2 pay capped at $72,000. [sp2] Deposits are [sp2b] discretionary and can wait until the extended return due date, with [sp2c] no employee deferral and no catch-up. [sp3] On Gabe's $120,000 salary, a {SEP|sep} hits [sp30] $30,000. [smp] A {SIMPLE|simple} IRA covers employers with 100 or fewer staff. [sm1] For 2026, workers defer [sm1b] $17,000 plus [sm1c] $4,000 at age 50 or older, or $5,250 at ages 60 to 63. [sm2] Each year the employer must contribute a [sm2b] 3% dollar-for-dollar match or a 2% nonelective deposit for every eligible worker. [sm3] With a $3,600 match, Gabe puts in [sm24] $24,600. [traps] Watch [ti3] two classic traps. [se] For a [se1] sole proprietor, the {SEP|sep} reduces its own base, turning 25% into [se2] 20% of net profit after subtracting half of self-employment tax; on $100,000 profit, that equals [se3] $18,587. [t25] And in a [t25b] {SIMPLE|simple} IRA, an early withdrawal during the first two years carries a [t25c] 25% extra tax instead of 10%, with [t25d] no age-55 exception because it is still an IRA. [hire] Now suppose Gabe [ti4] hires three employees earning $60,000 each, ending his Solo 401(k). [h1] A 25% {SEP|sep} requires the same rate for everyone, costing [c45] $45,000 for staff. [h2] A {SIMPLE|simple} 3% match costs at most [c54] $5,400, [h3] or [c36] $3,600 at 2% nonelective. [cost] Once [h4] staff arrive, payroll reshapes the decision.

## Defined benefit pension plans (pension)

```screen
strip 4
# A defined benefit plan promises __@ti1 a formula__, not a contribution
[left 38]
image retired 1:1 w=450
[right]
table Feature | Defined contribution | Defined benefit
- @p1 Benefit | Account balance | __@p1b* Years × pay formula__
- @p2 Investment risk | Employee | __@p2b=yellow* Employer__
- @p3 Annual cost | Predictable % | __@p3b Variable, potentially large__
- @p4 Portability | Portable (rollover) | __@p4b=yellow Generally not portable__
--- @trade
strip done 4 @db95 $95,000+
# High deductions, in exchange for __@ti2 mandatory funding__
[left 36]
image scale 1:1 w=420
[right]
big @db Gabe at 52: up to __@db95* $95,000__ a year
list plain
- @d1 Not capped by 25% or // the __@d1b $72,000__ DC ceiling
- @d2 Funded by an actuary, with // __@d2b annual actuarial fees__
- @d3 Best for __@d3b older, high-profit owners__
- @d4 Risk if profits dip: __@d4b=yellow* mandatory funding__
```

All four plans so far are defined contribution plans where employees bear investment risk. The fifth option flips the model: [ti1] a defined benefit pension plan. [p1] Instead of a fixed deposit, the employer promises a retirement benefit [p1b] set by a formula of years of service and pay. [p2] That shifts [p2b] investment risk squarely onto the employer. [p3] Market drops force bigger deposits, making cost [p3b] variable and potentially large. [p4] And traditional pensions are [p4b] generally not portable when workers leave. [trade] Why open one? [db] Because an actuary calculates funding backward from the promised benefit, at age 52 Gabe's deductible deposit could reach [db95] $95,000 a year. [d1] It is not capped by 25% of pay or the [d1b] $72,000 defined contribution ceiling. [d2] The trade-off is [ti2] mandatory funding and [d2b] annual actuarial fees. [d3] It shines for [d3b] older owners with steady, high profits and few or younger staff. [d4] If revenue swings, [d4b] mandatory funding can squeeze the business.

## The comparison schedule (schedule)

```screen
strip off
# Gabe's 2026 shelter at __@ti1 age 52__ on a $120,000 W-2
columns h=320 max=105000 $
- @c1 gray IRA | ((@v1=black 8600))
- @c2 gray SIMPLE // IRA | ((@v2=black 24600))
- @c3 gray SEP // IRA | ((@v3=black 30000))
- @c4 gray Solo // 401(k) | ((@v4=black 62500))
- @c5 green Defined // benefit | ((@v5 95000))
text @sav At 24%, the Solo 401(k) saves __@s15* $15,000__ in income tax vs. __@s72 $7,200__ for a SEP
--- @grid
# Five plans on __@ti2 one comparison schedule__
table tight Plan | Funded by | Catch-up | Risk & vesting | Best fit
- @g1 IRA | Individual | $1,100 | Employee; 100% | Starter
- @g2 SIMPLE | Emp + 3%/2% | $4,000 | Employee; 100% | Small + staff
- @g3 SEP IRA | Employer | __@g3n=yellow None__ | Employee; 100% | Flexible
- @g4 401(k) / Solo | Both hats | $8k / $11.25k | Employee; vests | __@g4b* Max DC__
- @g5 Pension | Employer | Built in | __@g5b=yellow Employer__; vests | __@g5c* Older owner__
```

Put all five side by side for Gabe [ti1] at age 52 on his $120,000 W-2 salary. [c1] An IRA stops at [v1] $8,600. [c2] A {SIMPLE|simple} IRA reaches [v2] $24,600. [c3] A {SEP|sep} IRA hits [v3] $30,000. [c4] A Solo 401(k) more than doubles the {SEP|sep} to [v4] $62,500 by stacking employee deferral, employer share, and catch-up. [c5] And a defined benefit pension can reach [v5] $95,000 or more. [sav] At Gabe's 24% marginal rate, choosing a Solo 401(k) over a {SEP|sep} saves [s15] $15,000 of federal income tax against [s72] $7,200. [grid] Here is the complete [ti2] five-plan comparison schedule. [g1] IRAs are simple starter buckets with the smallest cap. [g2] {SIMPLE|simple} IRAs control employer payroll cost when a small business has staff. [g3] {SEP|sep} IRAs offer flexible, discretionary employer deposits with [g3n] no catch-up. [g4] 401(k) and Solo 401(k) plans deliver [g4b] the highest defined contribution shelter, plan loans, and ages 60 to 63 super catch-ups. [g5] And defined benefit pensions put investment risk on the [g5b] employer to unlock the largest deductions for [g5c] older, high-income owners.

## The whole thing on one screen (recap)

```screen
# Five retirement plans, __@ti1 rule by rule__
recap
- @r1 :piggy-bank: Trad / Roth IRA | @r1b Combined limit; __@z1* no loans__; Roth skips RMDs
- @r2 :layers: 401(k) / Solo | @r2b Both hats; __@z2* ages 60-63 super catch-up__
- @r3 :alert-triangle: 2026 Roth rule | @r3b Prior FICA over __@z3=yellow* $150,000__: Roth catch-up
- @r4 :briefcase: SEP IRA | @r4b Employer only, __@z4* 25% W-2 (20% SE)__; same rate
- @r5 :users: SIMPLE IRA | @r5b Up to 100 staff; 3% / 2%; __@z5=yellow* 25% 2-yr tax__
- @r6 :landmark: Defined benefit | @r6b Formula benefit; __@z6* employer bears risk__
```

Here are all six takeaways [ti1] on one screen. [r1] Traditional and Roth IRAs share one combined limit, allow [r1b] [z1] no loans, and Roth IRAs skip lifetime RMDs while conversions follow the pro rata rule. [r2] A 401(k) or Solo 401(k) stacks employee and employer deposits, allows plan loans, and adds [r2b] [z2] a larger catch-up at ages 60 through 63. [r3] Starting in 2026, prior-year FICA wages over [r3b] [z3] $150,000 make 401(k) catch-ups Roth only. [r4] A {SEP|sep} IRA is employer-only, up to [r4b] [z4] 25% of W-2 pay or 20% of adjusted net self-employment profit, same rate for every eligible worker. [r5] A {SIMPLE|simple} IRA covers firms up to 100 staff, mandates a 3% match or 2% nonelective deposit, and charges a [r5b] [z5] 25% early tax during the first two years. [r6] And a defined benefit pension promises a formula benefit where [r6b] [z6] the employer bears investment risk for the largest deduction.

## Where to go next (outro)

Match the plan to the owner's age, profit, and staff count, and the right choice stands out immediately. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] Next up, we look at getting money back out of these accounts through annuities, rollovers, and early withdrawal rules. [date] See you there.
