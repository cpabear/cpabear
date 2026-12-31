---
number: 5.7
title: Payroll deposits, and the // penalty that lands on a person
subtitle: When payroll taxes are due, and who owes them if they are not paid
bear: coins
voice: Rob
spoken: shine
links: Government Regulation of Business: the chapter, practice questions, and a simulation
---

## Withholding is only half the job (hook)

```screen
# Payroll taxes have __@ti1 three jobs__
[left 40]
image payroll-trust-vault 1:1 w=500
[right]
list plain
- @j1 __@j1b* Withhold__ tax from every paycheck
- @j2 __@j2b* Match__ the employer's share
- @j3 __@j3b* Deposit__ and report it all on time
--- @wh
# Miss the deposit, and the bill __@ti2=yellow can turn personal__
buckets h=210
- @b1 ![bank] The company's own tax
  - @b1b Employer FICA and FUTA
  - @b1c Stays __@b1d with the company__
- @b2 ![payroll-trust-vault] The employees' withheld tax
  - @b2b Held __@b2c* in trust__ for the government
  - @b2d Can hit __@b2e=yellow* a person's own pocket__
```

Running payroll gives every employer [ti1] three core jobs. [j1] First, [j1b] withhold tax from every paycheck. [j2] Second, [j2b] match the employer share out of company funds. [j3] Third, [j3b] deposit and report the full sum on time. [wh] Skip those deposits, and the tax bill [ti2] can turn personal fast. [b1] Employer [b1b] FICA and FUTA [b1c] stay [b1d] with the business. [b2] Taxes withheld from worker pay are held [b2b] [b2c] in trust for the government. [b2d] Leave them unpaid, and the IRS can collect 100% [b2e] straight from a person's own pocket. [title] In this video, we'll check [wages] which pay counts for FICA, [two] how two employers trigger a credit, [lookback] the lookback schedule, [override] the $100,000 override rule, and [futa] FUTA deposits. Then we'll open the vault for [trust] the trust fund penalty and see [who] who actually owes it.

## Which pay counts for FICA (wages)

```screen
# Not every deduction leaves __@ti1 FICA wages__
[left 38]
image pay-stubs 1:1 w=480
[right]
big @cl Clara earns __@cl2 $96,000__ at Kodiak Corp.
list plain
- @c1 __@c1b $10,000__ into her 401(k)
- @c2 __@c2b $4,000__ for cafeteria health premiums
- @c3 Kodiak Corp. adds a __@c3b $5,000__ match // and __@c3c $6,000__ for health coverage
small @fc FICA: Federal Insurance Contributions Act
--- @tb
# Compare __@ti2 FICA__ with income tax withholding
table Item | Subject to FICA | Income tax withheld
- @r1 Employee 401(k) deferral | __@r1a=yellow* Yes__ | __@r1b No__
- @r2 Cafeteria plan health premiums | __@r2a No__ | __@r2b No__
- @r3 Employer 401(k) match | __@r3a No__ | __@r3b No__
- @r4 Employer-paid health insurance | __@r4a No__ | __@r4b No__
--- @br
# Her 401(k) deferral __@ti3* stays in FICA wages__
bridge h=440 $
- @s0 (start) Gross salary | ((@s0b=black 96000))
- @s1 Cafeteria health | ((@s1b -4000))
- @s2 (total) FICA wages | ((@s2b 92000))
- @s3 401(k) deferral | ((@s3b=black -10000))
- @s4 (total) Income tax wages | ((@s4b=black 82000))
--- @tx
# Kodiak Corp. withholds __@ti4 $7,038 of FICA__
table On Clara's $92,000 of FICA wages | Rate | Withheld
- @t1 Social Security (up to $184,500) | 6.2% | __@t1b $5,704__
- @t2 Medicare (all wages) | 1.45% | __@t2b 1,334__
- (total) @t3 Total employee FICA | 7.65% | ((@t3b $7,038))
--- @dd
# Only the employer __@ti5 deducts its FICA share__
buckets h=200
- @d1 ![bank] Kodiak Corp.
  - @d1b Pays matching __@d1c $7,038__
  - @d1d __@d1e* Deductible__ business expense
- @d2 ![pay-stubs] Clara
  - @d2b Has __@d2c $7,038__ withheld
  - @d2d __@d2e=yellow* Not deductible__ on her return
```

Start with the paycheck, because [fc] FICA, the Federal Insurance Contributions Act, differs from income tax withholding. [cl] Clara earns [cl2] $96,000 in 2026 at Kodiak Corp. [c1] She puts [c1b] $10,000 into her 401(k), [c2] and pays [c2b] $4,000 for cafeteria health coverage. [c3] Kodiak adds a [c3b] $5,000 match and pays [c3c] $6,000 for her health plan. [ti1] Which items leave FICA wages? [tb] Compare [ti2] FICA with income tax. [r1] Her 401(k) skips [r1b] income tax today, yet stays [r1a] subject to FICA so it counts toward future Social Security benefits. [r2] Cafeteria premiums skip [r2a] FICA and [r2b] income tax. [r3] Kodiak's match skips [r3a] both, [r3b] too, [r4] as does employer health coverage, [r4a] no and [r4b] no. [br] Walk the bridge. [s0] Start at [s0b] $96,000. [s1] Take off [s1b] $4,000 for cafeteria health, [s2] leaving [s2b] $92,000 of FICA wages. [ti3] Her 401(k) stays in. [s3] Subtract that [s3b] $10,000 next, [s4] leaving [s4b] $82,000 for income tax. [tx] Now figure FICA. [t1] Social Security is 6.2%, or [t1b] $5,704. [t2] Medicare is 1.45%, or [t2b] $1,334. [t3] Kodiak withholds [ti4] [t3b] $7,038. [dd] One last split on paychecks: [ti5] only the employer deducts its share of FICA. [d1] Kodiak's matching [d1b] [d1c] payroll share [d1d] is a [d1e] deductible business expense. [d2] Clara's [d2b] [d2c] withheld share [d2d] is [d2e] not deductible on her own tax return.

## Two employers and the wage cap (two)

```screen
# Marcus works for __@ti1 two unrelated employers__
[left 38]
image w2 1:1 w=480
[right]
table His 2026 wages | Salary | Social Security
- @m1 Kodiak Corp. | $130,000 | __@m1b $8,060__
- @m2 Polar Inc. | 80,000 | __@m2b 4,960__
- (total) @m3 Combined | ((@m3b=black $210,000)) | ((@m3c $13,020))
--- @cp
# Each unrelated employer __@ti4 starts from zero__
[left 38]
image coins 1:1 w=460
[right]
big @m4 Annual Social Security wage base
list plain
- @m5 2026 cap: __@m5b* $184,500__
- @m6 2027 cap: __@m6b $192,300__
- @m7 Neither employer knows what the // other paid, so __@m7b both must withhold__
--- @st
# He overpaid by __@ti2 $1,581__
stack @st max=210000 Marcus's combined 2026 wages: $210,000
- @u1 gray 184500 __@u1b $184,500__ ;; Taxed at 6.2%: $11,439
- @u2 green 25500 __@u2b* $25,500__ ;; Over the cap: $1,581 credit
eq @eq1 $13,020 - $11,439 | @eq2 = ((@eq2b $1,581))
text @u3 Neither employer gets a __@u3b=yellow* refund__ of its match
--- @am
# And watch the __@ti3=yellow extra 0.9%__ Medicare tax
[left 38]
image tax-return 1:1 w=460
[right]
big @a0 Combined wages pass __@a0b $200,000__
list plain
- @a1 Neither employer passed $200,000, // so __@a1b neither withheld it__
- @a2 On his single return: // 0.9% of $10,000 = __@a2b* $90 owed__
- @a3 Joint return threshold is __@a3b $250,000__
```

Now try [ti1] two unrelated employers. In 2026, Marcus earns [m1] $130,000 at Kodiak Corp., which withholds [m1b] $8,060 of Social Security tax. [m2] He also earns $80,000 at Polar Inc., which withholds [m2b] $4,960. [m3] Combined, he has [m3b] $210,000 in wages and [m3c] $13,020 withheld. [cp] Why did they withhold so much? [ti4] Each unrelated employer starts from zero up to [m4] the annual Social Security cap. [m5] That cap is [m5b] $184,500 for 2026 [m6] and [m6b] $192,300 for 2027. [m7] Neither employer counts the other's wages, so [m7b] both must withhold in full. [st] Look at the stack. [u1] One worker owes Social Security tax only on the first [u1b] $184,500, or $11,439. [u2] The last [u2b] $25,500 crossed the cap. [eq1] Subtract the cap tax from what both firms withheld, [eq2] and Marcus claims a [ti2] [eq2b] $1,581 refundable credit right on his Form 1040 return. [u3] Watch the exam trap: neither employer ever gets any [u3b] refund of its matching share. [am] Also watch [ti3] the 0.9% additional Medicare tax. [a0] Combined pay crosses [a0b] $200,000. [a1] Because neither employer passed that line alone, [a1b] neither withheld the extra tax. [a2] Filing single, he owes 0.9% on the excess $10,000, or [a2b] $90, with his return. [a3] On a joint return, that threshold sits at [a3b] $250,000.

## The lookback period sets the schedule (lookback)

```screen
# One earlier year sets __@ti1 the 2026 deposit schedule__
timeline 0..36 pad=0
- @y1 year gray 0..12 2024
- @y2 year gray 12..24 2025
- @y3 year gray 24..36 2026
- @d1 6 July 1
- @d2 18 June 30
- @sp1 span green 6..18 __@sp1b* Lookback period__
- @sp2 span green 24..36 __@sp2b Schedule for 2026__
text @tr Withheld income tax and FICA in late 2025 __@trb=yellow do not count__ for 2026
--- @sc
# The employer __@ti2=yellow does not choose__ its schedule
table Taxes in the lookback period | Schedule | When deposits are due
- @k1 __@k1b* $50,000 or less__ | Monthly | __@k1c 15th of the next month__
- @k2 __@k2b* More than $50,000__ | Semiweekly | __@k2c Wednesday or Friday__
text @nw A brand-new employer starts as a __@nwb* monthly depositor__
--- @sw
# Semiweekly means __@ti3 two deposit days__
svg h=500
<g data-at="r1"><text x="0" y="42" font-weight="500" hl="r1b">Payday: Wednesday, Thursday, or Friday</text></g>
<arrow x="0" y="84" width="1440" class="green" data-at="r2" text="Deposit by the following Wednesday" />
<g data-at="r3"><text x="0" y="294" font-weight="500" hl="r3b">Payday: Saturday through Tuesday</text></g>
<arrow x="0" y="336" width="1440" class="gray" data-at="r4" text="Deposit by the following Friday" />
--- @ex
# Kodiak Corp. looks at __@ti4 the right 12 months__
[left 38]
image calendar 1:1 w=470
[right]
table Reported withheld tax and FICA | Amount
- @e1 July 2024 to June 2025 | ((@e1b $64,000))
- @e2 Calendar year 2025 | ((@e2b=black $42,000))
text @e3 Over $50,000 in lookback: __@e3b* semiweekly__ in 2026
--- @pd
# Apply that semiweekly clock to __@ti5 two paydays__
table When Kodiak Corp. pays wages | Deposit deadline
- @p1 Friday, March 13, 2026 | __@p1b* Wednesday, March 18__
- @p2 Monday, March 16, 2026 | __@p2b* Friday, March 20__
text @p3 Each deadline matches __@p3b the day wages are paid__, not the pay period end
```

When does payroll tax go to the IRS? [ti1] An earlier 12-month window sets the 2026 deposit schedule. [y1] Across 2024, [y2] 2025, [y3] and 2026, [sp1] the [sp1b] lookback period runs [d1] July 1, 2024, [d2] through June 30, 2025. [sp2] Withheld income tax and both shares of FICA from those four quarters set [sp2b] the 2026 schedule. [tr] Payroll taxes from the second half of 2025 [trb] do not count for 2026. [sc] An employer [ti2] cannot pick its own schedule. [k1] At [k1b] $50,000 or less, it's monthly, due [k1c] the 15th of the next month. [k2] Over [k2b] $50,000, it's semiweekly, due [k2c] Wednesday or Friday. [nw] A new employer has no lookback history, so it starts [nwb] monthly. [sw] Semiweekly means [ti3] two deposit days based on payday. [r1] Wages paid [r1b] Wednesday, Thursday, or Friday [r2] are due the following Wednesday. [r3] Wages paid [r3b] Saturday through Tuesday [r4] are due the following Friday. [ex] Test Kodiak Corp. [e1] For July 2024 through June 2025, it reported [e1b] $64,000. [e2] For calendar year 2025, it reported [e2b] $42,000. [ti4] Ignore the calendar year. [e3] Because that lookback total tops the limit, Kodiak must deposit [e3b] semiweekly all year. [pd] Apply that to [ti5] two paydays. [p1] Payroll on Friday, March 13, is due [p1b] Wednesday, March 18. [p2] Payroll on Monday, March 16, is due [p2b] Friday, March 20. [p3] Always anchor the clock to [p3b] the payday itself, never the end of the pay period.

## Two rules that override the schedule (override)

```screen
# The __@ti1=yellow* $100,000__ next-day rule
[left 38]
image filing-pile 1:1 w=470
[right]
big @b0 Bear Co. is a __@b0b monthly__ depositor
list plain
- @b1 Tuesday, May 12, 2026: // __@b1b $115,000__ of withheld tax and FICA
- @b2 Due date: __@b2b* Wednesday, May 13__
- @b3 Overrides __@b3b both__ monthly and semiweekly
--- @sw2
# One big day __@ti2 changes the schedule__ for two years
timeline 0..24 pad=0
- @t1 year gray 0..12 2026
- @t2 year gray 12..24 2027
- @t3 4.4 May 12 ;; $115,000 day
- @t4 span gray 0..4.4 Monthly
- @t5 span green 4.4..24 __@t5b* Semiweekly: rest of 2026 and all of 2027__
--- @sm
# At the small end: __@ti3 under $2,500__ a quarter
[left 38]
image check 1:1 w=460
[right]
big @q1 Quarterly FICA and withheld tax // under __@q1b* $2,500__
list plain
- @q2 No separate deposits required
- @q3 Pay right with __@q3b* Form 941__
--- @fm
# Three forms keep __@ti4 payroll reported__
cards h=220
- @f1 ![form] __@f1b Form 941__ ;; Quarterly FICA and // withheld income tax
- @f2 ![w2] __@f2b Form W-2__ ;; To each employee // by __@f2c January 31__
- @f3 ![tax-return] __@f3b Form 940__ ;; Annual __@f3c FUTA__ // return
```

Two rules override those schedules. First is the [ti1] $100,000 next-day rule. [b0] Bear Co. is a [b0b] monthly depositor in 2026. [b1] On Tuesday, May 12, wages and bonuses create [b1b] $115,000 of withheld income tax and FICA. [b2] Reaching that line in one day requires an electronic deposit the next business day, [b2b] Wednesday, May 13. [b3] That overrides [b3b] both schedules. [sw2] One big day also [ti2] changes the schedule for two years. [t1] In 2026, [t4] Bear Co. began monthly. [t3] Right after May 12, [t5] it switches to [t5b] semiweekly for the rest of 2026 and [t2] all of 2027. [sm] At the small end, watch [ti3] the quarterly safe harbor. [q1] When total quarterly FICA and withheld income tax stay under [q1b] $2,500, [q2] the employer can skip separate deposits [q3] and simply pay along with [q3b] Form 941. [fm] Keep the [ti4] three forms straight. [f1] [f1b] Form 941 is quarterly for FICA and income tax. [f2] [f2b] Form W-2 goes to workers by [f2c] January 31. [f3] And [f3b] Form 940 reports [f3c] FUTA each year.

## FUTA has its own rules and trigger (futa)

```screen
# Who owes __@ti1 FUTA__?
[left 38]
image bank 1:1 w=470
[right]
big @ft Paid __@ftb* only by the employer__
list plain
- @c1 Wages of __@c1b $1,500 or more__ in any quarter
- @c2 Or an employee in at least __@c2b 20 weeks__
small @fn FUTA: Federal Unemployment Tax Act
--- @rt
# The usual net rate is __@ti2 0.6%__, or $42 a worker
table On the first $7,000 of each worker's pay | Rate | Per worker
- @r1 Federal FUTA rate | 6.0% | $420
- @r2 Less state unemployment credit | (5.4%) | (378)
- (total) @r3 Net FUTA tax | ((@r3b 0.6%)) | ((@r3c $42))
text @r4 Nothing is __@r4b=yellow withheld__ from an employee's pay
--- @dp
# FUTA deposits wait for the __@ti3* $500 trigger__
columns h=370 $
- @p1 green Kodiak Corp.: 15 workers | ((@p1b 630))
- @p2 gray Small shop: 10 workers | ((@p2b=black 420))
text @p3 Deposit by the __@p3b* end of the next month__ once unpaid FUTA tops $500
--- @rl
# Under $500, FUTA __@ti4 rolls forward__
[left 38]
image safe 1:1 w=460
[right]
list plain
- @q1 Kodiak Corp. ($630): deposit by __@q1b* April 30__
- @q2 Small shop ($420): __@q2b no Q1 deposit__
- @q3 Carries forward until running total // passes __@q3b $500__, or year-end __@q3c Form 940__
```

[fn] [ti1] FUTA, the Federal Unemployment Tax Act, runs separately. [ft] It's paid [ftb] only by the employer if it [c1] paid [c1b] $1,500 or more in any quarter [c2] or had a worker in [c2b] 20 weeks. [rt] [r1] The rate is 6.0% on each worker's first $7,000, or $420. [r2] Timely state tax earns a 5.4% credit, [r3] leaving [ti2] [r3b] 0.6%, or [r3c] $42 per worker. [r4] Nothing is [r4b] withheld from workers. [dp] Deposits wait for [ti3] a $500 trigger. [p3] Deposit by the [p3b] end of the month after a quarter once unpaid FUTA exceeds $500. [p1] Fifteen workers at Kodiak Corp. owe [p1b] $630. [p2] Ten workers at a small shop owe [p2b] $420. [rl] Under that trigger, FUTA [ti4] rolls forward. [q1] Kodiak must send its first-quarter tax in by [q1b] April 30. [q2] The smaller shop owes [q2b] no first-quarter deposit at all; [q3] its unpaid balance rolls forward until the running sum clears [q3b] $500 or settles on year-end [q3c] Form 940.

## Inside the trust fund vault (trust)

```screen
# Kodiak Corp. skips __@ti1 two quarters__ of payroll tax
[left 56]
doc Unpaid payroll taxes ;; Two quarters
- @d1 Income tax withheld | __@d1b $44,000__
- @d2 Employee FICA withheld | __@d2b 16,000__
- @d3 Employer FICA | 16,000
- @d4 FUTA tax | 1,200
- (total) @d5 Total unpaid | ((@d5b=black $77,200))
[right]
image payroll-trust-vault 1:1 w=420
--- @st
# Only withheld taxes are __@ti2* trust fund taxes__
stack @st max=77200 Kodiak Corp.'s unpaid bill: $77,200
- @s1 green 44000 __@s1b $44,000__ ;; Withheld income tax
- @s2 green 16000 __@s2b $16,000__ ;; Employee FICA
- @s3 gray 17200 __@s3b $17,200__ ;; __@s3c=yellow Employer FICA + FUTA__
eq @e1 $44,000 + $16,000 | @e2 = ((@e2b $60,000))
text @s5 Maximum Trust Fund Recovery Penalty: __@s5b* 100%__ of trust fund taxes
--- @cl
# The penalty __@ti3* survives__ when the company closes
buckets h=210
- @k1 ![payroll-trust-vault] Personal penalty
  - @k1b __@k1c $60,000__ trust fund tax
  - @k1d Collects from __@k1e* responsible people__
- @k2 ![closed-office] Corporate debt only
  - @k2b __@k2c=yellow $17,200__ employer FICA and FUTA
  - @k2d Not part of this penalty
```

Now suppose cash runs dry and Kodiak Corp. skips [ti1] two quarters before failing. [d1] It withheld [d1b] $44,000 of income tax [d2] and [d2b] $16,000 of employee FICA. [d3] It also owes $16,000 of employer FICA [d4] and $1,200 of FUTA, [d5] [d5b] $77,200 in all. [st] How large is the Trust Fund Recovery Penalty? [s1] The [s1b] withheld income tax [s2] and [s2b] the employee share of FICA came straight out of worker paychecks. [ti2] Those are trust fund taxes. [e1] Add those two withheld lines, [e2] and the trust fund balance is [e2b] $60,000. [s5] The penalty equals [s5b] 100% of that unpaid trust fund amount. [s3] The remaining [s3b] [s3c] employer FICA and FUTA were never withheld from workers, so they stay out. [cl] Even after Kodiak shuts down, [ti3] the penalty survives. [k1] The [k1b] [k1c] trust fund portion [k1d] can reach [k1e] responsible individuals personally. [k2] The [k2b] [k2c] employer taxes stay [k2d] a corporate debt only, never part of this penalty.

## Who gets hit with the penalty (who)

```screen
# Two yeses trigger __@ti1 personal liability__
stairs
- @q1 Was this person __@q1b* responsible__ // for paying taxes? | @q1+1.5 No > Not liable
- @q2 Did they act __@q2b* willfully__ // in not paying? | @q2+1.5 No > Not liable
- @q3 (end) __@q3b 100% personal // penalty__
--- @ppl
# Three people at __@ti2 Kodiak Corp.__
cards h=220
- @p1 ![signing] __@p1b Grant, CFO__ ;; Signs checks, // pays suppliers
- @p2 ![preparer] __@p2b Nadia, clerk__ ;; Prints checks // __@p2c on Grant's orders__
- @p3 ![boss] __@p3b Owen, owner__ ;; Owns 40%, // __@p3c signs nothing__
--- @tb
# Authority over payments __@ti3 decides responsibility__
table Person | Responsible? | Willful? | Penalty
- @t1 Grant (CFO) | __@t1a Yes__ | __@t1b Yes__ | ((@t1c $60,000))
- @t2 Nadia (bookkeeper) | __@t2a=yellow No__ | Not reached | $0
- @t3 Owen (40% owner) | __@t3a=yellow No__ | Not reached | $0
--- @bk
# A bookkeeper __@ti5 can be responsible__, too
[left 38]
image preparer 1:1 w=460
[right]
big @bk0 Job title __@bk0b=yellow does not decide__ it
list plain
- @bk1 No power to choose bills: __@bk1b not responsible__
- @bk2 Real authority to sign and pick // which bills get paid: __@bk2b* responsible__
--- @wl
# Paying suppliers instead __@ti4* counts as willful__
[left 38]
image bills 1:1 w=460
[right]
big @w1 No __@w1b=yellow fraud or bad motive__ needed
list plain
- @w2 Knew the payroll taxes were unpaid
- @w3 Chose to pay __@w3b* other creditors__ first
--- @js
# Several people can be __@ti6 liable at once__
[left 38]
image board 1:1 w=460
[right]
list plain
- @w4 IRS can assess __@w4b every__ responsible, willful person
- @w5 Collects the trust fund tax __@w5b* only once__
- @w6 Anyone who pays may seek __@w6b contribution__ from others
```

Not everyone who works at Kodiak owes that personal bill. [ti1] Personal liability takes two yeses. [q1] First, was the person [q1b] responsible, with real authority over which bills get paid? [q2] Second, did they act [q2b] willfully in not paying the IRS? [q3] Two yeses trigger the [q3b] 100% personal penalty. [ppl] Test [ti2] three people at Kodiak Corp. [p1] [p1b] Grant, the CFO, signs checks and pays suppliers instead. [p2] [p2b] Nadia prints checks [p2c] only on Grant's orders. [p3] [p3b] Owen owns 40% as a silent investor and [p3c] signs nothing. [tb] [ti3] Payment authority decides responsibility, not job title or stock alone. [t1] Grant ran the checkbook, so [t1a] yes, responsible, and [t1b] yes, willful, facing [t1c] $60,000. [t2] Nadia couldn't choose bills, so [t2a] no. [t3] Owen stayed out of payments, so [t3a] no. [bk] Don't assume [ti5] a bookkeeper is always safe, though. [bk0] Job title [bk0b] never settles it. [bk1] Merely following orders means [bk1b] not responsible, [bk2] while real authority over payments makes any officer, owner, or bookkeeper [bk2b] responsible. [wl] And [ti4] paying suppliers counts as willful. [w1] No [w1b] fraud or bad motive is needed. [w2] Knowing taxes are unpaid [w3] and paying [w3b] other creditors first is enough. [js] Finally, [ti6] several people can be liable at once. [w4] The IRS can assess [w4b] every responsible, willful officer, [w5] though it collects the trust fund tax [w5b] only once, [w6] and anyone who pays can seek [w6b] contribution from the others.

## Payroll taxes on one screen (recap)

```screen
# From the paycheck to __@ti1 the deposit__
recap
- @r1 :coins: FICA wages | Keep __@r1b* 401(k) deferrals__ in; drop cafeteria health
- @r2 :users: Two employers | Worker gets __@r2b* a credit__; employers get nothing
- @r3 :calendar: Lookback | __@r3b* July 1 to June 30__ sets next year's schedule
- @r4 :zap: $100,000 day | Next business day, then __@r4b* semiweekly__ next year
- @r5 :landmark: FUTA deposit | Due after a quarter once unpaid tax tops __@r5b* $500__
- @r6 :shield-alert: Trust fund | __@r6b=yellow* 100%__ of withheld tax on willful officers
```

Here's the whole path, from paycheck to [ti1] deposit. [r1] For FICA wages, [r1b] 401(k) deferrals stay in and cafeteria premiums come out. [r2] With two unrelated employers, the worker claims excess Social Security tax as [r2b] a credit; employers recover nothing. [r3] The [r3b] July 1 to June 30 lookback sets next year's schedule. [r4] Hit $100,000 in a day, and you deposit next business day and stay [r4b] semiweekly through next year. [r5] FUTA deposits wait until unpaid tax tops [r5b] $500. [r6] And unpaid withheld taxes trigger a [r6b] 100% personal penalty on willful responsible people.

## Where to go next (outro)

Every payroll problem comes down to three questions: which wages count, which clock sets the deposit date, and whose money was held in trust. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we put every business structure side by side, from day one filings to who gets paid first at the end. [date] See you there.
