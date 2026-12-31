---
number: 12.10
title: Deferred taxes // over three years
subtitle: Scheduling reversals across enacted future tax rates
bear: chart
voice: Rob
spoken: shine
strip: Enacted rates | Year 1 | Year 2 | Year 3
links: Accounting for Income Taxes: the chapter, practice questions, and simulations
---

## One rate is not always enough (hook)

```screen
# Deferred taxes use __@ti1 future enacted rates__
[left 44]
image deferred-tax-rate-staircase 4:3 w=540
[right]
big Under ASC 740, __@bal* balance sheet__ first
list plain
- @a1 One flat rate works only when // future rates __@a1a stay the same__
- @a2 When rates change by year, each reversal // uses __@yr* its own future rate__
--- @dtldta
# Two balances, __@ti1b opposite future effects__
buckets h=190
- @b1 ![bills] Deferred tax liability (__@dtl* DTL__)
  - @b1a Future taxable amounts
  - @b1b Raises future tax bills
- @b2 ![assets] Deferred tax asset (__@dta* DTA__)
  - @b2a Future deductible amounts
  - @b2b Lowers future tax bills
--- @when
# When do you need a __@ti2 reversal schedule__?
fork
- @f1 Does one enacted rate apply to every future year? | @f1b No > Schedule each year // at its own enacted rate
- @f2 (end) Multiply the total // difference by one rate
--- @trap0
# The __@ti3 current year's rate__ is only for this year
[left 40]
image tax-return 1:1 w=460
[right]
big Two jobs, __@two two different rates__
list plain
- @c1 __@c1a* Current tax:__ this year's return // uses this year's rate
- @c2 __@c2a* Deferred tax:__ future reversals // use future enacted rates
- @c3 Never value deferred taxes at // __@c3a=yellow* today's rate alone__
```

When tax rates stay flat forever, deferred taxes take just one step. [ti1] Under ASC 740, though, you measure them at future enacted rates. [bal] That is the balance sheet approach. [a1] One flat rate works only when rates [a1a] stay the same. [a2] When rates change by year, each reversal uses [yr] its own enacted rate. [dtldta] Keep the [ti1b] two balances clear. [b1] A deferred tax liability, or [dtl] DTL, tracks [b1a] future taxable amounts that [b1b] raise later tax bills. [b2] A deferred tax asset, or [dta] DTA, tracks [b2a] future deductible amounts that [b2b] lower later tax bills. [when] Here is the rule for [ti2] when to schedule. [f1] If one enacted rate fits every future year, [f2] multiply the whole difference by it. [f1b] When future rates differ, schedule each year's reversal separately. [trap0] Watch this trap first. [two] [ti3] Today's rate [c1] [c1a] applies only to current tax on this year's return. [c2] [c2a] Deferred taxes belong to later years, [c3] so never multiply them by [c3a] today's rate alone. [title] In this video, we will set up [setup] Kodiak Holdings and its rates, build [sched1] Year 1's schedules, record [prov1] the Year 1 tax provision, unwind [year2] Year 2 reversals, handle [year3] a Year 3 enacted rate cut, and review [traps] no backward tracing and the balance sheet.

## Kodiak Holdings and its rate staircase (setup)

```screen
strip 1
# Kodiak Holdings starts __@ti1 Year 1__ with zero deferred taxes
[left 40]
image factory-machine 1:1 w=460
[right]
big Kodiak Holdings, Year 1 facts
list plain
- @s1 Pretax financial income: __@s1a $400,000__
- @s2 Beginning DTL and DTA: __@s2a $0__
- @s3 Two temporary differences // and __@s3a one permanent difference__
--- @rates
strip done 1 @r4b 20-25-30%
# Three enacted rates are __@ti2 already law__ on Day 1
timeline pad=0 0..4
- @r1 year gray 0..1 Year 1: __@r1a 20%__
- @r2 year gray 1..2 Year 2: __@r2a 25%__
- @r3 year green 2..4 Year 3 and later: __@r3a* 30%__
text @r4 All three rates are __@r4a* enacted on Day 1__ and __@r4b govern future reversals__
--- @items
# Three items separate __@ti3 books from taxes__
cards h=190
- @m1 ![factory-machine] __@m1a* Machine ($200,000)__ ;; Book straight-line // __@m1b Tax accelerated__
- @w1 ![plan] __@w1a* Warranty ($30,000)__ ;; Expensed Year 1 // __@w1b Paid Years 2 and 3__
- @b1 ![bank] __@b1a* Municipal bonds__ ;; $10,000 interest // __@b1b Permanent__
```

Meet Kodiak Holdings, which starts [ti1] Year 1 fresh with [s2] [s2a] zero beginning deferred taxes. [s1] Year 1 pretax book income is [s1a] $400,000, [s3] with two temporary differences and [s3a] one permanent difference to sort out. [rates] Look at the rate staircase [ti2] already law on Day 1. [r1] Year 1 is [r1a] 20%. [r2] Year 2 steps up to [r2a] 25%. [r3] Year 3 and later sit at [r3a] 30%. [r4] Because all three rates are [r4a] enacted on Day 1, Year 1 deferred taxes look ahead and [r4b] use the rates for future reversals. [items] Sort the three items that separate [ti3] books from taxes. [m1] First, a [m1a] $200,000 machine uses 4-year straight-line for books and [m1b] accelerated depreciation for tax. [w1] Second, a [w1a] $30,000 Year 1 warranty is deducted only when [w1b] paid in Years 2 and 3. [b1] Third, $10,000 of [b1a] municipal bond interest is [b1b] permanent, so it never reverses and creates no deferred tax.

## Year 1: schedule the reversals (sched1)

```screen
strip 2
# Machine depreciation opens a __@ti1 $60,000 Year 1 gap__
table Machine ($200,000 cost) | Year 1 | Years 2-4 each
- @md1 Book depreciation (straight-line) | $50,000 | __@md1a $50,000__
- @md2 Tax depreciation (accelerated) | __@md2a $110,000__ | 30,000
- @md3 (total) Annual difference | ((@md3v=black -$60,000)) | ((@md3r +$20,000))
--- @chbd
# Machine: __@ti1b book basis stays above tax basis__
chart h=450 x=0..4 y=0..200000:50000 $ xt="0 Bought, 1 Year 1, 2 Year 2, 3 Year 3, 4 Year 4"
- @ch1 line dark 0,200000 1,150000 2,100000 3,50000 4,0 at=2.6,145000 to=2.1 ;; Book basis ($50k/yr)
- @ch2 line green 0,200000 1,90000 2,60000 3,30000 4,0 at=0.4,35000 to=1.5 ;; Tax basis
- @gap! span 1,93000 1,147000 dx=0
text @gap2 At the end of Year 1, book basis exceeds tax basis by __@gap2a* $60,000__
--- @dtl1
# Year 1 DTL: schedule __@ti2 each $20,000 reversal__
table Machine DTL, Dec 31, Year 1 | Reversal | Enacted rate | DTL
- @d2 Year 2 | $20,000 | 25% | ((@d2a=black $5,000))
- @d3 Year 3 | 20,000 | 30% | ((@d3a $6,000))
- @d4 Year 4 | 20,000 | 30% | ((@d4a $6,000))
- @dt (double) __@dta1=arrow Total DTL__ | $60,000 | | ((@dtv $17,000))
--- @dta1s
# Year 1 DTA: match __@ti3 warranty payouts__ to rates
table Warranty DTA, Dec 31, Year 1 | Deduction | Enacted rate | DTA
- @w2 Year 2 repairs | $10,000 | 25% | ((@w2a=black $2,500))
- @w3 Year 3 repairs | 20,000 | 30% | ((@w3a $6,000))
- @wt (double) __@wta=arrow Total DTA__ | $30,000 | | ((@wtv $8,500))
text @nva No valuation allowance is needed: __@nva2* full DTA is expected to be realized__
--- @short
# Every __@ti4 single-rate shortcut__ misses the mark
[left 36]
image calendar 1:1 w=420
[right]
table Method ($30,000 net diff.) | Rate | Net DTL
- @sh1 Year 1 rate | 20% | __@sh1a=yellow $6,000__
- @sh2 Year 2 rate | 25% | __@sh2a=yellow $7,500__
- @sh3 Year 3 rate | 30% | __@sh3a=yellow $9,000__
- @sh4 (total) __@sh4a* Scheduled by year__ | By year | ((@sh4v $8,500))
```

Start with the machine in Year 1. [md1] Book depreciation is $50,000 in Year 1 and [md1a] $50,000 in each of Years 2 through 4. [md2] Tax deducts [md2a] $110,000 in Year 1 and $30,000 a year after that. [md3] That opens a [ti1] [md3v] $60,000 Year 1 gap that reverses by [md3r] $20,000 each year. [chbd] See both bases on one chart: [ch1] [ti1b] book basis drops to $150,000, [ch2] while tax basis drops to $90,000. [gap] [gap2] That leaves a [gap2a] $60,000 future taxable amount. [dtl1] Schedule [ti2] each $20,000 reversal for the Year 1 DTL. [d2] Year 2 at 25% is [d2a] $5,000. [d3] Year 3 at 30% is [d3a] $6,000. [d4] Year 4 at 30% is [d4a] $6,000. [dt] [dta1] Total Year 1 DTL is [dtv] $17,000. [dta1s] Schedule the warranty DTA by [ti3] repair payouts. [w2] $10,000 in Year 2 at 25% gives [w2a] $2,500. [w3] $20,000 in Year 3 at 30% gives [w3a] $6,000. [wt] [wta] Total DTA is [wtv] $8,500. [nva] Kodiak expects solid future profits, so [nva2] no valuation allowance is needed. [short] Watch why [ti4] single-rate shortcuts fail on the $30,000 net difference. [sh1] At 20%, [sh1a] $6,000. [sh2] At 25%, [sh2a] $7,500. [sh3] At 30%, [sh3a] $9,000. [sh4] Only [sh4a] scheduling each year lands on the true net DTL of [sh4v] $8,500.

## Year 1: current, deferred, and total tax (prov1)

```screen
strip 2
# Year 1 bridge: from __@ti1 book income to taxable income__
bridge h=420 min=300000 $
- @b1 (start) Pretax // income | 400000
- @b2 Muni // interest | -10000
- @b3 Excess tax // depr. | -60000
- @b4 Warranty // accrual | +30000
- @b5 (total) Taxable // income | ((@b5v 360000))
small Columns start at $300,000
--- @cur1
# Year 1 tax expense splits into __@ti2 two pieces__
stack max=80500 Year 1 total income tax expense: __@tot1 $80,500__
- @cu1 gray 72000 __@cu1a $72,000__ ;; Current tax: $360,000 × 20%
- @df1 green 8500 __@df1a* $8,500__ ;; Deferred tax: $17,000 DTL - $8,500 DTA
eq @eq1 $72,000 current | @eq2 + $8,500 deferred | @eq3 = ((@eq3v **$80,500**))
--- @je1
strip done 2 @j4 $80,500
# Year 1 journal entry records __@ti3 both pieces__
journal December 31, Year 1
- @j1 Dr __@j1a Income tax expense__ | 80,500
- @j2 Dr __@j2a Deferred tax asset__ | 8,500
- @j3 Cr __@j3a Income taxes payable__ | 72,000
- @j4 Cr __@j4a Deferred tax liability__ | 17,000
--- @why1
# Why Year 1 tax is __@ti4 $2,500 higher__ than 20%
[left 36]
image calculator-tape 1:1 w=420
[right]
big Flat 20% check: __@fl1=black $78,000__
table Rate-step check | Net shift | Extra tax
- @wh1 Year 2 (+5%) | +$10,000 | __@wh1a +$500__
- @wh2 Year 3 (+10%) | $0 | __@wh2a $0__
- @wh3 Year 4 (+10%) | +$20,000 | __@wh3a +$2,000__
- @wh4 (total) Rate jump | | __@wh4a* +$2,500__
```

Now finish Year 1's full tax provision. [b1] Start from [ti1] book income of $400,000. [b2] Subtract $10,000 of municipal bond interest. [b3] Subtract $60,000 of excess tax depreciation. [b4] Add back $30,000 of unpaid warranty. [b5] Taxable income is [b5v] $360,000. [cur1] That builds [ti2] two pieces of tax expense. [cu1] Current tax uses Year 1's 20% rate, giving [cu1a] $72,000. [df1] Deferred tax is $17,000 minus $8,500, or [df1a] $8,500. [eq1] [eq2] [eq3] Total Year 1 tax expense is [tot1] [eq3v] $80,500. [je1] Post the December 31 entry to book [ti3] both pieces together. [j1] Debit [j1a] income tax expense for $80,500, [j2] debit [j2a] deferred tax asset for $8,500, [j3] credit [j3a] income taxes payable for $72,000, [j4] and credit [j4a] deferred tax liability for $17,000. [why1] Run a quick sanity check on that number. At a flat 20%, $390,000 of taxable book income costs [fl1] $78,000. Why is Year 1 [ti4] $2,500 higher? [wh1] Shifting a net $10,000 into Year 2 at 25% adds [wh1a] $500. [wh2] Year 3 reversals offset and net to [wh2a] zero. [wh3] Shifting $20,000 into Year 4 at 30% adds [wh3a] $2,000. [wh4] Those higher future rates add [wh4a] $2,500.

## Year 2: reversals unwind at 25% (year2)

```screen
strip 3
# Year 2: __@ti1 prior differences begin to reverse__
bridge h=420 min=380000 $
- @y2a (start) Pretax // income | 420000
- @y2b Muni // interest | -10000
- @y2c Depr. // reversal | +20000
- @y2d Warranty // paid | -10000
- @y2e (total) Taxable // income | ((@y2v 420000))
--- @cur2
# Year 2 current tax uses __@ti1b Year 2's 25% rate__
[left 38]
image tax-return 1:1 w=440
[right]
big Year 2 taxable income: $420,000
eq @c21 $420,000 × 25% | @c22 = ((@y2cv **$105,000**))
text @c23 Year 2's 25% rate governs __@c23a* current tax only__
--- @sch2
# Year 2 ending balances look only at __@ti2 Years 3 and 4__
table Ending balances, Dec 31, Year 2 | Remaining | Enacted rate | Balance
- @s21 Machine DTL (Year 3) | $20,000 | 30% | $6,000
- @s22 Machine DTL (Year 4) | 20,000 | 30% | 6,000
- @s23 (total) __@s23a Ending DTL__ | $40,000 | | ((@s23v $12,000))
- @s24 (total) __@s24a Ending DTA (Year 3 warranty)__ | $20,000 | 30% | ((@s24v $6,000))
--- @tac2a
# Year 2 DTL drops by __@ti3 $5,000__
tacct Deferred tax liability
- @t1 right Beginning (Year 1) | 17,000
- @t2 left __@t2a Year 2 reversal ($20,000 × 25%)__ | 5,000
- @t3 right (total) Ending (Year 2) | ((@t3v 12,000))
--- @tac2b
# Year 2 DTA drops by $2,500, leaving a __@ti3b net benefit__
tacct Deferred tax asset
- @t4 left Beginning (Year 1) | 8,500
- @t5 right __@t5a Year 2 reversal ($10,000 × 25%)__ | 2,500
- @t6 left (total) Ending (Year 2) | ((@t6v 6,000))
eq @e21 Change in DTL (-$5,000) | @e22 - Change in DTA (-$2,500) | @e23 = __@e23a* -$2,500 benefit__
--- @je2
strip done 3 @j24 $102,500
# Year 2 entry records a __@ti4 $2,500 deferred tax benefit__
journal December 31, Year 2
- @j21 Dr __@j21a Income tax expense__ | 102,500
- @j22 Dr __@j22a Deferred tax liability__ | 5,000
- @j23 Cr __@j23a Deferred tax asset__ | 2,500
- @j24 Cr __@j24a Income taxes payable__ | 105,000
--- @chk2
# Why Year 2 equals __@ti5 25% of taxable book income__
[left 38]
image ledger 1:1 w=440
[right]
big $410,000 × 25% = ((@ck2v $102,500))
list plain
- @ck1 No new temporary differences // started in Year 2
- @ck2 No enacted tax rate changed // during Year 2
- @ck3 Both reversals unwound // cleanly at __@ck3a* 25%__
```

Move to Year 2, as [ti1] prior differences begin reversing. [y2a] Pretax book income is $420,000, [y2b] less $10,000 of municipal bond interest. [y2c] Depreciation now adds back $20,000, [y2d] and paying $10,000 of warranty deducts $10,000. [y2e] Taxable income lands at [y2v] $420,000. [cur2] Compute current tax at [ti1b] Year 2's 25% rate: [c21] $420,000 times 25% [c22] equals [y2cv] $105,000. [c23] Again, 25% governs [c23a] current tax only. [sch2] Measure year-end balances using only [ti2] Years 3 and 4. [s21] [s22] The remaining $40,000 of machine reversals sit at 30%, [s23] [s23a] so ending DTL is [s23v] $12,000. [s24] [s24a] The remaining $20,000 warranty sits in Year 3 at 30%, leaving ending DTA at [s24v] $6,000. [tac2a] Check the DTL T-account: [t1] starting from $17,000, [t2] [t2a] Year 2's reversal removes [ti3] $5,000, [t3] ending at [t3v] $12,000. [tac2b] Check the DTA T-account: [t4] starting from $8,500, [t5] [t5a] Year 2's reversal removes $2,500, [t6] ending at [t6v] $6,000. [e21] [e22] Negative $5,000 minus negative $2,500 [e23] creates a [ti3b] [e23a] $2,500 deferred tax benefit. [je2] Post Year 2's entry with that [ti4] $2,500 benefit. [j21] Debit [j21a] income tax expense for $102,500, [j22] debit [j22a] deferred tax liability for $5,000, [j23] credit [j23a] deferred tax asset for $2,500, [j24] and credit [j24a] income taxes payable for $105,000. [chk2] Check the total: $410,000 times 25% is [ck2v] $102,500, [ti5] exact. [ck1] With no new differences [ck2] and no rate change, [ck3] both reversals unwound at [ck3a] 25%.

## Year 3: a newly enacted rate drop (year3)

```screen
strip 4
# In Year 3, lawmakers enact a __@ti1 lower Year 4 rate__
[left 40]
image government 1:1 w=460
[right]
big New law enacted in Year 3
list plain
- @g1 Year 3 rate stays at __@g1a 30%__
- @g2 Year 4 and later drop from // 30% down to __@g2a* 22%__
- @g3 Remeasure in __@g3a* Year 3__, the period // of enactment, never when proposed
--- @cur3
# Year 3 current tax stays at __@ti1b 30%__
table Kodiak Holdings, Year 3 current tax | Amount
- @c31 Pretax book income (no muni interest) | $450,000
- @c32 Depr. reversal (+$20k) and warranty (-$20k) | 0
- @c33 Taxable income | $450,000
- @c34 (total) __@c34a Current tax at 30%__ | ((@y31v=black $135,000))
--- @sch3
# Year 3 balances: DTA hits zero, __@ti2 DTL drops to 22%__
table Ending balances, Dec 31, Year 3 | Remaining | Enacted rate | Balance
- @y32 Machine DTL (Year 4) | $20,000 | __@y32r* 22%__ | ((@y32v $4,400))
- @y33 Warranty DTA (paid off) | $0 | | ((@y33v $0))
--- @br3
# Split the __@ti3 $7,600 DTL drop__ into two causes
bridge h=420 $
- @br31 (start) Beginning // DTL | 12000
- @br32 Year 3 reversal // ($20k × 30%) | -6000
- @br33 green Year 4 rate drop // ($20k × 8%) | -1600
- @br34 (total) Ending // DTL | ((@br34v 4400))
--- @je3
strip done 4 @j34 $133,400
# Year 3 entry captures __@ti4 the $1,600 rate benefit__
journal December 31, Year 3
- @j31 Dr __@j31a Income tax expense__ | 133,400
- @j32 Dr __@j32a Deferred tax liability__ | 7,600
- @j33 Cr __@j33a Deferred tax asset__ | 6,000
- @j34 Cr __@j34a Income taxes payable__ | 135,000
--- @dir
# Rate cuts do __@ti5 opposite things__ to a DTL and a DTA
buckets h=200
- @dr1 ![deferred-tax-rate-staircase] __@dr1a* Lower rate on a DTL__
  - @dr2 Smaller future tax bill
  - @dr3 Creates a __@dr3a* tax benefit__ (lower expense)
- @dr4 ![bills] __@dr4a* Lower rate on a DTA__
  - @dr5 Smaller future tax savings
  - @dr6 Creates __@dr6a=yellow* tax expense__ (higher expense)
```

Now add Year 3's twist. [ti1] During Year 3, lawmakers enact a new tax law. [g1] Year 3 stays at [g1a] 30%, [g2] while Year 4 and later drop from 30% to [g2a] 22%. [g3] Ignore proposed bills and remeasure deferred taxes in [g3a] Year 3, the period of enactment. [cur3] Compute Year 3 current tax first. [c31] Pretax income is $450,000 with no municipal bonds. [c32] The $20,000 depreciation reversal and final $20,000 warranty payout offset to zero, [c33] leaving taxable income at $450,000. [c34] [c34a] At [ti1b] 30%, current tax is [y31v] $135,000. [sch3] Now remeasure year-end balances. [y33] With the warranty paid off, ending DTA is [y33v] zero. [y32] The last $20,000 machine reversal sits in Year 4, and [ti2] at the new [y32r] 22% rate, ending DTL is [y32v] $4,400. [br3] Split that [ti3] $7,600 DTL drop in two. [br31] Start at $12,000. [br32] Year 3's reversal removes $6,000 at 30%. [br33] Cutting Year 4's rate by 8 points removes $1,600 more, [br34] landing at [br34v] $4,400. [je3] Since the deferred tax asset drops by $6,000, net deferred tax is negative $1,600, [ti4] a $1,600 benefit from the rate cut. [j31] Debit [j31a] income tax expense for $133,400, [j32] debit [j32a] deferred tax liability for $7,600, [j33] credit [j33a] deferred tax asset for $6,000, [j34] and credit [j34a] income taxes payable for $135,000. [dir] Always check direction: a rate cut does [ti5] opposite things. [dr1] [dr1a] On a DTL, [dr2] it shrinks a future bill, [dr3] giving a [dr3a] tax benefit. [dr4] [dr4a] On a DTA, [dr5] it shrinks future savings, [dr6] creating [dr6a] extra expense.

## No backward tracing, and the balance sheet (traps)

```screen
strip off
# What if the rate cut hits an __@ti1 OCI deferred tax__?
[left 40]
image bills 1:1 w=440
[right]
big Available-for-sale debt gain in OCI
list plain
- @o1 Unrealized gain in OCI: __@o1a $50,000__
- @o2 Original DTL at 30% (in OCI): __@o2a $15,000__
- @o3 Year 4 rate drops to 22%: DTL falls to __@o3a $11,000__
--- @noback
# GAAP forbids __@ti2 backward tracing__ to OCI
journal December 31, Year 3
- @nb1 Dr __@nb1a Deferred tax liability__ | 4,000
- @nb2 Cr __@nb2a* Income tax expense (continuing ops)__ | 4,000
note @nb3 The rule ;; Every enacted rate change goes to __@nb3a=yellow* continuing operations__, never back to OCI.
--- @bstable
# Gross DTL and DTA over __@ti3a all three years__
table Kodiak Holdings (federal) | DTL | DTA | Net DTL
- @bt1 End of Year 1 | $17,000 | $8,500 | ((@bt1v=black $8,500))
- @bt2 End of Year 2 | 12,000 | 6,000 | ((@bt2v $6,000))
- @bt3 End of Year 3 | 4,400 | 0 | ((@bt3v $4,400))
--- @bschart
# Three years of __@ti3 Kodiak Holdings' net DTL__
columns h=380 max=10000 $
- (legend) green Net noncurrent DTL (federal)
- @bs1 Year 1 | ((@bs1v=black 8500))
- @bs2 Year 2 | ((@bs2v 6000))
- @bs3 Year 3 | ((@bs3v 4400))
text @bs4 Each year reports __@bs4a* one net noncurrent liability__
--- @bsrule
# Every deferred tax balance is __@ti4 noncurrent__
[left 40]
image assets 1:1 w=440
[right]
list plain
- @br1 __@br1a* All DTAs and DTLs are noncurrent__, // even reversals due next year
- @br2 Net DTA and DTL within the // __@br2a* same tax jurisdiction__
- @br3 Income taxes payable stays // a __@br3a current liability__
```

Catch one final trap. [ti1] What if Year 3's rate cut hits a deferred tax from other comprehensive income, or OCI? [o1] Suppose Kodiak Holdings had a [o1a] $50,000 unrealized gain on available-for-sale debt in OCI [o2] with a [o2a] $15,000 DTL at 30%. [o3] At 22%, it drops to [o3a] $11,000, down $4,000. [noback] Where does that credit go? [ti2] GAAP forbids backward tracing. [nb1] Debit [nb1a] deferred tax liability for $4,000 [nb2] and credit [nb2a] income tax expense from continuing operations for $4,000. [nb3] Every enacted rate change hits [nb3a] continuing operations, never OCI. [bstable] Now track gross balances across [ti3a] all three years: [bt1] Year 1 nets to [bt1v] $8,500, [bt2] Year 2 to [bt2v] $6,000, [bt3] and Year 3 to [bt3v] $4,400. [bschart] See [ti3] Kodiak Holdings' net DTL step down on the balance sheet: [bs1] [bs1v] $8,500, [bs2] [bs2v] $6,000, [bs3] and [bs3v] $4,400, [bs4] each shown as [bs4a] one net noncurrent liability. [bsrule] Lock in three rules: [br1] [br1a] every DTA and DTL is [ti4] noncurrent; [br2] net only within the [br2a] same tax jurisdiction; [br3] and keep income taxes payable separate as a [br3a] current liability.

## The whole thing on one screen (recap)

```screen
# Deferred taxes across multiple enacted rates
recap
- @rc1 :layers: Schedule reversals | Match each year to __@rc1a* its enacted rate__
- @rc2 :calendar: Current vs. deferred | Today's rate for current; __@rc2a* future rates__ for deferred
- @rc3 :scale: Balance sheet rule | Deferred tax equals __@rc3a* change in DTL minus DTA__
- @rc4 :landmark: Rate changes | Remeasure in the __@rc4a* period of enactment__
- @rc5 :arrow-left-right: Rate cut sign | DTL gives a benefit; DTA gives __@rc5a=yellow* expense__
- @rc6 :shield-alert: No backward tracing | Rate changes hit __@rc6a* continuing ops__ (even OCI)
```

Here is the whole three-year map on one screen. [rc1] Match each future reversal to [rc1a] its own enacted rate. [rc2] Use today's rate for current tax and [rc2a] future rates for deferred tax. [rc3] Compute deferred tax as [rc3a] change in DTL minus change in DTA. [rc4] Remeasure balances in the [rc4a] period of enactment, never when proposed. [rc5] Remember the sign: a rate cut makes a DTL a benefit and a DTA [rc5a] an expense. [rc6] And with no backward tracing, every rate change hits [rc6a] continuing operations, even on OCI items.

## Where to go next (outro)

Schedule each reversal by year and enacted rate, and multi-year tax provisions become clean, reliable arithmetic. [links] The full Accounting for Income Taxes chapter is free on cpabear.com, with practice questions and simulations. [next] In the next video, we will check a draft tax provision and its footnote, covering the rate reconciliation, taxes paid, and balance sheet netting. [date] See you there.
