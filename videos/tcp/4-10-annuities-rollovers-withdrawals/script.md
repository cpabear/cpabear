---
number: 4.10
title: Annuities, rollovers, // and early withdrawals
subtitle: Getting money out of retirement accounts without extra tax
bear: piggy
voice: Rob
spoken: shine
strip: Annuities | Rollovers | Early penalty | Exceptions
links: Personal Financial Planning: the chapter, practice questions, and a simulation
---

## How money leaves an account (hook)

```screen
# Getting money out has __@ti1 its own tax rules__
cards h=220
- @an ![retired] __@an+0.2 Annuities__ ;; Split payments, or // earnings first
- @ro ![roth-trad-buckets] __@ro+0.2 Rollovers__ ;; Direct moves, or // a 60-day clock
- @ew ![piggybank] __@ew+0.2 Early withdrawals__ ;; A 10% tax, and // __@exc narrow exceptions__
--- @cost
# One wrong box on a form costs __@ti2 $1,600__
[left 38]
image bank 1:1 w=460
[right]
big @ex Leaving a job with an __@e80 $80,000__ 401(k)
list plain
- @dir Direct rollover to an IRA: ((@d0 $0)) __@d0w withheld__
- @ind Paid to you instead: ((@d16=black $16,000)) __@w20=yellow* withheld at 20%__
- @pen Miss replacing it in 60 days: __@p16=yellow* $1,600 extra tax__
--- @why
# Every rule answers __@ti3 two questions__
[left 38]
image safe 1:1 w=460
[right]
list numbers
- @q1 How much of the IRA or plan payout // is __@q1b* taxable income__?
- @q2 Does the __@q2b=yellow* 10% additional tax__ // apply before age 59½?
```

Getting money into a retirement plan or annuity is only half the job. [ti1] Getting it back out has its own rules, and the path you pick sets the tax bill. [an] With an annuity, the split between basis and growth changes once payments start. [ro] With a rollover, how the money moves decides whether the IRS withholds a fifth of it. [ew] Before age 59 and a half, early withdrawals add a 10% tax unless one of the law's [exc] narrow exceptions applies. [cost] One wrong box can cost [ti2] $1,600. [ex] Leave a job with an [e80] $80,000 pretax 401(k). [dir] Pick a direct rollover to an IRA, and [d0] zero is [d0w] withheld. [ind] Take the check yourself, and the plan holds back [w20] 20%, or [d16] $16,000. Miss replacing it within 60 days under 59 and a half, [pen] and it adds [p16] $1,600 in extra tax. [why] Every rule answers [ti3] two questions: [q1] what is [q1b] taxable income, [q2] and does the [q2b] 10% additional tax apply? [title] In this video, we'll cover [annuity] annuitized payments, [lifo] early annuity withdrawals, [direct] direct and 60-day rollovers, [oneper] the one-per-year IRA limit, [penalty] early penalties, [except] statutory exceptions, and [age55] the age 55 rollover trap.

## Annuities and the exclusion ratio (annuity)

```screen
strip 1
# A nonqualified annuity is bought __@ti1 after tax__
[left 38]
image retired 1:1 w=460 | @no Nora
[right]
table Nora's fixed annuity |
- @paid Paid in, after tax | __@p90 $90,000__
- @mo Pays her each month | __@m1 $1,000__ for life
- @exp Expected return, IRS table | ((@e150=black $150,000))
- @grow Earnings over her life | __@g60 $60,000__
--- @ratio
# The __@ti2 exclusion ratio__ splits every payment
stack max=150000 Expected return: $150,000
- @inv gray 90000 __@i90 $90,000__ ;; Her after-tax investment
- @ern green 60000 __@e60 $60,000__ ;; Tax-deferred earnings
eq @eq1 $90,000 ÷ $150,000 | @eq2 = ((@r60 60%))
text @nm __@nm2* Exclusion ratio__: investment in the contract ÷ expected return
--- @pay
# Every $1,000 check splits __@ti3 60% and 40%__
stack max=1000 One monthly payment: $1,000
- @tf gray 600 __@tf6 $600__ ;; Tax-free return of investment
- @tx green 400 ((@tx4 $400)) ;; Ordinary income
table Nora's first year, 12 payments | Amount
- @y1 Tax-free recovery | __@y72 $7,200__
- @y2 Ordinary income | ((@y48 $4,800))
- (total) @y3 Total received | $12,000
--- @after
strip done 1 @all 100% taxed
# Once basis is back, __@ti4 every dollar is taxed__
timeline 0..18 pad=0
- @t0 span green 0..12.5 60% tax-free, 40% taxed
- @t1 12.5 w=420 __@m150 Month 150__ ;; All $90,000 recovered
- @t2 span gray 12.5..18 __@all* 100% ordinary income__
text @over Outliving the table? Payments keep coming, and __@full=yellow* all $1,000 is taxable__
```

Start with an annuity. A nonqualified fixed or variable annuity is bought [ti1] after tax outside any retirement plan, with no contribution limit and tax-deferred growth. [no] Nora, age 70, [paid] pays [p90] $90,000 for a fixed annuity [mo] paying [m1] $1,000 a month for life. [exp] IRS tables set her expected return at [e150] $150,000, [grow] leaving [g60] $60,000 of earnings. [ratio] Because she annuitized, [ti2] the exclusion ratio splits every check. [inv] Compare her [i90] $90,000 investment [ern] to the $150,000 total, holding [e60] $60,000 of earnings. [eq1] [eq2] $90,000 divided by $150,000 is [r60] 60%. [nm] [nm2] That exclusion ratio is the tax-free share. [pay] Each $1,000 check splits [ti3] 60 and 40: [tf] [tf6] $600 tax-free, [tx] [tx4] $400 ordinary income. [y1] Over 12 checks in year one, she excludes [y72] $7,200 [y2] and taxes [y48] $4,800 [y3] of her $12,000. [after] [t0] That split holds for 12 and a half years. [t1] By [m150] month 150, her $90,000 is back. [t2] After that, [ti4] [all] every dollar is ordinary income. [over] Outlive the table, and [full] all $1,000 a month is taxable.

## Withdrawals before annuitization (lifo)

```screen
# Before annuitizing, __@ti1 earnings come out first__
[left 38]
image piggybank 1:1 w=460
[right]
big @ben Ben, age 51, holds a variable annuity
list plain
- @b1 Paid in, after tax: __@b50 $50,000__
- @b2 Value today: __@b75 $75,000__ (__@b25 $25,000__ earnings)
- @b3 Withdraws __@w30* $30,000__ without annuitizing
--- @lifo
# Nonqualified annuities use __@ti2 LIFO ordering__
stack max=75000 Ben's annuity: $75,000
- @s1 green 25000 __@s25 $25,000__ ;; Earnings come out first
- @s2 gray 50000 $50,000 ;; His investment comes out last
- (mark) @mk 30000 $30,000 withdrawn
table Ben's $30,000 withdrawal | Amount
- @r1 Ordinary income, earnings first | ((@o25 $25,000))
- @r2 Tax-free return of basis | $5,000
- @r3 10% additional tax, under 59½ | ((@t25=black $2,500))
--- @cmp
# Compare how __@ti3 three accounts__ order a withdrawal
buckets h=190
- @c1 ![piggybank] Nonqualified annuity
  - @c1a __@l1=yellow* Earnings first__ (LIFO)
  - @c1b Taxed before basis returns
- @c2 ![roth-trad-buckets] Roth IRA
  - @c2a __@l2* Contributions first__
  - @c2b Then conversions, then earnings
- @c3 ![university] 529 plan
  - @c3a __@l3* Pro rata mix__
  - @c3b Share of basis and earnings
--- @fees
# Never buy an annuity __@ti4=yellow inside an IRA__
[left 38]
image receipts 1:1 w=460
[right]
big @dup The IRA already defers tax
list plain
- @f1 Mortality and expense charges // __@f1b beat mutual funds__
- @f2 __@f2b=yellow* Surrender charges__ lock up cash
- @f3 Adds cost with __@f3b=yellow* no extra tax benefit__
```

Pull cash out before turning on lifetime payments, and the rule flips: [ti1] earnings come out first. [ben] Ben, age 51, holds a nonqualified variable deferred annuity. [b1] He put in [b50] $50,000 after tax, [b2] it grew to [b75] $75,000 with [b25] $25,000 of earnings, [b3] and he withdraws [w30] $30,000 without annuitizing. [lifo] Nonqualified annuities follow [ti2] LIFO ordering: last in, first out. [s1] All [s25] $25,000 of earnings leave [s2] before a single dollar of his investment returns. [mk] On his $30,000 withdrawal, [r1] [o25] $25,000 is ordinary income [r2] and only the last $5,000 is a tax-free return of basis. [r3] Because Ben is under age 59 and a half, the 10% additional tax hits the taxable $25,000, adding [t25] $2,500. [cmp] The exam loves comparing [ti3] three accounts side by side. [c1] A nonqualified annuity pays out [c1a] [l1] earnings first, [c1b] so tax hits right away. [c2] A Roth IRA works in reverse: [c2a] [l2] regular contributions return first, tax-free and penalty-free, [c2b] before conversions and earnings. [c3] And a 529 plan splits each distribution [c3a] [l3] pro rata [c3b] between contributions and earnings. [fees] One quick planning check: [dup] avoid buying an annuity [ti4] inside an IRA or 401(k). [f1] Annuities carry mortality and expense charges [f1b] well above mutual funds [f2] plus [f2b] surrender charges, [f3] adding cost with [f3b] no extra tax deferral.

## Direct transfers and 60-day rollovers (direct)

```screen
strip 2
# __@ti1 How the money moves__ decides the withholding
svg h=460
<g data-at="d1"><icon name="building-2" x="120" y="34" size="76" /><text x="120" y="158" text-anchor="middle" font-weight="500">401(k) plan</text></g>
<road y="72" from="240" to="1340" class="green" data-at="d1" />
<g data-at="d1"><icon name="landmark" x="1460" y="34" size="76" class="green" /><text x="1460" y="158" text-anchor="middle" font-weight="500">Traditional IRA</text></g>
<g data-at="d2"><text x="790" y="42" text-anchor="middle" hl="d2+0.2">Direct rollover: $0 withheld, $0 tax</text></g>
<wave y="218" data-at="i1" />
<g data-at="i1"><icon name="building-2" x="120" y="294" size="76" /><text x="120" y="418" text-anchor="middle" font-weight="500">401(k) plan</text></g>
<road y="332" from="240" to="680" data-at="i1" />
<g data-at="i1"><icon name="user" x="790" y="294" size="76" /><text x="790" y="418" text-anchor="middle" font-weight="500">Ben</text></g>
<road y="332" from="900" to="1340" data-at="i2" />
<g data-at="i2"><icon name="landmark" x="1460" y="294" size="76" /><text x="1460" y="418" text-anchor="middle" font-weight="500">Traditional IRA</text></g>
<g data-at="i1+0.4"><text class="ax" x="460" y="302" text-anchor="middle" hl="i1b=yellow">20% withheld</text></g>
<g data-at="i2+0.4"><text class="ax" x="1120" y="302" text-anchor="middle" hl="i2b=yellow">60-day deadline</text></g>
--- @trap
# An employer plan must withhold __@ti2=yellow* 20%__
[left 38]
image check 1:1 w=460
[right]
stack max=80000 Ben's $80,000 pretax 401(k)
- @chk gray 64000 __@c64 $64,000__ ;; Check to Ben
- @wh green 16000 ((@c16 $16,000)) ;; 20% to IRS
text @full To roll over all $80,000, Ben must // __@rep* replace $16,000 from other cash__
--- @cases
# What Ben deposits within __@ti3 60 days__ decides the tax
table Ben's $80,000 payout | Rolled over | Taxable | 10% tax
- @a1 Check only | $64,000 | ((@a1t $16,000)) | ((@a1p=black $1,600))
- @a2 Adds $6,000 cash | $70,000 | ((@a2t $10,000)) | ((@a2p=black $1,000))
- @a3 Adds $16,000 cash | __@a3r* $80,000__ | ((@a3t $0)) | $0
text @cred The $16,000 withheld is __@cred2 credited on Ben's return__ either way
--- @lesson
strip done 2 @dir2 $0 withheld
# Always pick a __@ti4 direct transfer__
[left 38]
image safe 1:1 w=460
[right]
big @dir2 Straight from trustee to trustee
list plain
- @s1 No __@s1b=yellow 20% withholding__
- @s2 No __@s2b=yellow 60-day clock__ to miss
- @s3 No need to raid __@s3b personal savings__
```

Now Ben leaves Kodiak Corp. and wants to move his $80,000 pretax 401(k) into a traditional IRA. [ti1] How the money moves decides the withholding. [d1] In a direct trustee-to-trustee rollover, Kodiak's plan sends the money straight to the IRA custodian: [d2] zero withheld, zero tax. [i1] If the plan writes the check to Ben instead, it triggers [i1b] mandatory 20% federal withholding [i2] and starts a [i2b] 60-day rollover deadline. [trap] Here is the [ti2] 20% trap. [chk] Ben receives a check for [c64] $64,000, [wh] while [c16] $16,000 goes straight to the IRS. [full] Yet the entire $80,000 counts as distributed, so to roll over every dollar, Ben must [rep] replace $16,000 from other cash within 60 days. [cases] Look at his three choices inside [ti3] 60 days. [a1] Deposit only the $64,000 check, and the missing [a1t] $16,000 is ordinary income plus [a1p] $1,600 in extra 10% tax. [a2] Add $6,000 of savings for $70,000, and [a2t] $10,000 is taxable plus a [a2p] $1,000 penalty. [a3] Replace the full $16,000 to deposit [a3r] $80,000, and taxable income drops to [a3t] zero. [cred] In every case, the $16,000 withheld is not lost: it is [cred2] credited as tax paid on Form 1040, generating a refund if nothing is owed. [lesson] Better yet, always pick a [ti4] [dir2] direct transfer: [s1] no [s1b] 20% withholding, [s2] no [s2b] 60-day clock, [s3] and no dipping into [s3b] personal savings.

## The one-per-year IRA rollover rule (oneper)

```screen
# Indirect IRA rollovers: __@ti1=yellow* one per 12 months__
[left 38]
image calendar 1:1 w=460
[right]
big @one One 60-day rollover // across __@all* all your IRAs__
list plain
- @c1 Counts traditional, Roth, // SEP, and SIMPLE IRAs __@c1b together__
- @c2 Runs __@c2b 12 rolling months__, // not by calendar year
- @c3 A second indirect move is // __@c3b=yellow* a taxable distribution__
--- @exempt
# Three moves that __@ti2 do not count__
buckets h=200
- @no ![handover] Unlimited moves
  - @n1 __@n1b* Direct trustee-to-trustee__ transfers
  - @n2 Employer __@n2b 401(k) to IRA__ rollovers
  - @n3 __@n3b Roth conversions__
- @yes ![calendar] Limited to one per year
  - @y1 __@y1b=yellow* 60-day indirect__ // IRA-to-IRA rollovers
```

Moving money between IRAs adds [ti1] the one-per-year rollover rule. [one] You get only one 60-day indirect IRA-to-IRA rollover in any 12-month period, [all] across all of your IRAs combined. [c1] Traditional, Roth, {SEP|sep}, and {SIMPLE|simple} IRAs all count [c1b] as one pool, not one rollover per account. [c2] The clock runs [c2b] 12 rolling months from the date you received the first payout, not by calendar year. [c3] Take a second indirect payout inside 12 months, and it becomes [c3b] a taxable distribution and an excess contribution if deposited. [exempt] Thankfully, three common moves [ti2] never count against that limit. [no] [n1] [n1b] Direct trustee-to-trustee IRA transfers are unlimited. [n2] Rollovers from an employer [n2b] 401(k) into an IRA do not count. [n3] Neither do [n3b] Roth conversions. [yes] Only [y1] [y1b] 60-day indirect IRA-to-IRA rollovers hit the cap.

## The 10% early withdrawal penalty (penalty)

```screen
strip 3
# Before age __@ti1 59½__, IRA and 401(k) payouts cost extra
timeline 48..79 pad=0
- @e1 span gray 48..59.5 __@p10=yellow* 10% additional tax__ on taxable part
- @a55 55 ^ w=320 __@k55 Age 55__ ;; Employer plans only
- @a59 59.5 w=320 __@k59* Age 59½__ ;; 10% penalty ends
- @a73 73 w=340 __@k73 Ages 73 to 75__ ;; RMDs begin
--- @two
# Two accounts carry __@ti2 extra traps__
buckets h=190
- @ro ![roth-trad-buckets] Roth IRA conversion
  - @r1 Each conversion starts its own // __@r1b* 5-year clock__
  - @r2 Withdraw converted dollars early, // and __@r2b=yellow* 10% applies__
- @si ![hourglass] SIMPLE IRA
  - @s1 Within the __@s1b* first 2 years__ // of participation
  - @s2 Early withdrawal tax jumps // from 10% to __@s25=yellow* 25%__
--- @stays
strip done 3 @inc Income tax stays
# An exception __@ti3=yellow never waives income tax__
[left 38]
image worried 1:1 w=460
[right]
big @inc Pretax IRA and 401(k) payouts // are still __@inc2* ordinary income__
list plain
- @w1 An exception waives __@w1b only the 10%__
- @w2 Covers __@w2b only the dollars__ // spent on the qualified purpose
```

Now turn to the early withdrawal penalty itself. [e1] Withdraw taxable money from an IRA, 401(k), or annuity before [a59] [ti1] [k59] age 59 and a half, and you owe a [p10] 10% additional tax unless a statutory exception applies. [a55] [k55] Age 55 sits earlier on the line for employer plans alone, while [a73] [k73] ages 73 to 75 start required minimum distributions, or {RMDs|R M D's}, for traditional accounts. [two] Watch [ti2] two special penalty traps. [ro] On a Roth IRA conversion, [r1] each conversion starts its own [r1b] 5-year clock on January 1 of the conversion year. [r2] Pull converted taxable dollars early while under 59 and a half, and [r2b] the 10% tax hits even though you paid income tax when converting. [si] On a {SIMPLE|simple} IRA, [s1] withdraw during your [s1b] first two years of participation, [s2] and the penalty jumps from 10% to [s25] 25%. [stays] And keep one rule clear: [ti3] an exception never waives regular income tax. [inc] A pretax IRA or 401(k) withdrawal is still [inc2] ordinary income. [w1] Exceptions waive [w1b] only the 10% additional tax, [w2] and cover [w2b] only the dollars actually spent on the qualified purpose.

## Statutory exceptions to the 10% tax (except)

```screen
strip 4
# __@ti1 Six statutory exceptions__ to know
cards h=165
- @x1 ![medicine] __@x1b* Death or // disability__ ;; Both
- @x2 ![hospital] __@x2b* Medical over // 7.5% AGI__ ;; Both
- @x3 ![hourglass] __@x3b* Equal payments // (SEPP)__ ;; Both
- @x4 ![university] __@x4b* Higher // education__ ;; IRA only
- @x5 ![house] __@x5b* First home // ($10,000)__ ;; IRA only
- @x6 ![keys] __@x6b* Leave job // at 55+__ ;; 401(k) only
--- @ben35
# Watch how Ben's __@ti2 $35,000 IRA payout__ splits
table Ben, age 51, $0 IRA basis | Income | 10% tax
- @b1 Daughter's college tuition | $12,000 | @b1p __@b1z $0__
- @b2 Ben's first home, lifetime cap | 10,000 | @b2p __@b2z $0__
- @b3 Used car, no exception | 13,000 | @b3p ((@b3x $1,300))
- (total) @b4 __@b4a=arrow Total__ | ((@b35=black $35,000)) | ((@b13 $1,300))
--- @med
# Medical bills: only the part __@ti3 above 7.5% of AGI__
[left 38]
image hospital 1:1 w=460
[right]
table Ben's AGI is $80,000 | Amount
- @m1 Unreimbursed medical bills | $11,000
- @m2 Less 7.5% of $80,000 AGI | (6,000)
- (total) @m3 Penalty-free amount | ((@m5 $5,000))
text @m4 Even if Ben __@m4b* does not itemize__
--- @sepp
# Equal payments tap early __@ti4 over life__
[left 38]
image scale 1:1 w=460
[right]
big @sp Substantially equal periodic // payments (__@sp2* SEPP__)
list plain
- @sp3 Tied to your __@sp3b life expectancy__
- @sp4 Stop early, and // __@sp4b=yellow* past 10% penalties return__
```

Here are the [ti1] six statutory exceptions to know. The top row works for both IRAs and 401(k)s: [x1] [x1b] death or total and permanent disability, [x2] [x2b] unreimbursed medical expenses above 7.5% of AGI, [x3] and [x3b] substantially equal periodic payments, or {SEPP|S E P P}. The bottom row splits by account: [x4] [x4b] qualified higher education for the owner, a spouse, a child, or a grandchild [x5] and up to [x5b] $10,000 lifetime for a first home apply to IRAs only, [x6] while [x6b] leaving a job at age 55 or older applies to 401(k) plans only. [ben35] Try Ben's [ti2] $35,000 traditional IRA payout with zero basis. [b1] $12,000 for his daughter's college tuition: [b1p] [b1z] zero penalty. [b2] $10,000 for his first home: [b2p] [b2z] zero penalty. [b3] $13,000 for a car: [b3p] [b3x] $1,300 penalty. [b4] [b4a] All [b35] $35,000 is ordinary income, and the penalty is [b13] $1,300. [med] For medical bills, only the slice [ti3] above 7.5% of AGI qualifies. On $80,000 AGI, [m1] $11,000 of unreimbursed bills [m2] minus the $6,000 floor [m3] leaves [m5] $5,000 penalty-free, [m4] even if Ben takes the standard deduction and [m4b] does not itemize. [sepp] Finally, [sp] [sp2] {SEPP|S E P P} draws [ti4] steady annual payments [sp3] tied to [sp3b] life expectancy; [sp4] stop or change the schedule early, and [sp4b] retroactive 10% penalties return.

## The age 55 trap: 401(k) versus IRA (age55)

```screen
strip done 4 @lose 10% returns
# Rolling to an IRA at age 56 __@ti1=yellow loses the exception__
buckets h=210
- @k1 ![bank] Keep it in Polar Inc.'s 401(k)
  - @k2 Leaves Polar Inc. at __@k2b age 56__
  - @k3 Withdraws $40,000: ((@k0 $0)) __@k3b* penalty__
- @r1 ![roth-trad-buckets] Roll to an IRA first
  - @r2 IRAs have __@r2b=yellow* no age-55 exception__
  - @r3 Same $40,000: ((@r4=black $4,000)) __@lose=yellow* penalty__
--- @map
# Keep the __@ti2 two columns__ apart on the exam
table Exception to the 10% tax | 401(k) plan | Traditional IRA
- @e1 Death, disability, medical (>7.5% AGI), SEPP | __@e1a Yes__ | __@e1b Yes__
- @e2 Leave job in or after year turning 55 | __@e2a* Yes__ | __@e2b=yellow* No__
- @e3 Higher education expenses | __@e3a=yellow* No__ | __@e3b* Yes__
- @e4 First home, up to $10,000 | __@e4a=yellow* No__ | __@e4b* Yes__
text @sim A SIMPLE IRA is an IRA, so __@simb=yellow age 55 never helps it__
```

Here is the exam's favorite rollover trap. Nora's brother leaves Polar Inc. at [k2b] age 56 and needs $40,000 before Social Security starts. [k1] Keep the balance in Polar's 401(k), [k2] and because he separated in or after the year he turned 55, [k3] the withdrawal carries [k0] zero [k3b] penalty. [r1] Roll it to a traditional IRA first, and he [ti1] loses the exception. [r2] IRAs have [r2b] no age-55 rule, [r3] so the exact same $40,000 now triggers a [r4] $4,000 [lose] penalty. [map] Keep these [ti2] two columns apart. [e1] Death, disability, medical above 7.5% of AGI, and {SEPP|S E P P} cover [e1a] both [e1b] accounts. [e2] Age 55 separation covers [e2a] a 401(k), [e2b] not an IRA. [e3] Higher education [e4] and $10,000 for a first home cover [e3b] [e4b] an IRA, [e3a] [e4a] not a 401(k). [sim] And remember, a {SIMPLE|simple} IRA is an IRA, so [simb] age 55 never saves it from the 10% or 25% tax.

## The whole thing on one screen (recap)

```screen
# Annuities, rollovers, and early withdrawals
recap
- @r1 :divide: Annuitized payments | @r1b __@z1* Exclusion ratio__, until basis is back
- @r2 :layers: Non-annuitized annuity | @r2b __@z2=yellow* Earnings first__ (LIFO)
- @r3 :arrow-right-left: Direct rollover | @r3b __@z3* $0 withheld__, no 60-day clock
- @r4 :clock: Indirect 401(k) | @r4b __@z4=yellow* 20% withheld__, 60 days to replace
- @r5 :calendar: Indirect IRA | @r5b __@z5* One per 12 months__, all IRAs combined
- @r6 :key: Under 59½ exceptions | @r6b __@z6* Age 55__ is 401(k) only; __@z7* college and home__ are IRA only
```

Here it is on one screen. [r1] Annuitized payments use [r1b] [z1] the exclusion ratio until basis is recovered, then tax every dollar. [r2] Withdrawals before annuitizing take [r2b] [z2] earnings first under LIFO. [r3] A direct rollover means [r3b] [z3] zero withholding and no 60-day deadline. [r4] An indirect 401(k) payout triggers [r4b] [z4] 20% withholding and 60 days to replace it from other cash. [r5] Indirect IRA-to-IRA rollovers allow [r5b] [z5] one per 12 months across all IRAs combined. [r6] And exceptions waive only the 10% tax: [r6b] [z6] age 55 belongs to employer plans, while [z7] higher education and $10,000 for a first home belong to IRAs.

## Where to go next (outro)

Every retirement withdrawal comes down to two checks: what is taxed, and whether you moved it the right way. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on personal financial planning. [next] In the next video, we'll coordinate four kinds of insurance: life, disability, long-term care, and umbrella policies. [date] See you there.
