---
number: 12.11
title: Known, judged, // or projected
subtitle: Put three kinds of misstatement on one schedule, and evaluate last year's too
bear: lantern
voice: Rob
spoken: shine
strip: Three types | Schedule | Prior year | Classification
links: Misstatements and Internal Control Deficiencies: the chapter, practice questions, and simulations
---

## Three kinds of errors on one schedule (hook)

```screen
# Every audit error falls into __@ti1 one of three buckets__
[left 40]
image misstatement-three-buckets 4:3 w=500
[right]
big Evaluating misstatements
list plain
- @b1 __@b1b* Factual__: no doubt at all
- @b2 __@b2b* Judgmental__: unreasonable estimate or policy
- @b3 __@b3b* Projected__: sample applied to whole balance
--- @who
# Meet __@ti2 Panda Retail Inc.__
[left 38]
image shopkeeper 4:5 w=420
[right]
big Panda Retail Inc.
list plain
- @biz Specialty __@biz2 home-goods chain__
- @non Private nonissuer under // __@gaas* AICPA GAAS__
- @mat Year 2 materiality: __@mat2* $300,000__ // Clearly trivial: __@trv* $15,000__
--- @goal
# Why sorting errors __@ti3 changes your opinion__
cards h=180
- @g1 ![bills] __@g1b* One schedule__ ;; Combine all three // error types
- @g2 ![tilted-scale] __@g2b* Prior-year errors__ ;; Rollover vs. // iron curtain
- @g3 ![moved-accounts] __@g3b* Wrong lines__ ;; Small size can // break a covenant
```

At the end of every audit, the errors you find never arrive in one neat pile. [ti1] Every misstatement fits into one of three buckets: [b1] [b1b] factual errors with no doubt, [b2] [b2b] judgmental differences in estimates or policies, [b3] or [b3b] projected errors from a sample. [who] Let's build one schedule for [ti2] Panda Retail Inc., [biz] a chain of [biz2] home-goods stores. [non] Bear and Partners audits Year 2 under [gaas] AICPA Generally Accepted Auditing Standards, or GAAS. [mat] Reassessed materiality is [mat2] $300,000, and our clearly trivial line at 5% is [trv] $15,000. [goal] Sorting errors cleanly [ti3] decides the opinion: [g1] combine all three on [g1b] one schedule, [g2] test [g2b] last year's errors two ways, [g3] and spot [g3b] wrong lines that hide a broken covenant. [title] In this video, we will [three] sort our findings into three buckets, [schedule] build the full summary schedule, [prioryear] compare rollover and iron curtain, [class1] test a large harmless error, [class2] catch a small material one, and [report] bring the results to the board.

## Sort findings into three buckets (three)

```screen
strip 1
# Leave out only what is __@ti1 clearly trivial__
[left 38]
image receipts 4:3 w=460
[right]
big Materiality: $300,000 | Trivial: $15,000
list
- (x@x1) @x1 __@x1b $8,000__ duplicate utility bill ;; Under $15,000: __@x1c=yellow* leave out__
- (v@v1) @v1 __@v1b $75,000__ cutoff sale fixed ;; Corrected: keep on __@v1c* audit log__
- (v@v2) @v2 Three unfixed errors above $15,000 ;; Go on the __@v2c* uncorrected summary__
--- @trv2
# Clearly trivial is __@ti5 NOT the same as immaterial__
stack max=300000 Overall materiality: $300,000
- @m1 gray 300000 $300,000 ;; 5% of $6,000,000 actual income
stack max=300000 Clearly trivial cutoff: 5% of materiality
- @m2 green 15000 ((@m2b $15,000)) ;; Accumulate everything above this line
text @m3 Every error above $15,000 goes into the __@m3b* audit file__
--- @log
# Why we still log __@ti7 corrected misstatements__
[left 38]
image report 1:1 w=440
[right]
big Fixed before the audit report
list plain
- @lg1 Stays off the __@lg1b uncorrected schedule__
- @lg2 Stays inside the __@lg2b* audit workpapers__
- @lg3 Material error caught by audit flags a // __@lg3b=yellow* material weakness__ in internal control
--- @fac
# Bucket 1: __@ti2 factual misstatement__
[left 38]
image bills 4:3 w=460
[right]
big No doubt about the amount
list plain
- @f1 Omitted December __@f1b repair bill__
- @f2 Exact vendor invoice: __@f2b* $65,000__
- @f3 Overstates income __@f3b +$65,000__ // Understates liabilities __@f3c -$65,000__
--- @jud
# Bucket 2: __@ti3 judgmental misstatement__
svg h=380
<g data-at="jud"><path d="M0 240H1480" fill="none" stroke="var(--text)" stroke-width="3" /></g>
<g data-at="rng" data-fx="sweep"><rect x="820" y="222" width="420" height="36" fill="var(--marker)" /></g>
<g data-at="rng+0.3"><path d="M820 216V264M1240 216V264" stroke="var(--text)" stroke-width="3" /><text x="820" y="318" text-anchor="middle" hl="nr">$340,000</text><text x="1240" y="318" text-anchor="middle">$410,000</text><text class="ax" x="1030" y="368" text-anchor="middle">Auditor's reasonable range</text></g>
<g data-at="rec"><path d="M240 216V264" stroke="var(--text)" stroke-width="3" /><text x="240" y="318" text-anchor="middle">$220,000</text><text class="ax" x="240" y="368" text-anchor="middle">Panda Retail Inc.</text></g>
<arrow x="250" y="122" width="560" class="green" data-at="gap!" />
<g data-at="gap+0.3"><text x="530" y="88" text-anchor="middle" ring="g120">$120,000</text></g>
text @in Inside the range = __@in2* $0 misstatement__ (still watch for bias)
--- @jpol
# Judgmental errors come from __@ti6 two sources__
buckets h=180
- @jp1 ![workpaper-review-notes] Unreasonable estimate
  - @jp1a Management falls __@jp1b outside // our reasonable range__
  - @jp1c Measure only to the __@jp1d* nearest end__
- @jp2 ![notes] Inappropriate policy
  - @jp2a Accounting method does __@jp2b not fit // the transaction__
  - @jp2c Still accumulated as __@jp2d* judgmental__
--- @prj
# Bucket 3: __@ti4 projected misstatement__
[left 38]
image sample-selection-jar 4:3 w=460
[right]
stack max=140000 Found in sample
- @s1 green 18000 $18,000
stack max=140000 Projected to full balance
- @s2 gray 140000 $140,000
list plain
- @p1 List __@p1b* $140,000__ (never add $18k)
- @p2 Carries __@p2b=yellow* sampling risk__
```

Step one: sort our findings. [ti1] Leave out only what is clearly trivial. [x1] An [x1b] $8,000 duplicate utility bill sits below our cutoff, so we [x1c] leave it out. [v1] Panda Retail fixed a [v1b] $75,000 cutoff sale; keep it on the [v1c] audit log, not the unfixed list. [v2] Three unfixed errors above the floor go on our [v2c] uncorrected summary. [trv2] Watch this exam trap: clearly trivial is [ti5] not the same as immaterial. [m1] Overall materiality is $300,000, [m2] while clearly trivial is just [m2b] $15,000. [m3] Every error above that tiny floor goes in the [m3b] audit file. [log] Remember why we still log [ti7] corrected misstatements. [lg1] A fixed error stays off the [lg1b] uncorrected schedule, [lg2] yet it stays in the [lg2b] audit workpapers. [lg3] A material error that only our audit caught flags a [lg3b] material weakness in internal control. [fac] Bucket one is a [ti2] factual misstatement: [f1] a missed December [f1b] repair bill. [f2] The invoice proves [f2b] $65,000 with no doubt, [f3] overstating income [f3b] and understating liabilities [f3c] by that exact sum. [jud] Bucket two is a [ti3] judgmental misstatement on warranties. [rec] Panda Retail booked $220,000; [rng] our range runs $340,000 to $410,000. [gap] Measure only to the [nr] nearest end: [g120] $120,000. [in] Inside our range is [in2] zero misstatement, though watch for bias. [jpol] Judgmental errors come from [ti6] two sources: [jp1] an estimate [jp1a] [jp1b] outside our range, [jp1c] measured to the [jp1d] nearest end, [jp2] or a policy that [jp2a] [jp2b] does not fit GAAP, [jp2c] also booked as [jp2d] judgmental. [prj] Bucket three is a [ti4] projected misstatement: [s1] $18,000 found in our receivables sample [s2] projects to $140,000 total. [p1] List [p1b] $140,000 without adding the sample twice, [p2] noting [p2b] sampling risk means the true error could be larger.

## Build one unified schedule (schedule)

```screen
strip 2
strip done 1 @sc0 3 buckets measured
# First, __@ti5 reassess materiality__ on actual results
table Materiality benchmark | Pretax income | 5% materiality
- @rm1 Planned (interim estimate) | $7,000,000 | ((@rm1b=black $350,000))
- @rm2 Actual Year 2 results | $6,000,000 | ((@rm2b $300,000))
text @rm3 Lower actual income pulled materiality down from $350,000 to __@rm3b* $300,000__
--- @sch
# Put all three buckets on __@ti1 one summary schedule__
table tight Item | Type | Income | Assets | Liab.
- @r1 Repair bill | Factual | ((@i1 +$65,000)) | $0 | -$65,000
- @r2 Warranty | Judgmental | ((@i2 +$120,000)) | $0 | -$120,000
- @r3 Receivables | Projected | ((@i3 +$140,000)) | +$140,000 | $0
- (total) @tot Total | | ((@i4 +$325,000)) | +$140,000 | -$185,000
small + = overstated, - = understated | Materiality: $300,000
--- @agg
# Each error looks small, yet __@ti4 together they cross the line__
stack max=360000 Cumulative pretax income overstatement
- @a1 gray 65000 $65k ;; Factual
- @a2 gray 120000 $120k ;; Judgmental
- @a3 green 140000 $140k ;; Projected
- (mark) @lm0 300000 $300,000 materiality
text @a4 Total is __@a4b $325,000__: __@a4c* material in the aggregate__
--- @pop
# What if management __@ti2 fixes the receivables__?
[left 38]
image plan 1:1 w=440
[right]
big Management checks all invoices
list numbers
- @m1 Panda Retail Inc. reprices all invoices // and corrects __@m1b $115,000__
- @m2 Do __@m2b=yellow* not accept__ management's check // as final evidence
- @m3 Do __@m3b=yellow* not book__ a $25,000 plug
- @m4 Perform __@m4b* additional procedures__ // to test what remains
--- @off
# Big errors do __@ti3=yellow not cancel__ each other
svg h=330
<g data-at="o1"><text x="0" y="34">Revenue overstated: income +$350,000</text></g>
<g data-at="o1" data-fx="sweep"><bar x="0" y="60" width="1360" height="68" class="gray" /></g>
<g data-at="o2"><text x="0" y="210">Expense overstated: income -$310,000</text></g>
<g data-at="o2" data-fx="sweep"><bar x="0" y="236" width="1205" height="68" class="gray" /></g>
<g data-at="lm" data-fx="fade"><path d="M1165 44V144" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /></g>
<g data-at="lm"><text x="1165" y="30" text-anchor="middle" hl="lmb">$300,000</text></g>
list plain
- @nt Net income effect is only __@nt2 $40,000__
- @al Revenue alone beats $300,000: __@al2=yellow* still material!__
```

Step two: build the schedule. [sc0] First, [ti5] reassess materiality on actual results. [rm1] Planned income of $7,000,000 gave materiality of [rm1b] $350,000. [rm2] Actual Year 2 income hit $6,000,000, pulling the bar down to [rm2b] $300,000. [rm3] Judge every error against that lower [rm3b] limit. [sch] Put all three buckets on [ti1] one summary schedule: [r1] repair bill [i1] lifts income $65,000, [r2] warranty [i2] adds $120,000, [r3] and projected receivables [i3] add $140,000, [tot] totaling [i4] $325,000. [agg] Watch them stack: [a1] factual, [a2] judgmental, [a3] and projected each sit under [lm0] materiality alone, yet [ti4] together [a4] they hit [a4b] $325,000 and are [a4c] material in the aggregate. [pop] What if management checks all invoices and [ti2] fixes receivables? [m1] Say Panda Retail corrects [m1b] $115,000. [m2] Never [m2b] accept its check as final evidence, [m3] and never [m3b] leave $25,000 as a plug. [m4] Run [m4b] additional procedures, like a fresh sample, to test what remains. [off] Also, [ti3] big errors do not cancel out. [o1] Overstating revenue $350,000 [o2] and expense $310,000 [nt] nets to [nt2] $40,000, [al] yet revenue alone crosses [lm] [lmb] materiality and is [al2] still material.

## Evaluate last year's errors two ways (prioryear)

```screen
strip 3
strip done 2 @py0 $325k total on schedule
# The warranty was __@ti1 already wrong in Year 1__
[left 38]
image workpaper-review-notes 5:6 w=420
[right]
stack max=120000 Year 2 warranty understatement: $120,000
- @y1 gray 90000 ((@y1b $90,000)) ;; Carried from Year 1
- @y2 green 30000 ((@y2b $30,000)) ;; New in Year 2
text @cfo CFO asks: "Why count last year's $90,000 // against __@cfo2 Year 2 income__?"
--- @rol
# Lens 1: __@ti5 rollover__ (Year 2 income statement)
bridge h=400 $
- @rl1 (start) Factual // repair bill | 65000
- @rl2 New Year 2 // warranty | +30000
- @rl3 Projected // sample | +140000
- @rlt (total) Rollover // total | ((@rlt2 235000))
text @rlm Under $300,000 materiality on __@rlt3 Year 2 income__
--- @irc
# Lens 2: __@ti2 iron curtain__ (Year 2 balance sheet)
stack max=350000 Iron curtain: full cumulative error remaining at Dec 31
- @ic1 gray 65000 $65k ;; Factual
- @ic2 green 120000 $120k ;; Full warranty // ($90k + $30k)
- @ic3 gray 140000 $140k ;; Projected
- (mark) @icm 300000 $300,000 materiality
text @ict Total is __@ict2 $325,000__: __@ict3=yellow* OVER materiality__ on the balance sheet!
--- @dual
# The __@ti3 dual approach__: material either way = material
table Method | Focuses on | Total | Material?
- @d1 __@d1b* Rollover__ | Year 2 income statement | $235,000 | No
- @d2 __@d2b* Iron curtain__ | Year 2 balance sheet | $325,000 | __@d2c=yellow* Yes__
text @sec SEC staff requires the __@sec2* dual approach__ for issuers; // firms apply it to private audits too
--- @why
# Why one lens alone __@ti4=yellow misses creeping errors__
columns h=370 $
- @c1 Year 1 | 90000
- @c2 Year 2 | 180000
- @c3 Year 3 | 270000
- @c4 green Year 4 | ((@c4b 360000))
text @cr Each year adds __@cr2 $90,000__ to income, yet the balance sheet grows __@cr3=yellow* $360,000 wrong__
small Cumulative understated warranty on the balance sheet; materiality = $300,000
--- @rev
# And why __@ti6 iron curtain alone__ is not enough
[left 38]
image ledger 4:3 w=460
[right]
big When a prior error reverses in Year 2
list plain
- @rv1 Suppose Year 1 left a __@rv1b $340,000__ // unfixed error that reverses in Year 2
- @rv2 Year 2 ending balance sheet is __@rv2b clean__ // (iron curtain sees $0!)
- @rv3 Yet Year 2 income is __@rv3b=yellow* $340,000 wrong__ // (only __@rv3c* rollover__ catches it!)
```

Step three: bring last year onto the schedule. [py0] Panda Retail's CFO notes the warranty was [ti1] already understated in Year 1: [y1] [y1b] $90,000 carried over from last year, [y2] and only [y2b] $30,000 is new in Year 2. [cfo] Why count last year's carryover against [cfo2] Year 2 income? [rol] That's Lens 1: [ti5] rollover, the income statement view. [rl1] Start with the factual repair bill, [rl2] add only the new Year 2 warranty error, [rl3] and add the projected sample. [rlt] Rollover totals [rlt2] $235,000, [rlm] under materiality on [rlt3] Year 2 income. [irc] Now look at Lens 2: [ti2] iron curtain, the balance sheet view. [ic1] Start with the repair bill, [ic2] include the full $120,000 cumulative warranty gap, [ic3] and add the projected sample. [ict] Iron curtain hits [ict2] $325,000, [icm] [ict3] over materiality on the ending balance sheet. [dual] Under [ti3] the dual approach, material under either lens means material: [d1] [d1b] rollover says no, [d2] [d2b] iron curtain says [d2c] yes. [sec] The SEC staff requires the [sec2] dual approach for issuers, and firms use it on private audits too. [why] Why test both? [ti4] Watch a creeping error: [c1] $90,000 in Year 1, [c2] $180,000 in Year 2, [c3] $270,000 in Year 3, [c4] and [c4b] $360,000 in Year 4. [cr] Rollover sees only [cr2] one small slice each year and misses a balance sheet [cr3] well past materiality. [rev] At the same time, [ti6] iron curtain alone misses reversals: [rv1] if a [rv1b] $340,000 Year 1 error reverses in Year 2, [rv2] the ending balance sheet looks [rv2b] clean, [rv3] while Year 2 income is [rv3b] badly misstated, caught only by [rv3c] rollover.

## Classification errors: large yet harmless (class1)

```screen
strip 4
strip done 3 @cl0 Iron curtain hits $325k
# Wrong line, __@ti1 same bottom line__
[left 38]
image moved-accounts 4:3 w=460
[right]
big Classification misstatements
list plain
- @a1 Moves an amount between __@a1b two lines__
- @a2 Does __@a2b* NOT change__ net income // (keep off the income total)
- @a3 Judged by __@a3b* qualitative factors__: // covenants, subtotals, key ratios
--- @big
# Error A: __@ti2 $420,000 over materiality__, yet immaterial
table Panda Retail Inc. current liabilities | Reported | Corrected
- @t1 Accounts payable | $4,800,000 | $4,380,000
- @t2 Accrued wages | $3,200,000 | $3,620,000
- (total) @t3 Total current liabilities | ((@t3b $8,000,000)) | ((@t3c $8,000,000))
--- @whyA
# Why $420,000 can still be __@ti3 immaterial__
[left 38]
image audit 1:1 w=440
[right]
big Qualitative checklist on Error A
list ticks
- @w1 Total current liabilities __@w1b unchanged__
- @w2 Net income and subtotals __@w2b unchanged__
- @w3 Modest next to multi-million lines; // __@w3b* no covenant or ratio__ affected
text @im Auditor can conclude Error A is __@im2* immaterial__
```

Step four: classification misstatements. [cl0] Now suppose Panda Retail fixes its warranty and receivables, leaving two items on the wrong line with the [ti1] same bottom line. [a1] A classification error shifts dollars between [a1b] two accounts. [a2] Because it does [a2b] not change net income, keep it off the income total. [a3] Judge it with [a3b] qualitative factors instead: covenants, subtotals, and key ratios. [big] Look at Error A: [ti2] $420,000, well above materiality, yet still immaterial. [t1] Panda Retail buried that amount of accrued wages inside accounts payable. [t2] Moving it shifts payables to $4.38 million and accrued wages to $3.62 million, [t3] while total current liabilities stay [t3b] [t3c] $8,000,000. [whyA] Check why such a large shift can be [ti3] immaterial: [w1] total current liabilities are [w1b] unchanged, [w2] subtotals and income are [w2b] unchanged, [w3] and both lines are huge with [w3b] no covenant or ratio moved. [im] Because no user decision changes, the auditor can conclude Error A is [im2] immaterial.

## Classification errors: small yet material (class2)

```screen
# Error B: __@ti1=yellow $200,000 under materiality__, yet material!
big Debt due in 6 months __@b0 placed in long-term debt__
table | Reported | Corrected
- @c1 Current assets | $3,600,000 | $3,600,000
- @c2 Current liabilities | $2,350,000 | ((@c2b $2,550,000))
- @c3 Current ratio (covenant: 1.50) | ((@c3a=black 1.53)) | ((@c3b 1.41))
--- @rat
# One wrong line __@ti2=yellow hides a covenant breach__
svg h=280
<path d="M0 165H1480" fill="none" stroke="var(--text)" stroke-width="3" />
<g data-at="cov"><path d="M1080 65V195" fill="none" stroke="var(--text)" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round" /><text x="1080" y="42" text-anchor="middle" hl="covb">Covenant: 1.50</text></g>
<g data-at="rep"><circle cx="1290" cy="165" r="15" fill="var(--quiet)" /><text x="1290" y="114" text-anchor="middle">Reported</text><text x="1290" y="242" text-anchor="middle" ring="r153=black">1.53</text></g>
<g data-at="cor"><circle cx="320" cy="165" r="15" fill="var(--green)" /><text x="320" y="114" text-anchor="middle">Corrected</text><text x="320" y="242" text-anchor="middle" ring="r141">1.41</text></g>
text @mat Below $300,000, yet hides a __@mat2=yellow* broken loan covenant__: __@mat3=yellow* material!__
--- @flip
# Size alone __@ti5 never decides__ materiality
table Error | Amount | Impact on users | Verdict
- @fl1 Wages in payables | $420,000 | No subtotal or ratio moves | __@fl1b* Immaterial__
- @fl2 Current debt | $200,000 | Hides a covenant breach | __@fl2b=yellow* Material__
text @fl3 Always weigh __@fl3b* qualitative factors__ beside the dollar amount
--- @sub
# Same rule on __@ti3 the income statement__
table Misclassification of $180,000 | Net income | Gross profit
- @s1 Selling expense put in // administrative expense | No change | No change
- @s2 Cost of sales put in // selling expense | No change | __@s2b=yellow* Overstated $180,000__
text @s3 Watch __@s3b* gross profit, operating income__, // __@s3c covenants, and bonuses__
--- @qual
# Other small errors that are __@ti4 still material__
cards h=180
- @q1 ![loan] __@q1b* Debt covenant__ ;; Keeps borrower // in compliance
- @q2 ![tilted-scale] __@q2b* Trend flip__ ;; Turns a loss // into a profit
- @q3 ![report] __@q3b* Bonus or fraud__ ;; Hits pay target // or intentional
```

Now flip it for Error B: [ti1] $200,000, under materiality, yet material! Panda Retail took debt due in six months and [b0] placed it in long-term debt. [c1] Current assets are $3,600,000. [c2] Moving that debt lifts current liabilities to [c2b] $2,550,000, [c3] cutting the current ratio from [c3a] 1.53 to [c3b] 1.41. [rat] One wrong line [ti2] hides a covenant breach: [cov] the loan needs [covb] 1.50; [rep] reported [r153] 1.53 passes; [cor] corrected [r141] 1.41 fails. [mat] Hiding a [mat2] broken covenant makes that smaller error [mat3] material. [flip] Side by side, [ti5] size alone never decides materiality. [fl1] The bigger wages error moves no ratio and stays [fl1b] immaterial; [fl2] the smaller debt error hides a breach and turns [fl2b] material. [fl3] Always weigh [fl3b] qualitative factors beside dollar size. [sub] Same on [ti3] the income statement. [s1] Selling into administrative moves no subtotal, [s2] yet moving $180,000 out of cost of sales [s2b] lifts gross profit by that sum. [s3] Watch [s3b] gross profit, operating income, [s3c] covenants, and bonuses. [qual] Check [ti4] other qualitative triggers too: [q1] a [q1b] loan covenant, [q2] turning a loss into a profit or [q2b] flipping a trend, [q3] hitting a [q3b] bonus target, or any fraud.

## Ask why, tell the board, and report (report)

```screen
strip off
# When management declines, __@ti1 ask why__
[left 38]
image tilted-scale 1:1 w=440
[right]
big Understand management's reasons
list plain
- @a1 Ask Panda Retail Inc. to fix // __@a1b* every accumulated error__
- @a2 If it declines, understand // __@a2b* management's reasons__
- @a3 Fixes only income-raising errors? // Sign of __@a3b=yellow* management bias__
--- @gov
# Communicate to __@ti2 those charged with governance__
[left 38]
image board 5:4 w=460
[right]
list numbers
- @g1 __@g1b* Material items__: identify // each one __@g1c* individually__
- @g2 __@g2b* Many small items__: summarize // by __@g2c* count and total__
- @g3 Cover __@g3b* prior-period effects__ // and opinion impact
- @g4 __@g4b* Request correction__ again
--- @cor2
# What about __@ti5 corrected misstatements__?
table Standard | Tell those charged with governance
- @k1 __@k1b* AICPA GAAS__ // (nonissuers) | __@k1c* Material__ corrected errors // found by our audit
- @k2 __@k2b* PCAOB standards__ // (issuers) | __@k2c* Every__ corrected error above trivial // audit helped detect
small PCAOB = Public Company Accounting Oversight Board
--- @opn
# How the summary shapes __@ti3 the audit report__
fork
- @q1 Any material error left unfixed? ;; Check size AND qualitative impact | @q1n No > __@q1nb* Unmodified opinion__
- @q2 (no) Are unfixed errors __@per* pervasive__? ;; One area or across statements? | @q2n No > __@q2nb* Qualified opinion__
- (end) Adverse opinion
--- @rep
# If immaterial errors remain, __@ti4 attach the summary__
[left 38]
image signing 1:1 w=440
[right]
big Management representation letter
list plain
- @s1 Attach the __@s1b* summary of // uncorrected misstatements__
- @s2 Management confirms remaining items are // __@s2b* immaterial, individually and in aggregate__
- @s3 Auditor expresses an __@s3b* unmodified opinion__
```

Finish the path from management to the audit report. [a1] First, ask management to fix [a1b] every accumulated error on our log, not just the material ones. [a2] If it declines, we must [ti1] understand [a2b] management's reasons. [a3] Fixing only income-raising errors flags [a3b] management bias. [gov] Next, tell [ti2] those charged with governance. [g1] Name each [g1b] material item [g1c] individually. [g2] Summarize [g2b] many small errors by [g2c] count and total effect. [g3] Cover [g3b] prior-period effects and opinion impact, [g4] and [g4b] request correction again. [cor2] Include [ti5] corrected misstatements too: [k1] under [k1b] AICPA GAAS, report [k1c] material corrected errors we found; [k2] under [k2b] Public Company Accounting Oversight Board, or PCAOB, standards for issuers, report [k2c] every corrected error above trivial the audit helped catch. [opn] Then let what stays unfixed set [ti3] the audit report: [q1] nothing material left, [q1n] issue [q1nb] unmodified; [q2] a material error stays, like that debt error, [q2n] issue [q2nb] qualified if confined, or adverse if [per] pervasive. [rep] When only immaterial errors remain unfixed, [ti4] [s1] attach the [s1b] summary of uncorrected misstatements to the management representation letter, [s2] where management confirms they are [s2b] immaterial alone and together, [s3] supporting an [s3b] unmodified opinion.

## The whole thing on one screen (recap)

```screen
# Known, judged, projected, and misclassified
recap
- @r1 :filter: Accumulate | Keep every error above __@z1* clearly trivial__
- @r2 :layers: Three buckets | __@z2* Factual__, __@z2b* judgmental__ (nearest end), __@z2c* projected__
- @r3 :history: Prior year | Test __@z3* rollover__ and __@z3b* iron curtain__ (either = material)
- @r4 :arrow-left-right: Wrong line | Off income total; check __@z4* covenants and ratios__
- @r5 :scale: Ask why | Selective fixes signal __@z5* management bias__
- @r6 :users: Governance | Name __@z6* material items__; sum small ones by count
```

Put the whole misstatement playbook on one screen. [r1] Accumulate every error above [z1] clearly trivial, logging corrected ones for control checks. [r2] Measure all three buckets: [z2] factual invoices, [z2b] judgmental estimates to the nearest range end, and [z2c] projected sample totals without double-counting. [r3] Evaluate prior-year carryovers with both [z3] rollover and [z3b] iron curtain: material either way means material. [r4] Keep classification errors off the income total and test [z4] covenants, subtotals, and key ratios. [r5] Ask why management declines fixes, watching for [z5] bias. [r6] And tell governance, naming [z6] material items individually while summarizing small ones by count and total.

## Where to go next (outro)

Knowing which bucket an error fits into, and whether it moves a key ratio or carries over from last year, turns a messy list of adjustments into a clear audit opinion. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we turn to internal controls and test whether a compensating control can really make up for a broken one. [date] See you there.
