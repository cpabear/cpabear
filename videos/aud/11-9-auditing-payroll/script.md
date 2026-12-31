---
number: 11.9
title: Auditing payroll
subtitle: From the hiring file to the accrual, and ghosts on the payroll
bear: flag
voice: Rob
spoken: shine
strip: Controls | Ghosts | Analytics | Accrual
links: Auditing Debt and Equity: the chapter, practice questions, and simulations
---

## Why payroll is different (hook)

```screen
# Payroll runs on __@ti1 volume and controls__
[left 38]
image ghost-employee-payroll 1:1 w=480
[right]
big The payroll cycle
list plain
- @vol Recurring, __@v1* high-volume__ cash outflow
- @sod Relies on __@s1* segregation of duties__ // over checking every paycheck
- @gho Classic fraud: a __@g1=yellow* ghost employee__
--- @meet
# Meet __@ti2 Grizzly Services Co.__
[left 38]
image team 1:1 w=470
[right]
big Grizzly Services Co.
list plain
- @biz Regional __@b1 building maintenance__ firm
- @emp __@e1 85 workers__, paid every two weeks // by __@d1* direct deposit__
- @non Audited under __@g2* AICPA GAAS__
--- @two
# Two payroll risks __@ti3 every exam tests__
buckets h=190
- @ex ![ghost-employee-payroll] Existence and occurrence
  - @ex1 Fictitious or __@ex1b* terminated worker__ // left on the payroll
  - @ex2 Someone else collects the pay
- @co ![calendar] Completeness and cutoff
  - @co1 Wages earned in __@co1b* Year 1__, // paid in __@co1c Year 2__
  - @co2 Missing accrual understates // __@co2b* expense and liabilities__
```

Payroll is a [vol] recurring, [v1] high-volume cash outflow, so auditing payroll [ti1] relies on [sod] [s1] segregation of duties more than testing every check. [gho] The classic fraud is a [g1] ghost employee: a fake or former worker kept on payroll. [meet] We follow [ti2] Grizzly Services Co., [biz] a regional [b1] maintenance firm in Year 1. [emp] It pays [e1] 85 workers every two weeks by [d1] direct deposit, [non] audited by Bear and Partners under American Institute of Certified Public Accountants Generally Accepted Auditing Standards, or [g2] AICPA GAAS. [two] Watch [ti3] two core risks. [ex] Existence: [ex1] a fake or [ex1b] terminated employee kept on payroll [ex2] while someone pockets the pay. [co] Completeness and cutoff: [co1] wages earned in [co1b] Year 1 and paid in [co1c] Year 2, where skipping the accrual understates [co2] [co2b] expense and liabilities. [title] In this video, we will [controls] separate the three payroll jobs, [ghosts] trace the right direction to catch ghosts, [recalc] test pay math, taxes, and trends, [analytics] scan 100% of the payroll file with data analytics, and [accrual] calculate the year-end wage and tax accrual.

## Three jobs that must stay apart (controls)

```screen
strip 1
# Separate __@ti1 authorization, recording, and custody__
cards h=185
- @hr ![filing-cabinet] __@hr1* Human resources__ ;; HR authorizes hires, // exits, and pay rates
- @py ![pay-stubs] __@py1* Time and payroll__ ;; Records hours, computes // pay, keeps __@py2 register__
- @tr ![banker] __@tr1* Treasurer__ ;; Custody: funds bank // and releases pay
--- @def
# Why __@ti2 HR authorization__ is the main defense
[left 38]
image filing-cabinet 1:1 w=450
[right]
big Keep HR apart from payroll
list plain
- @d1 HR alone approves __@d1b* hires, // terminations, and pay rates__
- @d2 Payroll only computes pay for // __@d2b* HR-approved workers__
- @d3 No HR file means __@d3b* no ghost // can be added or paid__
--- @time
# Supervisors approve __@ti6 hours worked__
[left 38]
image overtime 1:1 w=450
[right]
big Timekeeping control
list plain
- @tm1 Department supervisors approve // __@tm1b* every time record__ before payroll runs
- @tm2 Payroll computes pay from // __@tm2b approved hours and HR rates__
- @tm3 Payroll __@tm3b=yellow* never signs or // distributes__ paychecks
--- @broke
# What went wrong at __@ti3 Grizzly Services Co.__
svg h=340
<g data-at="br1"><rect x="20" y="25" width="440" height="190" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="240" y="90" text-anchor="middle" font-weight="500">Payroll clerk</text><text x="240" y="142" text-anchor="middle" class="ax" hl="br1b=yellow*">Adds hires AND sets rates</text><text x="240" y="186" text-anchor="middle" class="ax">Prepares payroll register</text></g>
<path data-at="br2" d="M466 120H690M674 110L690 120L674 130" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<g data-at="br2"><rect x="698" y="25" width="420" height="190" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="908" y="90" text-anchor="middle" font-weight="500">Treasurer</text><text x="908" y="142" text-anchor="middle" class="ax">Reviews grand total</text><text x="908" y="186" text-anchor="middle" class="ax">$250,000 biweekly</text></g>
<path data-at="br3" d="M1124 120H1310M1294 110L1310 120L1294 130" fill="none" stroke="var(--text)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
<g data-at="br3"><rect x="1318" y="25" width="240" height="190" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="1438" y="110" text-anchor="middle" font-weight="500">Bank</text><text x="1438" y="160" text-anchor="middle" class="ax">Direct deposit</text></g>
<text data-at="br4" x="20" y="298" hl="br4b=yellow*">Incompatible duties: one clerk controls authorization and recording</text>
--- @fix
# Which change __@ti4 stops a ghost employee__?
table tight Proposed control change | Stops a ghost?
- @f1 Treasurer reviews payroll total | @f1b __@f1c=yellow* No__
- @f2 Second clerk recalculates gross pay | @f2b __@f2c=yellow* No__
- @f3 Switch to paper paychecks | @f3b __@f3c=yellow* No__
- @f4 __@f4b* HR alone adds hires and sets rates__ | @f4c __@f4d* Yes__
--- @chk
# Paper checks versus __@ti5 direct deposit__
buckets h=185
- @pc ![pay-window] Paid by paper check
  - @pc1 Observe a __@pc1b* surprise // paycheck distribution__
  - @pc2 Require __@pc2b photo ID__ // for every check
- @dd ![ai-schedule-magnifier] Paid by direct deposit
  - @dd1 Nothing to hand out // __@dd1b=yellow in person__
  - @dd2 __@dd2b* Data analytics__ over // the full file steps in
```

Step one: internal control. Strong payroll splits [ti1] three duties apart. [hr] [hr1] Human resources, or HR, authorizes hires, exits, pay rates, and deductions. [py] [py1] Timekeeping and payroll record hours, compute pay, [py2] and maintain the register. [tr] The [tr1] treasurer funds the payroll account and releases pay. [def] Keeping [ti2] HR authorization separate from payroll is the main defense against ghosts. [d1] When HR alone approves [d1b] hires, exits, and pay rates, [d2] payroll only computes pay for [d2b] HR-approved workers. [d3] Without an HR file, [d3b] no ghost can get paid. [time] Strong timekeeping also checks [ti6] hours worked. [tm1] Supervisors approve [tm1b] every timecard before payroll runs. [tm2] Payroll matches [tm2b] approved hours to HR rates, [tm3] and payroll [tm3b] never signs checks or releases bank transfers. [broke] Look what broke at [ti3] Grizzly Services Co. [br1] The payroll clerk can [br1b] add hires and set rates while preparing the payroll register. [br2] The treasurer only approves the $250,000 total [br3] before direct deposits leave the bank. [br4] That gives one clerk [br4b] incompatible duties across authorization and recording. [fix] Know [ti4] which change stops a ghost. [f1] Reviewing the total? [f1b] [f1c] No, one ghost hides in $250,000. [f2] Recalculating gross pay? [f2b] [f2c] No, ghost math can be exact. [f3] Switching to paper checks? [f3b] [f3c] No, the clerk can still add names. [f4] Letting [f4b] HR alone add hires and set rates? [f4c] [f4d] Yes, that stops the scheme. [chk] Also note [ti5] how payment method changes our test. [pc] With paper checks, observe a [pc1] [pc1b] surprise distribution [pc2] checking [pc2b] photo ID. [dd] With direct deposit, there are [dd1] [dd1b] no checks to hand out, [dd2] so [dd2b] full-file data analytics takes over.

## Catching ghosts: direction matters (ghosts)

```screen
strip 2
# __@ti1* Direction__ decides what your test proves
svg h=260
<g data-at="dr1"><rect x="20" y="60" width="380" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="210" y="128" text-anchor="middle" font-weight="500">Payroll register</text></g>
<g data-at="dr1"><rect x="1160" y="60" width="380" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="1350" y="128" text-anchor="middle" font-weight="500">HR hiring files</text></g>
<arrow x="424" y="82" width="712" class="green" data-at="dr2" text="Existence: catches ghosts" size="34" />
text @dr2b Start from __@dr2c* who got paid__, trace to HR hire forms and approved rates
--- @back
# Going the other way tests __@ti6 completeness__
svg h=260
<g data-at="dr3"><rect x="20" y="60" width="380" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="210" y="128" text-anchor="middle" font-weight="500">Payroll register</text></g>
<g data-at="dr3"><rect x="1160" y="60" width="380" height="110" rx="8" fill="#ffffff" stroke="var(--text)" stroke-width="4" /><text x="1350" y="128" text-anchor="middle" font-weight="500">HR hiring files</text></g>
<arrow x="424" y="82" width="712" way="back" class="gray" data-at="dr4" text="Completeness: misses ghosts" size="34" />
text @dr4b Confirms every real worker got paid, but __@dr4c=yellow* never finds a ghost__
--- @miss
# Why starting in HR __@ti2=yellow misses every ghost__
[left 38]
image audit 1:1 w=460
[right]
list
- (v@m1) @m1 Start at __@m1b* payroll register__, // trace to HR hire forms
- (x@m2) @m2 Start at HR files: // __@m2b=yellow* wrong direction__
- @m3 A ghost has __@m3b=yellow* no HR file__ // to sample from
--- @reg
# Testing __@ti3 25 names__ from December's register
[left 58]
doc December payroll register ;; Grizzly Services Co.
- @r1 24 sampled workers | __@r1b Matched HR hire files__
- @r2 (hl@r2b) #25 Devon Brooks | __@r2c=yellow* $2,400 paid, no HR file__
[right]
image pay-stubs 1:1 w=360
text @r3 Starting from paid names // caught __@r3b* an unapproved payee__
--- @who
# Meet __@ti4=yellow a ghost on the payroll__
[left 40]
image ghost-employee-payroll 1:1 w=470
[right]
doc HR file check ;; Devon Brooks
- @w1 Hire form | __@w1b=yellow* None__
- @w2 Pay rate approval | __@w2b=yellow* None__
- @w3 Tax form (W-4) | __@w3b=yellow* None__
- @w4 Biweekly deposit | __@w4b $2,400__
--- @kinds
# Two kinds of __@ti5 ghost employees__
cards h=195
- @k1 ![ghost-employee-payroll] __@k1b* Fictitious person__ ;; Never hired by HR, // invented in payroll
- @k2 ![filing-cabinet] __@k2b* Former worker__ ;; Terminated in HR, // never removed from pay
```

Step two: catching ghosts, where [ti1] direction decides what your test proves. [dr1] Put the payroll register on the left and HR files on the right. [dr2] Tracing from the payroll register to HR files tests existence and occurrence. [dr2b] Starting from [dr2c] who got paid and checking HR hire forms catches ghosts. [back] Going backward tests [ti6] completeness instead. [dr3] [dr4] Tracing from HR files to the payroll register [dr4b] confirms every real employee got paid, yet [dr4c] never finds a ghost. [miss] Never mix those directions, because starting in HR [ti2] misses every ghost. [m1] Always sample from the [m1b] payroll register. [m2] Starting in HR is the [m2b] wrong direction for fraud, [m3] because a ghost has [m3b] no HR file to select. [reg] We sample [ti3] 25 workers from Grizzly Services Co.'s December register. [r1] Twenty-four [r1b] match signed HR hire forms and approved pay rates. [r2] Name twenty-five, [r2b] Devon Brooks, shows [r2c] $2,400 paid with no HR file. [r3] Sampling paid names caught [r3b] an unapproved payee. [who] Checking HR on [ti4] Devon Brooks: [w1] [w1b] no hire form, [w2] [w2b] no pay approval, [w3] and [w3b] no W-4 tax form, [w4] yet [w4b] $2,400 left every two weeks. [kinds] Remember [ti5] two types of ghosts: [k1] a [k1b] fictitious person invented in payroll, [k2] or a [k2b] former worker kept on payroll after termination.

## Paychecks, taxes, and trends (recalc)

```screen
# Recalculate pay for __@ti1 real employees__
[left 58]
doc Paycheck test ;; Samir Patel (December)
- @p1 Rate × hours | $40 × 80 hrs
- @p2 Gross pay | __@p2b $3,200__
- @p3 Tax withholdings (20%) | (640)
- (total) @p4 Net pay | ((@p4b $2,560))
[right]
image receipts 1:1 w=360
text @p5 Recalculation tests // __@p5b* accuracy__, not existence
--- @why
# Why clean math __@ti2=yellow never rules out a ghost__
fork
- @q1 Do gross pay and taxes __@q1b compute right__? ;; $3,200 less $640 = $2,560 | @q1+0.5 No > Math error
- @q2 (no) Does HR have a __@q2b signed hire file__? ;; Missing for Devon Brooks | @q2+0.5 No > __@q2c=yellow* Ghost employee__
- (end) Valid, accurate paycheck
--- @tax
# Verify __@ti3 payroll taxes__ withheld and paid
[left 38]
image w2 1:1 w=450
[right]
list
- (v@t1) @t1 Verify income and __@t1b* FICA taxes__ // were withheld properly
- (v@t2) @t2 Trace tax deposits to bank // for __@t2b* timely remittance__
--- @liab
# Unremitted payroll taxes are __@ti5 liabilities__
[left 38]
image safe 1:1 w=450
[right]
big Year-end tax liabilities
list plain
- @l1 Employee taxes withheld // but __@l1b* not yet remitted__
- @l2 Unpaid __@l2b* employer payroll taxes__ // on Year 1 wages
--- @dept
# Analytical review by __@ti4 department and month__
columns h=390 $
- @c1 Aug | 500,000
- @c2 Sep | 500,000
- @c3 Oct | 510,000
- @c4 green Nov | 540,000
- @c5 green Dec | 540,000
text @c6 Compare to __@c6b* headcount, prior periods, and budgets__
```

Next, we test accuracy, payroll taxes, and monthly trends for [ti1] real employees. [p1] Take Samir Patel in our sample: $40 an hour across 80 approved hours [p2] gives [p2b] $3,200 of gross pay. [p3] Subtract 20% tax withholdings of $640, [p4] leaving [p4b] $2,560 net pay. [p5] Recalculation tests [p5b] accuracy, never existence. [why] See why [ti2] clean math never rules out a ghost. [q1] Gross pay, withholdings, and net pay can [q1b] compute with zero error. [q2] Yet if HR has no [q2b] signed hire file for that person, it is still a [q2c] ghost employee. [tax] Next, test [ti3] payroll taxes: [t1] verify federal and state income taxes plus Federal Insurance Contributions Act, or [t1b] FICA, taxes were withheld accurately, [t2] and trace tax payments to bank statements for [t2b] timely remittance. [liab] Remember year-end [ti5] tax liabilities: [l1] employee taxes withheld from paychecks but [l1b] not yet remitted, [l2] plus unpaid [l2b] employer payroll taxes on Year 1 wages, are both current liabilities. [dept] Pair detail testing with analytical review [ti4] by department and month. [c1] Maintenance payroll ran $500,000 in August, [c2] $500,000 in September, [c3] $510,000 in October, [c4] then jumped to $540,000 in November [c5] and December even though department headcount fell. [c6] Comparing payroll to [c6b] headcount, prior periods, and budgets spots unexplained spikes immediately.

## Scanning 100% with data analytics (analytics)

```screen
strip 3
# Scan __@ti1 the entire payroll file__, not a sample
[left 38]
image ai-schedule-magnifier 1:1 w=460
[right]
big Three full-file scans
list numbers
- @a1 __@a1b* Shared bank account__ // or street address
- @a2 Employees with __@a2b=yellow* $0 withholdings__
- @a3 Pay dated __@a3b=yellow* after HR termination__
--- @hit1
# Scan hit 1: __@ti5=yellow shared bank account__
[left 40]
image ghost-employee-payroll 1:1 w=460
[right]
doc Fictitious worker ;; Devon Brooks
- @h1 Bank account | __@h1b=yellow* Matches payroll clerk__
- @h2 Tax withholdings | __@h2b=yellow* $0__
- @h3 Year 1 total | __@h3b 10 runs × $2,400 = $24,000__
--- @hit2
# Scan hit 2: __@ti2=yellow paid after termination__
table tight Scheme uncovered | Runs | Total paid
- @k1 Devon Brooks (fictitious) | 10 | $24,000
- @k2 __@k2b Elena Ortiz__ (left Oct 15) | 5 | __@k2c 10,000__
- (total) @k3 __@k3=arrow Suspected payroll fraud__ | | ((@k3b $34,000))
--- @act
# Found possible fraud: __@ti3 what happens next__?
[left 38]
image board 1:1 w=460
[right]
list numbers
- @n1 Tell an __@n1b* appropriate level of // management__ (above the clerk)
- @n2 Report control gaps and fraud // to __@n2b* those charged with governance__
- @n3 Reassess __@n3b* fraud risk__ across // the rest of the audit
--- @fix2
# One clean workflow __@ti4 closes the door__
svg h=330
<trail y="150" stops="s1 190, s2 590, s3 990, s4 1390" />
<g data-at="s1"><icon name="user-plus" x="190" y="62" size="50" /><text x="190" y="216" text-anchor="middle" hl="s1b*">HR approves</text><text x="190" y="264" text-anchor="middle" class="ax">Hires and exits</text></g>
<g data-at="s2"><icon name="lock" x="590" y="62" size="50" /><text x="590" y="216" text-anchor="middle" hl="s2b">Master file locked</text><text x="590" y="264" text-anchor="middle" class="ax">HR updates only</text></g>
<g data-at="s3"><icon name="calculator" x="990" y="62" size="50" /><text x="990" y="216" text-anchor="middle" hl="s3b">Payroll runs</text><text x="990" y="264" text-anchor="middle" class="ax">Approved hours</text></g>
<g data-at="s4"><icon name="landmark" x="1390" y="62" size="50" /><text x="1390" y="216" text-anchor="middle" hl="s4b">Treasurer pays</text><text x="1390" y="264" text-anchor="middle" class="ax">Funds bank</text></g>
```

Finding one ghost in a 25-employee sample tells us not to stop at sampling. Step three is data analytics over [ti1] 100% of the Year 1 payroll file. Run three focused scans. [a1] First, search for workers sharing a [a1b] bank account or street address. [a2] Second, flag any worker with [a2b] zero tax withholdings, because fraudsters do not want stolen pay sent to the IRS. [a3] Third, compare pay dates to HR exit dates for payments [a3b] after termination. [hit1] Look at [ti5] scan hit one: [h1] Devon Brooks shares a bank account [h1b] with the payroll clerk, [h2] has [h2b] zero withholdings, [h3] and collected 10 runs at $2,400 each, totaling [h3b] $24,000. [hit2] And [ti2] scan hit two: [k1] besides Devon's $24,000, [k2] [k2b] Elena Ortiz left on October 15 yet received five more runs at $2,000 each, adding [k2c] $10,000 routed to a changed account. [k3] Suspected payroll fraud totals [k3b] $34,000. [act] Once you spot possible fraud, [ti3] act carefully. [n1] Report it to an [n1b] appropriate level of management at least one level above the clerk, never tipping off the suspect. [n2] Inform [n2b] those charged with governance of significant control deficiencies and relevant fraud. [n3] And reassess [n3b] fraud risk across the rest of the audit. [fix2] Proper segregation [ti4] prevents both schemes: [s1] [s1b] HR approves every hire and termination, [s2] the [s2b] master file locks out payroll clerks, [s3] [s3b] payroll runs approved timecards, [s4] and the [s4b] treasurer releases funds.

## Accrued payroll at year-end (accrual)

```screen
strip 4
# Pay periods rarely end on __@ti1 December 31__
[left 38]
image calendar 1:1 w=460
[right]
big First payroll of Year 2
list plain
- @p1 Covers __@p1b 10 working days__
- @p2 Gross pay: __@p2b $250,000__
- @p3 __@p3b* 6 working days__ in Year 1
- @p4 __@p4b 4 working days__ in Year 2
--- @tl
# Split the pay period __@ti2 across year-end__
timeline 0..10 pad=0
- @t0 year gray 0..6 Year 1
- @t0 year gray 6..10 Year 2
- @t1 6 w=320 __@t1b December 31__ ;; Year 1 ends
- @t2 9.95 w=280 __@t2b Payday__ ;; $250,000
- @t3 span green 0..6 __@t3b* 6 days: Year 1__
- @t4 span gray 6..10 __@t4b 4 days: Year 2__
--- @math
# Calculate __@ti6 accrued wages__ from the split
stack max=250000 First Year 2 payroll: $250,000
- @m1 green 150000 __@m1b* $150,000__ ;; 6 days in Year 1 (accrue)
- @m2 gray 100000 __@m2b $100,000__ ;; 4 days in Year 2
eq @e1 $250,000 | @e2 × 6/10 | @e3 = [g:**$150,000**]
--- @tx
# Add __@ti3 employer payroll taxes__ too
stack max=162000 Year 1 payroll accrual: $162,000
- @x1 gray 150000 $150,000 ;; Accrued wages
- @x2 green 12000 __@x2b* $12,000__ ;; Employer payroll taxes (8%)
note @x3 Check unremitted withholdings ;; December withholdings not yet sent // are __@x3b* current liabilities__ too
--- @je
# The adjusting entry on __@ti4 December 31, Year 1__
journal December 31, Year 1
- @j1 Dr Wages expense | 150,000
- @j2 Dr Payroll tax expense | 12,000
- @j3 Cr Accrued wages payable | 150,000
- @j4 Cr Accrued payroll taxes payable | 12,000
text @j5 Skip this entry, and __@j5b=yellow* expenses and liabilities__ are both understated by $162,000
--- @flip
# Change one fact: __@ti5 four days__ in Year 1
table tight First Year 2 payroll ($250,000) | 6 days | 4 days
- @v1 Accrued wages | $150,000 | @v1b __@v1c $100,000__
- @v2 Employer payroll taxes (8%) | 12,000 | @v2b 8,000
- (total) @v3 __@v3=arrow Total Year 1 accrual__ | $162,000 | @v3b ((@v3c $108,000))
--- @ver
# Three checks on __@ti7 every payroll accrual__
cards h=190
- @vr1 ![pay-stubs] __@vr1b* First Year 2 register__ ;; Agree the total // gross pay amount
- @vr2 ![calendar] __@vr2b* Check the calendar__ ;; Count working days // in each year
- @vr3 ![audit] __@vr3b* Prior-year balance__ ;; Compare for major // unexplained swings
```

Step four is accrued payroll. Because [ti1] pay periods rarely end on December 31, companies almost always owe unpaid wages at year-end. [p1] Grizzly Services Co.'s first Year 2 payroll covers [p1b] 10 working days [p2] totaling [p2b] $250,000 of gross pay. [p3] [p3b] Six working days fell in December of Year 1, [p4] and [p4b] four fell in January of Year 2. [tl] Put that pay period [ti2] on a timeline: [t0] Year 1 closes at [t1] [t1b] December 31, [t2] [t2b] payday lands on day ten for $250,000, [t3] [t3b] six working days belong in Year 1, [t4] and [t4b] four belong in Year 2. [math] Now [ti6] compute accrued wages: [e1] take $250,000 [e2] times six tenths [e3] to get [m1] [m1b] $150,000 accrued at December 31, [m2] leaving [m2b] $100,000 as Year 2 wages expense. [tx] Do not stop at gross wages: [ti3] add related employer payroll taxes. [x1] On top of $150,000 of accrued wages, [x2] an 8% employer payroll tax adds [x2b] $12,000, totaling $162,000. [x3] Also verify any December employee withholdings not yet remitted, because those are [x3b] current liabilities too. [je] Here is the [ti4] December 31 adjusting entry: [j1] debit wages expense $150,000, [j2] debit payroll tax expense $12,000, [j3] credit accrued wages payable $150,000, [j4] and credit accrued payroll taxes payable $12,000. [j5] Skipping this entry understates both [j5b] expenses and liabilities by $162,000. [flip] Now change one fact: if only [ti5] four working days fell in Year 1, [v1] four tenths of $250,000 yields [v1b] [v1c] $100,000 of accrued wages, [v2] plus [v2b] $8,000 of employer payroll tax, [v3] totaling [v3b] [v3c] $108,000. [ver] Close out [ti7] every payroll accrual with three quick checks: [vr1] agree gross pay to the [vr1b] first Year 2 payroll register, [vr2] count working days against [vr2b] the calendar, [vr3] and compare the accrual with the [vr3b] prior-year balance.

## Auditing payroll on one screen (recap)

```screen
strip off
# Controls, ghosts, analytics, and the year-end accrual
recap
- @r1 :shield-check: Segregation | __@z1* HR authorizes__, payroll records, treasurer pays
- @r2 :arrow-left-right: Catch ghosts | Trace __@z2* register to HR files__ (existence)
- @r3 :calculator: Recalculation | Tests __@z3* accuracy__, never existence
- @r4 :scan-search: Analytics | __@z4* Shared banks, $0 tax, post-exit pay__
- @r5 :calendar-clock: Cutoff math | First Year 2 payroll × __@z5* Year 1 days__
- @r6 :landmark: Payroll taxes | Accrue __@z6* employer taxes__ and __@z7* withholdings__
```

Here is auditing payroll on one screen. [r1] Keep the three payroll jobs separate: [z1] HR authorizes hires and rates, payroll records, and the treasurer releases cash. [r2] Catch ghost employees by tracing from the [z2] payroll register to HR files, testing existence. [r3] Recalculation checks [z3] accuracy of gross pay, taxes, and net pay, never whether a worker exists. [r4] With direct deposit, scan 100% of payroll for [z4] shared bank accounts, zero withholdings, and pay after termination. [r5] Compute accrued wages from the first Year 2 payroll times the [z5] Year 1 fraction of working days. [r6] And include [z6] employer payroll taxes alongside unremitted [z7] withholdings.

## Where to go next (outro)

Strong HR controls keep ghosts off the payroll, and a quick cutoff check keeps year-end liabilities complete. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we reconcile what vendors say we owe, and test what management charged to expense. [date] See you there.
