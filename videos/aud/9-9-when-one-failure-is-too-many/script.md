---
number: 9.9
title: When one failure // is too many
subtitle: Discovery sampling, and what to do when a control does not pass
bear: pie
voice: Rob
spoken: shine
links: Sampling for Tests of Controls: the chapter, practice questions, and a simulation
---

## When one failure changes everything (hook)

```screen
# When __@ti1 one failure__ is too many
[left 38]
image audit 1:1 w=480
[right]
big Two control-testing problems
list numbers
- @p1 __@p1b* Discovery sampling__: even one failure // stops the test
- @p2 __@p2b* Failed controls__: the upper rate // __@p2c beats your limit__
--- @co
# Grizzly Electronics Inc. sends __@ti2 9,000 wires__
[left 38]
image moves-cash 1:1 w=480
[right]
big @co Grizzly Electronics Inc. ;; Year 1 audit by Bear Partners LLP
list plain
- @c1 Every wire transfer needs __@c1b CFO approval__
- @c2 Every vendor bill needs __@c2b a manager's review__
- @c3 Both leave __@c3b documentary evidence__
--- @cmp
# Two controls, __@ti3 two different questions__
buckets h=200
- @b1 ![checklist] Regular attribute sample
  - @b1a Estimates __@b1b how often__ a control fails
  - @b1c Allows a __@b1d small rate__ of errors
- @b2 ![lottery-balls] Discovery sample
  - @b2a Looks for __@b2b* at least one__ failure
  - @b2c Expects __@b2d=yellow* zero__ errors
```

Most tests of controls allow a few mistakes. Sometimes, [ti1] one failure is too many. This lesson solves two exam problems. [p1] First, [p1b] discovery sampling, where even one failure stops the test. [p2] Second, [p2b] failed controls, where the upper rate [p2c] beats your limit and reshapes the audit. [co] We'll follow Grizzly Electronics Inc. in its Year 1 audit by Bear Partners. [c1] Grizzly sends [ti2] 9,000 wire transfers a year, and each one needs [c1b] CFO approval. [c2] Every vendor bill also needs [c2b] a manager's review. [c3] Both leave [c3b] documentary evidence we can sample. [cmp] Yet they ask [ti3] two different questions. [b1] A regular attribute sample [b1a] estimates [b1b] how often a control fails, [b1c] allowing a [b1d] small rate of errors. [b2] A discovery sample [b2a] hunts for [b2b] at least one failure, [b2c] when you expect [b2d] zero. [title] In this video, we'll see [fit] when discovery sampling fits, [size] how to size it, and [found] what happens if one fails. Then we'll walk through [fail] a control that fails, [risk] how it expands your substantive work, [more] reporting and extra items, [nature] and why even a passing rate can fail.

## When discovery sampling fits (fit)

```screen
# Discovery sampling hunts for __@ti1 at least one__
[left 38]
image lottery-balls 1:1 w=480
[right]
big @ds A special form of __@dsb* attribute sampling__
list ticks
- (v@d1) @d1 Expected rate is __@d1b* near zero__
- (v@d2) @d2 Even __@d2b* one failure__ is critical
text @d3 Used for __@d3b unauthorized wires__, // __@d3c unapproved vendors__, or suspected fraud
--- @pick
# Match __@ti2 the right method__ to the job
table Audit task | Best method
- @m1 Find any __@m1b unauthorized wire transfers__ | __@m1c* Discovery sampling__
- @m2 Estimate __@m2b missing order approvals__ | @m2c Regular attribute sampling
- @m3 Estimate __@m3b dollar errors__ in inventory | @m3c Variables sampling
- @m4 Test a control expected to __@m4b=yellow fail 4%__ | @m4c __@m4d=yellow Not discovery sampling__
--- @why4
# Why __@ti3=yellow 4% expected__ rules it out
columns h=320
- @w1 gray 50 items tested | ((@w1b=black 2))
- @w2 gray 100 items tested | ((@w2b=black 4))
- @w3 green 150 items tested | ((@w3b 6))
text @w4 Expected failures at 4%: discovery sampling adds __@w4b=yellow nothing__ when errors are routine
```

[ds] Discovery sampling is a special form of [dsb] attribute sampling built to catch [ti1] at least one failure at a very low rate. Two conditions apply. [d1] First, the expected deviation rate is [d1b] near zero. [d2] Second, even [d2b] one failure is critical. [d3] Use it for [d3b] unauthorized wires, [d3c] unapproved vendors, or suspected fraud. [pick] Match [ti2] the right method to the task. [m1] Checking for [m1b] unauthorized wire transfers calls for [m1c] discovery sampling. [m2] Estimating [m2b] missing purchase order approvals is [m2c] regular attribute sampling. [m3] Estimating [m3b] dollar misstatements in inventory requires [m3c] variables sampling. [m4] And testing a control expected to [m4b] fail 4% of the time is [m4c] [m4d] not discovery sampling. [why4] Why does [ti3] 4% expected rule it out? At 4%, you expect [w1] [w1b] 2 failures in 50 items, [w2] [w2b] 4 in 100, [w3] and [w3b] 6 in 150. [w4] Because almost every sample turns up failures, discovery sampling adds [w4b] nothing when errors are routine.

## Sizing a discovery sample (size)

```screen
# Two judgments set __@ti1 the sample size__
[left 38]
image sample-selection-jar 1:1 w=480
[right]
list numbers
- @j1 __@j1b* Confidence level__ ;; 100% minus risk of missing one
- @j2 __@j2b* Critical rate__ ;; Lowest rate you must catch
text @j3 Same math as attribute sampling // with __@j3b* zero expected deviations__
--- @tbl
# Published __@ti2 discovery sample sizes__
table Critical rate | 90% confidence | 95% confidence
- @t1 5% | 45 | 59
- @t2 3% | 76 | ((@t2b 99))
- @t3 2% | 114 | ((@t3b 149))
text @t4 Lower critical rate or higher confidence // means __@t4b* a larger sample__
small @t5 Large population size has little effect
--- @crv
# How the odds __@ti3 climb with sample size__
chart h=520 x=0..200 y=0..100:25 % left=130 xt="0 0, 50 50, 100 100, 150 150, 200 200"
- @c0 line green 0,0.0 10,18.3 20,33.2 30,45.5 40,55.4 50,63.6 60,70.2 75,78.0 90,83.8 100,86.7 114,90.0 130,92.8 149,95.1 175,97.1 200,98.2 dur=2.2
- @c1! (ring@c1+0.3) dot dark 114,90.0 at=72,72 ;; 114 for 90%
- @c2! (ring@c2+0.3) dot dark 149,95.1 at=140,78 ;; 149 for 95%
small @c0 Wire transfers tested, if 2% of all transfers are unauthorized
--- @trp
# Plan __@ti4 Grizzly Electronics Inc.'s sample__
[left 56]
doc Discovery plan ;; 9,000 wire transfers
- @g1 Management guess | __@g1b=yellow Under 2%__
- @g2 Critical rate | __@g2b* 3%__
- @g3 Risk of missing one | __@g3b* 5%__
- (total) @g4 Sample size | ((@g4b 99))
[right]
note @g5 95% confidence at 3% ;; Gives __@g5b* 99 transfers__
--- @trp2
# Three __@ti5=yellow table traps__ to avoid
table Wrong answer | Why it is wrong
- @x1 59 | Confuses __@x1b=yellow 5% risk__ with critical rate
- @x2 76 | Uses __@x2b=yellow 90% confidence__ instead of 95%
- @x3 149 | Uses __@x3b=yellow management's 2%__ guess
text @x4 The critical rate is always __@x4b* the auditor's judgment__
```

Two judgments set [ti1] the sample size. [j1] First, your [j1b] confidence level, which is 100% minus the risk of missing a deviation. [j2] Second, the [j2b] critical rate, the lowest rate you must catch. [j3] Because no deviations are expected, it uses the attribute sample size for [j3b] zero expected deviations. [tbl] Published tables give [ti2] these sizes. [t1] At a 5% critical rate, it's 45 items at 90% confidence, or 59 at 95%. [t2] At 3%, it's 76, or [t2b] 99. [t3] At 2%, it's 114, or [t3b] 149. [t4] Lowering the critical rate or raising confidence means [t4b] a larger sample, [t5] while a large population's size barely matters. [crv] See how the odds [ti3] climb if 2% of wires are unauthorized. [c0] Each transfer tested raises the chance of catching at least one, [c1] hitting 90% at 114 [c2] and 95% at 149. [trp] Now plan [ti4] Grizzly's sample of 9,000 wires. [g1] Management guesses bad wires are [g1b] under 2%. [g2] Bear Partners sets a [g2b] 3% critical rate [g3] and a [g3b] 5% risk of missing one. [g4] [g5] That's 95% confidence at 3%, calling for [g4b] [g5b] 99 transfers. [trp2] Avoid [ti5] three table traps. [x1] 59 confuses [x1b] 5% risk with the critical rate. [x2] 76 uses [x2b] 90% confidence. [x3] And 149 follows [x3b] management's 2% guess, [x4] when the critical rate is always [x4b] the auditor's judgment.

## Zero found, or one found? (found)

```screen
# Two ways __@ti1 the sample can end__
fork
- @f1 Did all 99 transfers pass? ;; Zero unauthorized wires | @f2 No > __@f2b=yellow* Stop sampling__ // and investigate
- @f3 (end) 95% confident the true rate // is __@f3b* below 3%__
--- @w40
# Transfer 40 has __@ti2=yellow no CFO approval__
[left 54]
doc Wire Transfer #40 ;; Grizzly Electronics Inc.
- @w1 Amount | __@w1b $85,000__
- @w2 CFO approval | __@w2b=yellow Blank__
- @w3 Recipient | __@w3b=yellow Treasurer's relative__
[right]
image moves-cash 1:1 w=420
--- @act
# What you __@ti3 do next__
[left 38]
image magnifier 1:1 w=440
[right]
big @a0 Treat it as __@a0b=yellow possible fraud__
list
- (v@a1) @a1 __@a1b* Stop sampling__ and investigate directly
- (v@a2) @a2 Reassess __@a2b* fraud risk__ and drop reliance
--- @act2
# What you __@ti4=yellow never do__
list
- (x@a3) @a3 Finish 99 and claim __@a3b=yellow 1% is under 3%__
- (x@a4) @a4 __@a4b=yellow Replace Transfer 40__ with another wire
text @a5 Replacement is strictly for __@a5b* voided items__
```

There are two ways [ti1] the sample can end. [f1] If all 99 transfers pass, [f3] you conclude at 95% confidence that the true rate is [f3b] below 3%. [f2] If even one fails, that conclusion disappears, so you [f2b] stop sampling and investigate directly. [w40] At Grizzly, Transfer 40 has [ti2] no CFO approval. [w1] It's for [w1b] $85,000, [w2] the approval line is [w2b] blank, [w3] and it went to an account tied to the [w3b] assistant treasurer's relative. [act] Here is what you [ti3] do next. [a0] Treat Transfer 40 as [a0b] possible fraud. [a1] You [a1b] stop sampling and investigate it directly. [a2] You reassess [a2b] fraud risk across the audit and do not rely on the control. [act2] And here is what you [ti4] never do. [a3] Never finish all 99 and claim [a3b] 1% is under 3%: discovery sampling supports that limit only with zero failures. [a4] And never [a4b] replace Transfer 40. [a5] Replacement is strictly for [a5b] properly voided items.

## When a control does not pass (fail)

```screen
# Now test __@ti1 vendor invoice approvals__
[left 38]
image checklist 1:1 w=480
[right]
big @vc Grizzly Electronics Inc.
table tight Attribute sample | Value
- @v1 Invoices tested | 80
- @v2 Tolerable rate | ((@v2b=black 5%))
- @v3 Confidence level | 95%
- @v4 Approvals missing | ((@v4b 2))
--- @udr
# Compare __@ti2 the upper rate__, not 2.5%
stack max=9 80 invoices tested
- @u1 green 2.5 __@u1b 2.5%__ ;; Sample rate: 2 ÷ 80
- @u2 gray 5.2 __@u2b 5.2%__ ;; Allowance
- (mark) @u3 5 5% tolerable
text @u4 Upper deviation rate: __@u4b=yellow* 7.7%__ // exceeds 5%, so __@u4c=yellow* do not rely__
--- @exp
# What if you __@ti3=yellow already expect failure__?
timeline 0..10 pad=40
- @e0 0 0%
- @e1 5 ^ __@e1b 5%__ ;; Tolerable rate
- @e2 6 __@e2b=yellow* 6%__ ;; Expected rate
list plain
- @e3 Expected rate is __@e3b=yellow at or above__ tolerable rate
- @e4 __@e4b* Skip the test__: set control risk at maximum
--- @four
# __@ti4 Four required steps__ when a control fails
[left 36]
image clear 1:1 w=440
[right]
list numbers
- @s1 __@s1b* Raise control risk__ for the related assertions
- @s2 __@s2b* Expand substantive work__ to cover the risk
- @s3 Look for __@s3b* another control__ over the same risk
- @s4 Evaluate as a __@s4b* control deficiency__
```

Now test Grizzly's second control: [ti1] vendor invoice approvals before payment. [vc] We draw a regular attribute sample of [v1] 80 invoices, [v2] with a [v2b] 5% tolerable rate [v3] at 95% confidence. [v4] We find [v4b] 2 invoices missing approval. [udr] Always compare [ti2] the upper rate, not the sample rate. [u1] Two divided by 80 is [u1b] 2.5%, which looks fine. [u2] Add the [u2b] 5.2% allowance for sampling risk, [u4] and the upper deviation rate hits [u4b] 7.7%. [u3] That beats our 5% tolerable limit, so we [u4c] cannot rely on this control. [exp] What if you [ti3] already expect failure before starting? Say last year's unchanged control failed 6% of the time, [e0] [e1] while you tolerate [e1b] 5%. [e2] Because [e2b] 6% [e3] is [e3b] at or above your limit, no sample can support reliance. [e4] You [e4b] skip the test, set control risk at the maximum, and rely on substantive tests. [four] When a tested control fails, take [ti4] four required steps. [s1] First, [s1b] raise control risk. [s2] Second, [s2b] expand substantive work. [s3] Third, look for [s3b] another control over the same risk. [s4] Fourth, evaluate the failures as a [s4b] control deficiency.

## How failure hits your other work (risk)

```screen
# One failure moves __@ti1 the whole risk chain__
[left 38]
image dominoes 1:1 w=480
[right]
list numbers
- @k1 Control fails: __@k1b control risk rises__
- @k2 Risk of material misstatement __@k2b rises__
- @k3 Acceptable detection risk __@k3b* drops__
- @k4 Risk of incorrect acceptance __@k4b* drops__
--- @sub
# Watch __@ti2 the substantive sample__ triple
columns h=360
- @sb1 gray Control works // (factor 1.0) | ((@sb1b=black 20))
- @sb2 green Control fails // (factor 3.0) | ((@sb2b 60))
text @sb3 Grizzly Electronics Inc.: $2,000,000 payables // ÷ $100,000 tolerable misstatement = 20
--- @nte
# Change __@ti3 nature, timing, and extent__
cards h=190
- @nt1 :search: __@nt1b Nature__ ;; Cutoff bank statement // from the bank
- @nt2 :calendar-days: __@nt2b Timing__ ;; Shift testing from interim // to __@nt2c* year-end__
- @nt3 :layers: __@nt3b Extent__ ;; Test __@nt3c* 60 balances__ // instead of 20
--- @not
# A deviation is __@ti4=yellow not a dollar error__
table | Control deviation | Dollar misstatement
- @n1 What it shows | __@n1b Control was skipped__ | __@n1c Balance is wrong__
- @n2 Propose entry? | __@n2b=yellow* No__ | __@n2c* Yes, if material__
- @n3 Found by | Tests of controls | __@n3b Substantive tests__
--- @comp
# Look for __@ti5 a compensating control__
[left 38]
image compensating-control-bridge 1:1 w=480
[right]
big @cp Another control over __@cpb the same risk__
list plain
- @cp1 Independent __@cp1b three-way match__ // before check release
- @cp2 Must be __@cp2b* precise enough__ for the risk
- @cp3 You must __@cp3b* test it__ before relying
```

Look at how a failed control moves [ti1] the whole risk chain. [k1] When the control fails, [k1b] control risk rises. [k2] That pushes the risk of material misstatement [k2b] higher. [k3] So acceptable detection risk [k3b] drops, [k4] and your substantive tests allow a lower [k4b] risk of incorrect acceptance. [sub] Watch [ti2] the substantive sample triple at Grizzly Electronics. [sb3] Payables of $2,000,000 divided by $100,000 tolerable misstatement gives 20. [sb1] With low risk and an assurance factor of 1.0, you test [sb1b] 20 balances. [sb2] When the control fails and the factor hits 3.0, you test [sb2b] 60. [nte] You can adjust [ti3] nature, timing, and extent. [nt1] For [nt1b] nature, get outside evidence like a cutoff bank statement directly from the bank. [nt2] For [nt2b] timing, move tests to [nt2c] year-end. [nt3] For [nt3b] extent, test [nt3c] 60 balances instead of 20. [not] Watch this exam trap: a control deviation is [ti4] not a dollar error. [n1] It means [n1b] the control was skipped, not that [n1c] the balance is wrong. [n2] So you [n2b] do not propose an adjusting entry for each missing signature. [n3] [n2c] Actual dollar errors come from [n3b] substantive tests. [comp] Also look for [ti5] a compensating control: [cp] another control over [cpb] the same risk, [cp1] like an independent [cp1b] three-way match. [cp2] It must be [cp2b] precise enough to catch the misstatement, [cp3] and you must [cp3b] test it first.

## Deficiencies, reporting, and extra items (more)

```screen
# Judge __@ti1 how serious__ the failure is
stairs
- @st1 Could it miss a // material error? | @st1n No > __@st1b Control deficiency__
- @st2 Reasonable chance // it happens? | @st2n No > __@st2b* Significant deficiency__
- @st3 (end) __@st3b=yellow* Material weakness__
--- @who
# Who has to __@ti2 hear about it__?
[left 32]
image board 1:1 w=420
[right]
table tight Severity | Who hears
- @h1 Control deficiency | __@h1b Management__, if worth // their attention
- @h2 Significant deficiency // or material weakness | __@h2b* Governance and // management, in writing__
small @h3 Extra substantive work never erases a deficiency
--- @ext
# Can you __@ti3 test more items__?
[left 42]
table tight | Tested | Failed
- @x1 Initial | 60 | 3
- @x2 Added | 40 | 1
- (total) @x3 Together | 100 | ((@x3b 4))
[right]
list
- (v@ex1) @ex1 Judge __@ex1b* all 100 together__: // 8.9% upper rate fails
- (x@ex2) @ex2 Judge only __@ex2b=yellow 1 of 40__
- (x@ex3) @ex3 Keep testing __@ex3b=yellow* until it passes__
--- @mis
# Voided versus __@ti4=yellow missing documents__
[left 38]
image lost-records 1:1 w=480
[right]
list
- (v@ms1) @ms1 Properly __@ms1b* voided__ ;; Replace it: // the control never applied
- (x@ms2) @ms2 __@ms2b=yellow* Cannot be found__ ;; Count as // a deviation: no evidence
```

Next, judge [ti1] how serious the control deficiency is. [st1] Could it allow a material misstatement to go uncaught? [st1n] If not, it's a [st1b] control deficiency. [st2] If yes, is there a reasonable possibility it happens? [st2n] If less severe, yet important to oversight, it's a [st2b] significant deficiency. [st3] If a reasonable possibility exists, it's a [st3b] material weakness. [who] Severity decides [ti2] who hears about it. [h1] Lesser deficiencies go to [h1b] management when worth attention. [h2] Significant deficiencies and material weaknesses go to [h2b] management and those charged with governance, in writing. [h3] Extra substantive work never erases the deficiency. [ext] Can you [ti3] test more items when an initial sample fails? [x1] Say your first 60 bills had 3 failures, [x2] and 40 added bills had 1. [x3] Together, that's [x3b] 4 in 100. [ex1] You must evaluate [ex1b] all 100 together; here, an 8.9% upper rate still fails. [ex2] Never discard the first 60 to judge only [ex2b] 1 of 40, [ex3] and never keep testing [ex3b] until it passes. [mis] Last, handle [ti4] unusable items properly. [ms1] A properly [ms1b] voided bill is replaced because the control never applied. [ms2] A bill that [ms2b] cannot be found counts as a deviation.

## Even a passing rate can fail (nature)

```screen
# The rate passes, __@ti1=yellow and it still fails__
stack max=8 100 vendor payments
- @p1 green 1 1% ;; Found
- @p2 gray 3.7 3.7% ;; Allowance
- (mark) @p3 6 6% tolerable
big @p4 Upper deviation rate: __@p4b 4.7%__
text @p5 Below 6%, yet __@p5b=yellow* we cannot stop here__
--- @frg
# Look at __@ti2 that one failure__
[left 54]
doc Payment #742 ;; Grizzly Electronics Inc.
- @q1 Approval | __@q1b=yellow Forged by manager__
- @q2 Address | __@q2b=yellow Manager's own home__
[right]
image fake-receipt 1:1 w=440
--- @nat
# Always ask __@ti3 why it failed__
cards h=190
- @na1 :shield-alert: __@na1b* Fraud or override__ ;; Investigate at once, // whatever the rate
- @na2 :calendar-range: __@na2b* One period or person__ ;; Vacation gap, or // one untrained clerk
- @na3 :clipboard-check: __@na3b* Reassess the audit__ ;; Integrity and other // accounts at risk
```

Numbers are never the whole story. Look at a sample where [ti1] the rate passes, and it still fails. [p1] We test 100 payments and find 1 failure, or 1%. [p2] Adding the 3.7% allowance [p4] gives [p4b] 4.7%, [p3] safely under our 6% limit. [p5] Yet [p5b] we cannot stop here. [frg] Look at [ti2] that one failure, Payment 742. [q1] The purchasing manager [q1b] forged the approver's name [q2] on a payment mailed to the [q2b] manager's own home. [nat] Even with a passing rate, always ask [ti3] why every failure occurred. [na1] Any sign of [na1b] fraud or override demands direct investigation, whatever the rate says. [na2] Watch for failures clustered in [na2b] one period or with one person. [na3] And whenever fraud appears, [na3b] reassess management's integrity, your fraud risks, and the rest of the audit.

## Everything on one screen (recap)

```screen
# When one failure is __@ti1 too many__
recap
- @r1 :search: Discovery sampling | Expected rate __@r1b* near zero__; hunt for __@r1c* at least one__
- @r2 :calculator: Sample size | Driven by __@r2b* confidence__ and your __@r2c* critical rate__
- @r3 :octagon-x: One found | __@r3b=yellow* Stop sampling__ and investigate directly
- @r4 :trending-up: Control fails | Raise __@r4b* control risk__ and expand __@r4c* substantive work__
- @r5 :triangle-alert: Deficiency | Always __@r5b* evaluate severity__ and tell __@r5c* governance__ if serious
- @r6 :shield-alert: Nature matters | Fraud or override __@r6b=yellow* overrides a passing rate__
```

So remember when one failure is [ti1] too many. [r1] Use discovery sampling when the expected rate is [r1b] near zero and you want to catch [r1c] at least one failure. [r2] Size it from your [r2b] confidence level and your own [r2c] critical rate. [r3] If one turns up, [r3b] stop sampling and investigate. [r4] When any control fails, raise [r4b] control risk, expand [r4c] substantive work, and look for compensating controls. [r5] Always [r5b] evaluate severity and tell [r5c] governance in writing if serious. [r6] And check every failure's nature, because fraud [r6b] overrides even a passing rate.

## Where to go next (outro)

A passing sample rate can hide sampling risk, and even a passing upper rate can hide fraud, so always look behind the numbers. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we follow cash fraud schemes where money seems to be in two places at once, called lapping and kiting. [date] See you there.
