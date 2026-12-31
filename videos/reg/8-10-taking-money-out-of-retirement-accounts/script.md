---
number: 8.10
title: Taking money out of // retirement accounts
subtitle: Rollovers, Form 8606 basis, early exceptions, and QCDs
bear: calculator
voice: Rob
spoken: shine
links: Gross Income and Form 1040: the chapters, practice questions, and simulations
---

## Two questions when money leaves (hook)

```screen
# Every 401(k) or IRA withdrawal asks __@ti1 two questions__
[left 46]
image retirement-rollover-pipe 4:3 w=560
[right]
big @a1 __@a1b* How much is gross income?__
list plain
- @a2 Depends on rollovers and __@a2b after-tax basis__
big @a3 __@a3b* Does the 10% tax apply?__
list plain
- @a4 Before age 59½, unless __@a4b an exception fits__
--- @fm
# Do not copy __@ti2=yellow box 1__ of Form 1099-R
doc Form 1099-R ;; Pensions, 401(k)s, and IRAs
- @f1 Box 1: Gross distribution | Total paid out
- (hl@f2b) @f2 Box 2a: Taxable amount | Often __@f2b blank or undetermined__
- @f3 Box 4: Federal tax withheld | Payment credit
- (hl@f4b) @f4 Box 7: Distribution code | __@f4b* 1, 2, G, L, or M__
```

When money leaves a 401(k) or traditional IRA, every withdrawal asks [ti1] two questions. [a1] First, [a1b] how much is gross income? [a2] That depends on rollovers and [a2b] after-tax basis. [a3] Second, [a3b] does the 10% additional tax apply? [a4] That hits withdrawals before age 59 and a half, unless [a4b] an exception fits. [fm] On {Form 1099-R|Form ten ninety-nine R}, never just copy [ti2] box 1 onto {Form 1040|Form ten forty}. [f1] Box 1 shows the gross distribution, [f2] box {2a|2 A} is often [f2b] blank or undetermined, [f3] box 4 is federal tax withheld, [f4] and box 7 gives a distribution code like [f4b] 1, 2, G, L, or M. [title] In this video, we'll trace [rollover] rollovers and [loans] plan loans, figure [basis] Form 8606 IRA basis, compare [roth] Roth rules, sort [early] 10% exceptions, and check [qcd] qualified charitable distributions.

## Direct and 60-day rollovers (rollover)

```screen
# Nadia moves __@ti1 a $60,000 401(k)__
[left 46]
image retirement-rollover-pipe 4:3 w=540
[right]
big @n1 Age 52, leaving __@n1b Polar Inc.__
list plain
- @n2 Pre-tax 401(k) with __@n2b no basis__
- @n3 Moving it to a __@n3b traditional IRA__
--- @tw
# Two paths, __@ti2 two withholding rules__
buckets h=200
- @d1 ![jar-pour] Direct rollover (code G)
  - @d2 Plan pays IRA __@d2b* directly__
  - @d3 Withholding: __@d3b $0__
  - @d4 Gross income: __@d4b* $0__
- @i1 ![check] Paid to Nadia (indirect)
  - @i2 Mandatory __@i2b=yellow* 20% withholding__
  - @i3 Check to Nadia: __@i3b $48,000__
  - @i4 __@i4b* 60 days__ to roll over
--- @st
# Deposit only the check, and __@ti3 $12,000 is taxed__
stack @s0 max=60000 Nadia's $60,000 401(k) (age 52)
- @s1 gray 48000 __@s1b=black $48,000__ ;; Deposited in IRA: tax free
- @s2 green 12000 __@s2b* $12,000__ ;; Withheld: taxable
eq @s3 10% additional tax on $12,000 | @s3+0.6 = ((@s3b=black $1,200))
text @s4 The $12,000 withheld still counts as __@s4b a tax payment__
--- @mk
# How to keep __@ti4 all $60,000__ tax free
timeline 0..80 pad=90
- @m0 0 w=320 Plan pays $48,000 ;; $12,000 withheld
- @m1 60 w=360 __@m1b* Day 60__ ;; Rollover deadline
- @m2 span green 0..60 Deposit $48,000 + __@m2b $12,000 from savings__
text @m3 Anything not deposited within 60 days is __@m3b=yellow taxable__
--- @ln
# Form 1040 still reports __@ti5 both lines__
[left 56]
table Form 1040 (direct rollover) | Amount
- @l1 Line 5a: Gross distribution | $60,000
- @l2 Line 5b: Taxable amount | ((@l2b $0))
- @l3 Rollover box | __@l3b* Checked__
[right]
image form 1:1 w=420
```

[n1] Nadia, age 52, leaves [n1b] Polar Inc. with [ti1] a $60,000 401(k), [n2] pre-tax with [n2b] no basis, [n3] heading to a [n3b] traditional IRA. [tw] Two paths give [ti2] two withholding rules. [d1] On a direct rollover, code G, [d2] the plan pays the IRA [d2b] directly. [d3] Withholding is [d3b] zero [d4] and income is [d4b] zero. [i1] Paid to Nadia instead, [i2] law requires [i2b] 20% withholding, or $12,000. [i3] She receives [i3b] $48,000 [i4] with [i4b] 60 days to roll over. [st] Deposit only $48,000, [s0] [s1] and [s1b] $48,000 escapes tax. [s2] The [s2b] $12,000 withheld was never rolled over, so [ti3] $12,000 is income. [s3] At 52, she also owes 10%, or [s3b] $1,200. [s4] The $12,000 withheld still counts as [s4b] a tax payment. [mk] To keep [ti4] all $60,000 tax free, [m0] after receiving $48,000, [m2] she must add [m2b] $12,000 from savings [m1] by [m1b] day 60. [m3] Any shortfall is [m3b] taxable. [ln] Even on a direct rollover, {Form 1040|Form ten forty} reports [ti5] both lines: [l1] $60,000 on line {5a|5 A}, [l2] [l2b] zero on line {5b|5 B}, [l3] rollover box [l3b] checked.

## When a 401(k) loan goes wrong (loans)

```screen
# A plan loan is __@ti1 not income__ at first
[left 38]
image loan 1:1 w=480
[right]
big @n1 Borrowing from your 401(k)
list plain
- @n2 Limit: lesser of __@n2b $50,000__ or // greater of half vested or $10,000
- @n3 Repaid in level payments __@n3b within 5 years__
- @n4 Keep paying, and __@n4b* tax is $0__
--- @tw
# Two ways it becomes __@ti2 a Form 1099-R__
buckets h=200
- @c1 ![hourglass] Deemed distribution (code L)
  - @c2 Stops paying while __@c2b still employed__
  - @c3 Unpaid balance: __@c3b* income + 10%__
  - @c4 __@c4b=yellow* Cannot be rolled over__
- @c5 ![leaving] Loan offset (code M)
  - @c6 Leaves the job, or __@c6b plan ends__
  - @c7 Plan subtracts loan from account
  - @c8 __@c8b* Can roll over__ with other cash
--- @dl
# Code M gets __@ti3 past 60 days__
timeline pad=0 0..24
- @e0 year gray 0..12 2026
- @e0 year gray 12..24 2027
- @e1 3 ^ w=360 March 2026 ;; Leaves job, $15,000 offset
- @e2 15.5 w=380 __@e2b* April 15, 2027__ ;; Return due date
- @e3 21.5 ^ w=380 __@e3b* October 15, 2027__ ;; With extension
- @e4 span green 3..21.5 Time to deposit $15,000 in an IRA
--- @cm
# No check arrived, but __@ti4=yellow the tax is real__
table Unpaid $15,000 loan (age 48) | Code L | Code M (unrolled)
- @t1 Included in gross income | ((@t1b=black $15,000)) | ((@t1c=black $15,000))
- @t2 10% additional tax | $1,500 | $1,500
- @t3 Can roll over with savings? | __@t3b=yellow* No__ | __@t3c* By extended due date__
```

[n1] Borrowing from a 401(k) is [ti1] not income within limits: [n2] lesser of [n2b] $50,000 or greater of half vested or $10,000, [n3] repaid level [n3b] within 5 years. [n4] Keep paying, and [n4b] tax is zero. [tw] An unpaid loan becomes [ti2] a {Form 1099-R|Form ten ninety-nine R} two ways. [c1] Code L is a deemed distribution: [c2] the worker stops paying while [c2b] still employed past the cure period. [c3] The unpaid balance is [c3b] income plus 10%, [c4] and [c4b] cannot roll over. [c5] Code M is a qualified plan loan offset: [c6] the worker leaves or [c6b] the plan ends, [c7] and the plan offsets the loan. [c8] That [c8b] can roll over with other cash. [dl] Code M gets [ti3] past 60 days. [e0] [e1] Leave in March 2026 with a $15,000 offset, [e4] and you have until [e2] [e2b] April 15, 2027, [e3] or [e3b] October 15 on extension, to deposit $15,000 in an IRA. [cm] With no check, [ti4] the tax is real. [t1] On $15,000 at age 48, [t1b] code L [t1c] and unrolled code M both add $15,000 income [t2] and $1,500 early tax. [t3] Rollover relief differs: [t3b] never for code L, [t3c] until the extended due date for code M.

## After-tax IRA money and Form 8606 (basis)

```screen
# Nondeductible IRA basis __@ti1 does not come out first__
[left 40]
image roth-trad-buckets 1:1 w=480
[right]
big @b1 Tracked on __@b1b* Form 8606__
list plain
- @b2 Every withdrawal mixes basis // and __@b2b taxable income__
- @b3 Combine __@b3b* all traditional, SEP, // and SIMPLE IRAs__ as one bucket
--- @fm
# The pro rata formula __@ti5 adds distributions back__
big @f1 Tax-free share = __@f1b* Total basis__ ÷ Total IRA pool
list plain
- @f2 Total IRA pool = __@f2b year-end value of all IRAs__ // + __@f2c this year's distributions__
- @f3 Include __@f3b any Roth conversions__ made during the year
--- @ow
# Owen withdraws __@ti2 $30,000__ at age 63
table Owen's IRAs in 2026 | Amount
- @o1 Form 8606 basis (at Kodiak Bank) | ((@o1b $18,000))
- @o2 Kodiak Bank IRA on Dec 31 | $45,000
- @o3 Rollover IRA at Grizzly Holdings on Dec 31 | 105,000
- @o4 2026 distribution (added back) | __@o4b 30,000__
- (total) @o5 Combined denominator | ((@o5b=black $180,000))
--- @pr
# Basis is __@ti3 10%__ of the combined bucket
eq @p1 $18,000 ÷ $180,000 | @p1+0.6 = ((@p1b 10%))
stack @p2 max=30000 Owen's $30,000 distribution
- @p4 green 27000 __@p4b $27,000__ ;; Taxable ordinary income (90%)
- @p3 gray 3000 __@p3b=black $3,000__ ;; Tax-free basis (10%)
text @p5 Form 8606 carries __@p5b* $15,000 of basis__ to 2027
--- @er
# Two easy ways to __@ti4=yellow miss the ratio__
table Mistake on Form 8606 | Wrong tax-free | Taxable
- @r1 Only Kodiak Bank IRA ($18k ÷ $75k) | $7,200 | __@r1b=yellow $22,800__
- @r2 Skip adding back $30k ($18k ÷ $150k) | 3,600 | __@r2b=yellow 26,400__
- (total) @r3 All IRAs plus distribution ($18k ÷ $180k) | $3,000 | ((@r3b $27,000))
```

Nondeductible traditional IRA contributions create basis, [b1] tracked on [b1b] Form 8606. [ti1] Basis does not come out first. [b2] Every withdrawal mixes basis and [b2b] taxable income. [b3] Combine [b3b] all traditional, {SEP|sep}, and {SIMPLE|simple} IRAs into one bucket. [fm] The pro rata formula [ti5] adds distributions back. [f1] Divide [f1b] total basis by the total IRA pool: [f2] [f2b] December 31 value of all traditional IRAs plus [f2c] this year's distributions [f3] and [f3b] Roth conversions. [ow] Owen, age 63, withdraws [ti2] $30,000 from Kodiak Bank. [o1] He has [o1b] $18,000 of Form 8606 basis. [o2] Year-end balances are $45,000 at Kodiak Bank [o3] and $105,000 in a rollover IRA at Grizzly Holdings. [o4] Add back the [o4b] $30,000 distribution [o5] for [o5b] $180,000. [pr] [p1] Divide $18,000 by $180,000 for [ti3] [p1b] 10%. [p2] Out of $30,000, [p3] [p3b] $3,000 is tax-free basis [p4] and [p4b] $27,000 is income, with no 10% tax at 63. [p5] Form 8606 carries [p5b] $15,000 of basis to 2027. [er] Watch two ways to [ti4] miss the ratio. [r1] Only Kodiak Bank [r1b] understates income at $22,800. [r2] Skipping the add-back [r2b] gives $26,400. [r3] Combine every IRA and add back distributions for [r3b] $27,000.

## Roth withdrawals and conversions (roth)

```screen
# A Roth IRA returns __@ti1* contributions first__
buckets h=210
- @u1 ![roth-trad-buckets] Traditional IRA
  - @u2 Pro rata across __@u2b all IRAs__
  - @u3 Basis and earnings come out __@u3b mixed__
- @u4 ![safe] Roth IRA (nonqualified)
  - @u5 __@u5b* Contributions first__, tax free
  - @u6 Earnings taxed __@u6b only after them__
--- @nw
# Nadia withdraws __@ti2 $29,000__ from a Roth IRA
stack @w0 max=29000 Roth worth $35,000 (age 46, not qualified)
- @w1 gray 24000 __@w1b=black $24,000__ ;; Regular contributions: tax free
- @w2 green 5000 __@w2b* $5,000__ ;; Earnings: income + $500
text @w3 Form 8606 tracks the ordering; __@w3b* never pro rata__
--- @cv
# A __@ti3 Roth conversion__ follows the traditional rule
[left 38]
image piggybank 1:1 w=460
[right]
list plain
- @v1 Uses the same __@v1b* pro rata ratio__ // across all traditional, SEP, SIMPLE IRAs
- @v2 __@v2b* No 10% tax__, at any age // (Form 1099-R code 2)
- @v3 __@v3b=yellow* Final__: cannot undo back // to a traditional IRA
--- @bn
# Ben tries a __@ti5 "backdoor" Roth__ at age 42
[left 38]
image bank 1:1 w=440
[right]
list plain
- @q1 Makes a __@q1b $7,500 nondeductible__ // traditional IRA contribution
- @q2 Converts all __@q2b $7,500__ to a Roth // one week later
- @q3 Also holds a __@q3b=yellow $142,500 pre-tax__ // rollover IRA at December 31
--- @bd
# The "backdoor" Roth trap: __@ti4 $7,500 converted__
columns h=370 $ bare lines=2
- @k1 gray No other IRA // __@k1b=black $0 taxable__ | 0
- @k2 green With $142,500 rollover IRA // __@k2b $7,125 taxable__ | 7125
--- @bc
# Why __@ti4b $7,125__ is taxed
eq @k3 $7,500 ÷ $150,000 | @k3+0.6 = ((@k3b 5% basis))
stack @k4 max=7500 Ben's $7,500 Roth conversion
- @k5 green 7125 __@k5b $7,125__ ;; Taxable ordinary income (95%)
- @k6 gray 375 __@k6b=black $375__ ;; Tax-free basis (5%)
text @k7 Remaining $7,125 basis stays on __@k7b* Form 8606__; 10% tax is $0
```

A Roth IRA [ti1] returns contributions first. [u1] Traditional IRAs run [u2] pro rata across [u2b] all IRAs, [u3] [u3b] mixing basis and earnings. [u4] A nonqualified Roth withdrawal sends [u5] [u5b] regular contributions out first, tax free, [u6] and taxes earnings [u6b] only after them. [nw] Say Nadia, at age 46, holds [w0] a $35,000 Roth IRA with $24,000 of regular contributions and takes [ti2] $29,000. [w1] It's nonqualified, yet the first [w1b] $24,000 is tax free. [w2] Only the last [w2b] $5,000 is taxable earnings, plus $500 of early tax. [w3] Form 8606 tracks this ordering, [w3b] never pro rata. [cv] A [ti3] Roth conversion moves traditional IRA money into a Roth IRA. [v1] It uses the traditional [v1b] pro rata ratio across every traditional, {SEP|sep}, and {SIMPLE|simple} IRA. [v2] There is [v2b] no 10% tax at any age, shown by code 2. [v3] And since 2018, a conversion is [v3b] final, so it cannot be undone. [bn] Watch Ben try a [ti5] backdoor Roth at age 42. [q1] He makes a [q1b] $7,500 nondeductible traditional IRA contribution, [q2] and converts [q2b] $7,500 to a Roth a week later. [q3] The catch: he also holds a [q3b] $142,500 pre-tax rollover IRA at year-end. [bd] Compare the tax on that [ti4] $7,500 conversion. [k1] With no other IRA, it's all basis, so [k1b] zero is taxed. [k2] With the rollover IRA, [k2b] $7,125 is taxed! [bc] Here is why [ti4b] $7,125 is taxed. [k3] His $7,500 basis is [k3b] 5% of the $150,000 combined pool. [k4] On $7,500 converted, [k6] only [k6b] $375 is tax-free basis, [k5] and [k5b] $7,125 is taxable income. [k7] The leftover $7,125 of basis stays on [k7b] Form 8606, and his 10% tax is zero.

## Exceptions to the 10% additional tax (early)

```screen
# Early exceptions depend on __@ti1 which account__
table Exception before age 59½ | IRA | Employer plan
- @x1 Death, disability, periodic // payments, medical > 7.5% AGI | Yes | Yes
- @x2 Leave job at 55+, // or divorce order | __@x2b=yellow No__ | __@x2c* Yes__
- @x3 College, first home ($10k), // unemployed health insurance | __@x3b* Yes__ | __@x3c=yellow No__
text @x4 Exceptions remove __@x4b* only the 10%__, never income tax
--- @ic
# Three exceptions __@ti2 only for IRAs__
cards h=200
- @i1 ![university] __@i1b* Higher education__ ;; Qualified tuition // and fees
- @i2 ![house] __@i2b* First home__ ;; Up to $10,000 // lifetime
- @i3 ![medicine] __@i3b* Health insurance__ ;; Paid while // unemployed
--- @em
# Two exceptions __@ti5 only for employer plans__
cards h=220
- @e1 ![leaving] __@e1b* Age 55 separation__ ;; Leave job in or after // year turning 55
- @e2 ![wedding] __@e2b* Divorce order__ ;; Paid to former spouse // under a QDRO
small @e2 QDRO: qualified domestic relations order
--- @my
# Maya, age 56, takes __@ti3 three withdrawals__
table Maya leaves Polar Inc. in 2026 | Amount | 10% tax
- @y1 Polar Inc. 401(k) after leaving | $25,000 | __@y1b* $0__
- @y2 Traditional IRA for college | 10,000 | __@y2b* 0__
- @y3 Traditional IRA for a car | 12,000 | ((@y3b $1,200))
- (total) @y4 Total income: $47,000 | | ((@y4b=black $1,200))
--- @fl
# Swap the account, and __@ti4=yellow the penalty returns__
buckets h=210
- @q1 ![university] College from an IRA (age 52)
  - @q1 Income: $10,000
  - @q2 10% tax: __@q2b* $0__
- @q3 ![bank] College from a 401(k) (age 52)
  - @q3 Income: $10,000
  - @q4 10% tax: __@q4b=yellow* $1,000__
```

Before age 59 and a half, exceptions to the 10% tax depend on [ti1] which account pays. [x1] Death, disability, periodic payments, and medical bills over 7.5% of AGI work for both. [x2] Leaving a job at 55 or older, or a divorce order, works [x2b] never for IRAs, [x2c] only for employer plans. [x3] College, a first home, and unemployed health insurance work [x3b] only for IRAs, [x3c] never for a 401(k). [x4] Exceptions remove [x4b] only the 10%, never income tax. [ic] Picture the three [ti2] only for IRAs: [i1] [i1b] higher education, [i2] a [i2b] first home up to $10,000 lifetime, [i3] and [i3b] health insurance while unemployed. [em] And the two [ti5] only for employer plans: [e1] [e1b] separating in or after the year you turn 55, [e2] and a payment to a former spouse under a [e2b] qualified domestic relations order, or {QDRO|Q D R O}. [my] Test Maya, age 56, leaving Polar Inc. with [ti3] three withdrawals. [y1] Her $25,000 401(k) qualifies under age 55 separation: [y1b] zero. [y2] Her $10,000 IRA for college qualifies: [y2b] zero. [y3] Her $12,000 IRA for a car has no exception: [y3b] $1,200. [y4] All $47,000 is income, and the early tax is [y4b] $1,200. [fl] Swap the account for Nadia, age 52, paying $10,000 of tuition. [q1] From her IRA, [q2] [q2b] zero. [q3] From a 401(k), [ti4] the penalty returns, [q4] costing [q4b] $1,000.

## Qualified charitable distributions (qcd)

```screen
# At age 70½, an IRA can __@ti1 give straight to charity__
[left 38]
image retired 1:1 w=460 | @ru Ruth
[right]
big @c0 __@c0b* Qualified charitable distribution__ (QCD)
list plain
- @c1 Excluded up to __@c1b $100,000__ a year (indexed)
- @c2 Counts toward her __@c2b* RMD__
- @c3 __@c3b=yellow* No Schedule A__ deduction
--- @ts
# All three checks must say __@ti2 yes__
stairs
- @t1 Is the owner __@t1b 70½__ // or older? | @t1+1.5 No > Taxable
- @t2 Does it come from // __@t2b an IRA__ (not 401(k))? | @t2+1.6 No > Taxable
- @t3 Paid __@t3b directly__ to // a public charity? | @t3+1.5 No > Taxable
- @t4 (end) Excluded as a __@t4b* QCD__
--- @no
# Touch the cash, and __@ti5=yellow the QCD is gone__
buckets h=200
- @b1 ![donation-jar] Custodian pays charity directly
  - @b2 Excluded from __@b2b* gross income__
  - @b3 No Schedule A deduction
- @b4 ![check] Owner withdraws, then writes check
  - @b5 Withdrawal is __@b5b=yellow* taxable income__
  - @b6 Gift goes to Schedule A only
--- @rw
# Ruth's __@ti3 $20,000 RMD__ in 2026
stack @w0 max=20000 Form 1099-R shows $20,000 gross
- @w2 green 14000 __@w2b $14,000__ ;; Paid to Ruth: taxable (line 4b)
- @w1 gray 6000 __@w1b=black $6,000__ ;; Direct to charity: QCD
text @w3 Check the __@w3b* QCD box__ on line 4c, and enter $0 on Schedule A
--- @wy
# Why a QCD beats __@ti4 itemizing the gift__
svg h=420
<icon name="arrow-down-circle" x="80" y="96" size="56" class="green" data-at="p1" />
<arrow x="150" y="64" width="1360" size="34" class="green" data-at="p1" text="QCD keeps AGI lower ;; Works with the standard deduction" />
<icon name="receipt" x="80" y="256" size="56" data-at="p2" />
<arrow x="150" y="224" width="1360" size="34" class="gray" data-at="p2" text="Lower AGI helps later ;; Medical, charity, Social Security" />
```

Finally, [ru] Ruth, age 75. At age 70 and a half, an IRA owner can [ti1] give straight to charity. [c0] That's a [c0b] qualified charitable distribution, or QCD. [c1] It's excluded up to [c1b] $100,000 a year, indexed since 2024, [c2] counts toward her [c2b] RMD, [c3] and allows [c3b] no Schedule A deduction. [ts] [ti2] All three checks must say yes. [t1] Is the owner [t1b] 70 and a half or older? [t2] Does it come from [t2b] an IRA, never a 401(k)? [t3] Does the custodian pay it [t3b] directly to a public charity, not to a donor-advised fund or most private foundations? [t4] If yes, it's an excluded [t4b] QCD. [no] Never let the check pass through the owner's hands, or [ti5] the QCD is gone. [b1] Paid directly by the custodian, [b2] it stays out of [b2b] gross income [b3] with no Schedule A entry. [b4] Withdraw the money and write a personal check instead, [b5] and the withdrawal is [b5b] taxable income, [b6] with the gift limited to Schedule A. [rw] Watch Ruth's [ti3] $20,000 RMD. [w0] Her custodian sends $6,000 straight to her church and $14,000 to her. [w1] The [w1b] $6,000 QCD is excluded, [w2] so she reports $20,000 on line {4a|4 A} and [w2b] $14,000 taxable on line {4b|4 B}. [w3] She checks the [w3b] QCD box on line {4c|4 C} and skips Schedule A. [wy] Even for itemizers, a QCD beats [ti4] deducting the gift. [p1] It lowers AGI and works with the standard deduction. [p2] Lower AGI then helps with the medical floor, charitable floor, and Social Security.

## Six things to keep (recap)

```screen
# Trace every dollar leaving __@ti1 a retirement account__
recap
- @r1 :arrow-right-left: Rollovers | Direct skips 20%; __@k1* 60 days__ for indirect
- @r2 :landmark: Plan loans | Code L __@k2=yellow* cannot roll__; code M gets due date
- @r3 :calculator: Form 8606 | Pro rata across __@k3* all trad, SEP, SIMPLE IRAs__
- @r4 :layers: Roth ordering | __@k4* Contributions first__, tax free
- @r5 :shield-alert: 10% exceptions | Age 55 is __@k5* plan__; college and home are IRA
- @r6 :heart-handshake: QCD at 70½+ | Direct from IRA: __@k6* excluded, no Sched A__
```

Keep six rules ready whenever money leaves [ti1] a retirement account. [r1] Direct rollovers skip 20% withholding; indirect rollovers have [k1] 60 days and must cover what's withheld. [r2] Code L [k2] cannot roll over; code M gets until the extended return due date. [r3] Form 8606 basis runs pro rata across [k3] all traditional, {SEP|sep}, and {SIMPLE|simple} IRAs. [r4] Nonqualified Roth withdrawals return [k4] contributions first, tax free. [r5] Age 55 separation is [k5] employer plan only; college and first-home are IRA only. [r6] And at 70 and a half, a direct IRA gift to a public charity is a QCD, [k6] excluded with no Schedule A deduction.

## Where to go next (outro)

Check the box 7 code, check Form 8606, and check which account paid the money. [links] Both chapters are free on cpabear.com, along with practice questions, and simulations. [next] In the next video, we'll look at rent, prizes, and other income, from advance rent and gambling losses to state tax refunds. [date] See you there.
