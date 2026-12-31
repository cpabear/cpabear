---
number: 8.14
title: An exception: // one mistake, or a pattern?
subtitle: Ask why it happened, and decide what else it touches
bear: checklist
voice: Rob
spoken: shine
strip: Classify | Project | Measure | Controls
links: Substantive Procedures: the chapter, practice questions, and a simulation
---

## Why every exception gets a second look (hook)

```screen
# An exception is __@ti1 a difference__, not a verdict yet
[left 38]
image magnifier 1:1 w=480
[right]
big Test of details exception
list plain
- @rec What the client's books // __@rec2 recorded__
- @evi What the audit evidence // __@evi2* actually supports__
- @gap Your work starts when // the two __@gap2=yellow do not match__
--- @ask
# One difference can mean __@ti2 three different things__
cards h=190
- @t1 ![calendar] __@t1b* Timing__ ;; Reverses cleanly // after year-end
- @t2 ![misstatement-three-buckets] __@t2b* Misstatement__ ;; One stray error, // or a pattern
- @t3 ![board] __@t3b=yellow* Fraud__ ;; Override or // fake entries
--- @rules
# Both U.S. rulebooks ask __@ti3 the same question__
[left 38]
image workpaper-review-notes 1:1 w=480
[right]
list
- (v@ai) @ai __@ai2* AICPA GAAS__ (nonissuers): // investigate nature and cause
- (v@pc) @pc __@pc2* PCAOB__ (issuers): // project and weigh control impact
- (x@ign) @ign Never set an exception aside // just because it __@ign2=yellow* looks small__
small @ai AICPA GAAS: American Institute of CPAs // Generally Accepted Auditing Standards. // PCAOB: Public Company Accounting Oversight Board
```

When a test of details turns up a difference between [rec] what the client [rec2] recorded and [evi] what your audit evidence [evi2] actually supports, you have found an exception. That difference is [ti1] not a final verdict yet. [gap] Your real audit work starts when the two numbers [gap2] do not match. [ask] One difference can mean [ti2] three very different things. [t1] It could be pure [t1b] timing, like cash in transit clearing cleanly in January. [t2] It could be a true [t2b] misstatement, either one stray error or a wider pattern. [t3] Or it could be an early warning sign of [t3b] fraud. [rules] Both U.S. rulebooks ask [ti3] the same core question: why did it happen, and what else does it touch? [ai] Under [ai2] AICPA Generally Accepted Auditing Standards, or GAAS, for private nonissuers, [pc] and [pc2] Public Company Accounting Oversight Board, or PCAOB, standards for public issuers, [ign] you never brush an exception aside just because the dollar amount [ign2] looks small. [title] In this video, we will [meet] meet one client's receivables sample, [classify] separate timing from true misstatements, [project] project every error including an isolated-looking duplicate, [measure] track down a systematic pricing flaw, [controls] read what findings say about internal control, and [interim] respond to an interim surprise.

## Meet Kodiak Distribution Inc. (meet)

```screen
# One Year 2 audit at __@ti1 Kodiak Distribution Inc.__
[left 38]
image warehouse 1:1 w=480
[right]
big Kodiak Distribution Inc.
list plain
- @biz Wholesale distributor of // __@biz2 camping equipment__
- @non Private nonissuer audited under // __@gaas* AICPA GAAS__ by __@firm Bear Partners LLP__
- @pop December 31, Year 2 receivables: // __@pop2 $4,000,000__
--- @samp
# Our sample covers __@ti2 $400,000__ of receivables
stack max=4000000 Kodiak Distribution Inc. receivables
- @uns gray 3600000 $3,600,000 ;; Remaining population
- @tes green 400000 __@tes2 $400,000__ ;; Nonstatistical sample (10%)
--- @mat
# Two thresholds set __@ti3 before testing begins__
table Planning threshold | Amount
- @pm Performance materiality | ((@pm2=black $180,000))
- @tm Tolerable misstatement for receivables | ((@tm2 $120,000))
text @tm3 We compare projected receivables error // against __@tm4* tolerable misstatement__
--- @exc
# Three replies come back __@ti4=yellow with differences__
[left 38]
image invoice 1:1 w=460
[right]
table tight Sample item | Difference
- @e1 Payment mailed // December 30, Year 2 | __@e1b $6,000__
- @e2 Two invoices billed // above contract price | __@e2b $3,000__
- @e3 One duplicate invoice // from July 18, Year 2 | __@e3b $5,000__
```

Let's follow one audit from start to finish. [ti1] Kodiak Distribution Inc. is [biz] a wholesale distributor of [biz2] camping equipment. [non] It is a private nonissuer, so our firm, [firm] Bear Partners, audits it under [gaas] AICPA GAAS. [pop] On December 31, Year 2, recorded receivables total [pop2] $4,000,000. [samp] To test existence and accuracy, we confirm a nonstatistical sample of [ti2] [tes] [tes2] $400,000, which is 10% of the account, leaving [uns] $3,600,000 untested. [mat] Two key limits were set [ti3] before testing began. [pm] Overall performance materiality is [pm2] $180,000, [tm] and tolerable misstatement for receivables is [tm2] $120,000. [tm3] When results return, we compare our receivables projection against [tm4] tolerable misstatement. [exc] Most confirmation replies agree cleanly with the books, [ti4] but three items come back with differences. [e1] One customer reports mailing a [e1b] $6,000 check on December 30, Year 2. [e2] Two invoices were billed above the signed contract price by [e2b] $3,000. [e3] And one [e3b] $5,000 invoice was billed twice on July 18, Year 2.

## Step 1: sort timing from misstatement (classify)

```screen
strip 1
# First, check if the books are __@ti1 actually wrong__
[left 52]
doc Customer reply ;; December 31, Year 2
- @c1 Balance per Kodiak Distribution Inc. | $26,000
- @c2 Check mailed December 30, Year 2 | 6,000
- @c3 Balance per customer | ((@c3b $20,000))
[right]
big Why the two numbers differ
text @dif Customer subtracted cash // __@dif2 when it mailed the check__
--- @dep
strip 1
# Trace the check into __@ti2 January Year 3 cash__
[left 38]
image check 1:1 w=460
[right]
list
- (v@j3) @j3 Check arrived and posted // __@j3b January 3, Year 3__
- (v@ok) @ok Cash was __@ok2 in transit__ // on December 31, Year 2
- (x@no) @no __@no2* Not a misstatement__: // exclude from projection
--- @sort
strip 1
# Only __@ti3 $8,000__ enters the misstatement total
table tight Sample exception | Amount | Misstatement?
- @s1 Check in transit | $6,000 | __@s1b $0__ (timing)
- @s2 Pricing overcharges | 3,000 | __@s2b $3,000__
- @s3 July 18 duplicate | 5,000 | __@s3b $5,000__
- (total) @tot Sample misstatements | | ((@tot2 $8,000))
```

Step one is to classify every exception before touching a calculator. Ask whether the client's books are [ti1] actually wrong. [c1] For the first reply, Kodiak recorded $26,000. [c2] The customer mailed a $6,000 check on December 30, Year 2, [c3] and says it owes [c3b] $20,000. [dif] Why do the two numbers differ? Because the customer reduced its payable [dif2] the day it mailed the check. [dep] We verify that by tracing the payment into [ti2] January Year 3 cash receipts. [j3] The bank deposit confirms the check arrived and posted on [j3b] January 3, Year 3. [ok] Because cash was still [ok2] in transit at December 31, Kodiak's year-end receivable was completely right. [no] That makes it a timing difference, [no2] not a misstatement, so we exclude it. [sort] Now tally the sample. [s1] The check in transit adds [s1b] zero. [s2] The pricing overcharges add [s2b] $3,000. [s3] The July 18 duplicate adds [s3b] $5,000. [tot] Together, [ti3] [tot2] $8,000 enters our projection.

## Step 2: project every sample misstatement (project)

```screen
strip 2
# Compute the __@ti1 projected misstatement__
eq @r1 $8,000 ÷ $400,000 | @r2 __@r2b = 2%__
eq @p1 2% × $4,000,000 | @p2 = ((@p2b $80,000))
text @sc Each dollar in our sample stands for // __@sc2 ten dollars__ in the population
--- @dbl
strip 2
# Watch out for the __@ti2=yellow double-count trap__
columns h=280 $ lines=1
- @co1 green Correct projection | ((@co1b 80,000))
- @co2 gray Wrong: adds sample twice | ((@co2b=black 88,000))
text @inc The $80,000 projection __@inc2* already includes__ the $8,000 found: // adding $8,000 again counts it __@trap2=yellow* twice__
--- @iso
strip 2
# What if the $5,000 duplicate __@ti3=yellow looks isolated__?
[left 38]
image shrug 1:1 w=480
[right]
big July 18 power failure
list plain
- @pwr Outage stopped a billing batch // and a clerk __@pwr2 restarted it__
- @chk We check __@chk2 every July 18 bill__: // zero other duplicates
- @tmp Management asks us to // __@tmp2=yellow drop the $5,000__ from projection
--- @us
strip 2
# Under U.S. standards, __@ti4* the duplicate stays in__
stack max=80000 Projected misstatement under U.S. rules: $80,000
- @sp1 gray 30000 __@sp1b $30,000__ ;; From $3,000 pricing errors
- @sp2 green 50000 __@sp2b $50,000__ ;; From $5,000 duplicate
stack max=80000 Excluding duplicate from projection: __@noa=yellow* not allowed__
- @sp3 gray 30000 $30,000 ;; Pricing only
- @sp4 (hatch) 5000 __@sp4b=yellow $5,000__ ;; Actual only
--- @diff
strip 2
# U.S. standards versus __@ti5 international standards__
table tight Rulebook | Isolated-looking misstatement
- @d1 __@d1b* AICPA GAAS__ (nonissuers) | __@d1c* Project it__ with all others: $80,000
- @d2 __@d2b* PCAOB__ (issuers) | __@d2c* Project it__ with all others: $80,000
- @d3 International standards | Rare proven __@d3c=yellow anomaly__ // excluded from projection: $35,000
--- @rep
strip 2
# A written promise __@ti6=yellow cannot override the rule__
[left 38]
image letter 1:1 w=460
[right]
list
- (x@re1) @re1 Management letter calling it // a one-time event: __@re1b=yellow no exception__
- (v@re2) @re2 U.S. standard setters removed // the carve-out so it __@re2b* cannot be misused__
```

Step two is projection. [r1] Using the ratio approach, divide $8,000 of sample misstatements by the $400,000 sampled, [r2] giving a [r2b] 2% error rate. [p1] Apply 2% to all $4,000,000 of receivables, [p2] and the [ti1] projected misstatement is [p2b] $80,000. [sc] Because our sample covers 10%, each sample dollar represents [sc2] ten dollars in the population. [dbl] Watch out for [ti2] the double-count trap on the CPA exam. [co1] The right answer is [co1b] $80,000, [co2] not [co2b] $88,000. [inc] That $80,000 [inc2] already includes the $8,000 found in your sample; adding $8,000 on top counts it [trap2] twice. [iso] Now comes the exam's favorite twist. What if the $5,000 duplicate [ti3] looks isolated? [pwr] Suppose a brief power outage stopped the July 18 billing run, and a clerk [pwr2] restarted it. [chk] We inspect [chk2] every July 18 bill and find zero other duplicates. [tmp] Management asks us to [tmp2] leave the $5,000 out of our projection. [us] Under U.S. standards, [ti4] the duplicate stays in. [sp1] Pricing errors project to [sp1b] $30,000, [sp2] and the duplicate projects to [sp2b] $50,000, totaling $80,000. Projecting [sp3] only pricing and adding [sp4] [sp4b] $5,000 at actual gives $35,000, which [noa] U.S. rules forbid. [diff] Compare U.S. rules with [ti5] international standards. [d1] Both [d1b] AICPA GAAS [d1c] and [d2] [d2b] PCAOB standards [d2c] require projecting every misstatement in the sample. [d3] Only international auditing standards allow leaving a proven [d3c] anomaly out in extremely rare circumstances. [rep] And [ti6] a written promise changes nothing. [re1] Even a management representation letter calling it a one-time event gives [re1b] no exception. [re2] U.S. boards left that carve-out out on purpose so it [re2b] cannot be misused.

## Step 3: follow a systematic cause (measure)

```screen
strip 3
# Why did two invoices __@ti1 carry the wrong price__?
[left 38]
image price-list 1:1 w=480
[right]
big North Coast Retail contract
list plain
- @cut Customer contract cut prices // by __@cut2 5% on October 1__
- @sys Billing master file was // __@sys2=yellow* never updated__
--- @pat
strip 3
# One stale master file __@ti5=yellow hits every Q4 bill__
[left 38]
image invoice 1:1 w=460
[right]
big A systematic pattern
list plain
- @evr Not a random clerical slip // on __@evr1 two stray invoices__
- @evr2 Every Q4 invoice to North Coast Retail // is __@evr3=yellow* overstated by 5%__
--- @act
strip 3
# When errors share a feature, __@ti2 trace the full group__
fork
- @f1 Does the cause hit a // specific group of bills? | @f1+1.2 No > Rely on sample projection
- @f2 Can Kodiak Distribution Inc. // list every bill in that group? | @f2+1.2 No > Extend sample testing
- @f3 (end) __@f3b* Measure the whole group__ directly
--- @exact
strip 3
# Measure the __@ti3 exact overstatement__ on North Coast Retail
table Q4 bills to North Coast Retail | Amount
- @ex1 All 14 Q4 invoices verified | __@ex1b $360,000__
- @ex2 Unentered contract discount | __@ex2b 5%__
- (total) @ex3 Exact misstatement measured | ((@ex3b $18,000))
text @ex4 Direct measurement beats estimating // when you can __@ex5* identify every affected item__
--- @why2
strip 3
# Asking why __@ti4 still pays off three ways__
cards h=200
- @w1 ![search] __@w1b* Measure directly__ ;; Pull every affected bill // and verify the total
- @w2 ![audit] __@w2b* Spot control gaps__ ;; Ask why controls // missed the update
- @w3 ![workpaper-review-notes] __@w3b* Accumulate__ ;; Carry all errors // to the summary
```

If every error stays in the projection, why investigate the cause? Because the cause shows you where else to look. [cut] Tracing the two pricing errors reveals Kodiak gave North Coast Retail a [cut2] 5% contract discount starting October 1. [sys] Nobody updated the billing master file, so those bills [ti1] carried the wrong price and stayed [sys2] stale. [pat] One stale master file [ti5] hits every fourth-quarter bill. [evr] This is not an accidental slip on [evr1] two stray invoices. [evr2] Every single fourth-quarter bill to North Coast Retail is [evr3] overstated by 5%. [act] Follow the decision tree when errors share a common feature, such as one customer, one product line, one location, or one temporary clerk. [f1] Does the cause hit a specific group? Yes, fourth-quarter bills to North Coast Retail. [f2] Can Kodiak list every bill in that group? Yes. [f3] So instead of guessing from the sample alone, we [ti2] [f3b] measure the whole group directly. [exact] Here is the [ti3] exact error. [ex1] All 14 verified fourth-quarter invoices total [ex1b] $360,000. [ex2] At the missing [ex2b] 5% discount, [ex3] the exact misstatement is [ex3b] $18,000. [ex4] Measuring directly beats estimating whenever you can [ex5] pinpoint every affected item. [why2] Asking why [ti4] pays off three ways. [w1] You [w1b] measure systematic groups directly. [w2] You [w2b] uncover why controls missed the price update. [w3] And you [w3b] carry both known and projected errors to the summary of misstatements at the end of the audit.

## Step 4: what exceptions say about controls (controls)

```screen
strip 4
# Substantive results speak __@ti1* in one direction only__
[left 38]
image careless 1:1 w=480
[right]
big Controls versus balances
list plain
- @c0 Tests of details check // __@c0b dollar amounts__
- @c1 Their findings can disprove // a control, __@c1b=yellow* never prove one__
--- @dir
strip 4
# Compare what __@ti2 each substantive outcome__ means
tree
- @tr Substantive testing result
  - @tr1 Misstatement a control should // have caught ;; __@tr1b=yellow* Control is not operating effectively__
  - @tr2 Zero misstatements found // in the account ;; __@tr2b* No evidence that controls work__
--- @zwhy
strip 4
# Why zero errors __@ti5=yellow cannot prove controls work__
[left 38]
image magnifier 1:1 w=460
[right]
list
- (x@z1) @z1 Maybe __@z1b no errors happened__ // to occur this year
- (x@z2) @z2 Maybe someone caught them // __@z2b outside the control__
- (x@z3) @z3 Maybe our sample tested // __@z3b only part of the account__
--- @two
strip 4
# Account 1: receivables at __@ti3 Kodiak Distribution Inc.__
[left 38]
image invoice 1:1 w=460
[right]
big Price-file review failed
list plain
- @b1a Monthly review should have // caught the __@b1b=yellow stale rate__
- @b1c Reconsider reliance and // __@b1d=yellow* raise control risk__
- @b1e Evaluate the gap as a // __@b1f* control deficiency__
--- @pay
strip 4
# Account 2: payroll at __@ti6 Kodiak Distribution Inc.__
[left 38]
image pay-stubs 1:1 w=460
[right]
big Zero misstatements found
list plain
- @b2a Tests of details found // __@b2b zero payroll errors__
- @b2c Controls over payroll // were __@b2d=yellow never tested__
- @b2e Clean numbers prove nothing: // __@b2f* control risk stays at maximum__
--- @iss
strip 4
# For a public issuer, __@ti4 PCAOB adds a sharp rule__
[left 38]
image pcaob-board 1:1 w=460
[right]
list
- (v@i1) @i1 Auditor detects a __@i1b* material misstatement__
- (v@i2) @i2 Company controls __@i2b=yellow would not have caught it__
- (!@i3) @i3 Strong indicator of a // __@i3b=yellow* material weakness__ in internal control
```

Step four is heavily tested on the CPA exam: what do substantive results say about internal control? They speak [ti1] in one direction only. [c0] Tests of details check [c0b] dollar amounts, not how controls operated. [c1] Their findings can disprove a control, [c1b] never prove one. [dir] Look at [ti2] both outcomes. [tr] Start with your substantive result. [tr1] Finding a misstatement that a control should have prevented or detected is direct evidence the [tr1b] control is not operating effectively, even if earlier tests showed signed approvals. [tr2] Flip it around: finding zero misstatements provides [tr2b] no evidence that controls work. [zwhy] Why can zero errors [ti5] never prove controls work? [z1] Maybe [z1b] no errors happened to occur this year. [z2] Maybe someone caught mistakes [z2b] outside the formal control. [z3] Or maybe your sample covered [z3b] only part of the account. Evidence that a control works comes only from testing the control. [two] Look at [ti3] receivables at Kodiak. [b1a] The monthly price-file review missed the [b1b] stale rate. [b1c] We reconsider reliance, [b1d] raise control risk, [b1e] and evaluate the gap as a [b1f] control deficiency. [pay] Now look at [ti6] payroll. [b2a] Tests of details found [b2b] zero payroll errors, [b2c] yet payroll controls were [b2d] never tested. [b2e] Clean numbers prove nothing about controls, so [b2f] control risk stays at the maximum. [iss] For a public company in an integrated audit, [ti4] PCAOB standards add a sharp rule. [i1] Detecting a [i1b] material misstatement [i2] under circumstances showing company controls [i2b] would not have caught it [i3] strongly indicates a [i3b] material weakness in internal control.

## What if surprises hit at an interim date? (interim)

```screen
strip off
# Interim testing rests on __@ti5 a low-risk plan__
timeline 8..13 pad=0
- year gray 8..13 Year 2
- @sep 9 w=360 __@sep2 September 30__ ;; __@y2=yellow $45,000 unrecorded__ // credit memos found
- @dec0 12 w=320 December 31 ;; Year-end balance
- @pln span gray 9..12 Planned: analytical rollforward only
--- @mod
# Unexpected interim errors __@ti1 change the rest of the year__
timeline 8..13 pad=0
- year gray 8..13 Year 2
- @kep 9 w=360 September 30 ;; __@kep2 Interim evidence kept__
- @dec 12 w=320 __@dec2 December 31__ ;; Confirm more // year-end balances
- span gray 9..12 Old plan: analytics alone
- @now span green row=2 9..12 Now: __@now2* test Q4 credit memos__ in detail
--- @resp
# Reevaluate risk, __@ti2 do not just book the error__
[left 38]
image calendar 1:1 w=470
[right]
list
- (x@x1) @x1 Book $45,000 and keep // the old Q4 plan: __@x1b=yellow wrong__
- (v@v1) @v1 __@v1b* Revise the risk assessment__ // upward for receivables
- (v@v2) @v2 Modify __@v2b* nature, timing, and extent__ // for the remaining period
--- @frd
# Always check whether a pattern __@ti3=yellow signals fraud__
[left 38]
image board 1:1 w=460
[right]
list
- (v@fd1) @fd1 Unrecorded returns stacked // __@fd1b=yellow near year-end__
- (v@fd2) @fd2 Override of pricing or // __@fd2b=yellow billing controls__
- (v@fd3) @fd3 Reassess fraud risk and // __@fd3b* tell those charged with governance__
--- @ada
# Data analytics flagging items __@ti4 is not sampling__
[left 38]
image ai-schedule-magnifier 1:1 w=460
[right]
big PCAOB technology-assisted testing
list plain
- @ad1 Investigate every __@ad1b* flagged item__ // for error or control gaps
- @ad3 Flagged items __@ad3b=yellow* cannot be projected__ // to the rest of the account
--- @unf
# Never ignore the __@ti6=yellow unflagged items__
[left 38]
image dashboard-inspector 1:1 w=460
[right]
big PCAOB rule on items not selected
list plain
- @ad2 Scanning all rows does not mean // every row was __@ad2b=yellow tested__
- @ad4 Consider if unflagged items could // hold a __@ad4b* material misstatement__
- @ad5 If so, perform __@ad5b* substantive tests__ // on the rest of the account
```

Now change one fact: timing. Interim testing rests on [ti5] a low-risk plan. Say you confirmed receivables early on [sep] [sep2] September 30, Year 2, [pln] planning only an analytical rollforward through [dec0] December 31. Then September 30 uncovers [y2] $45,000 of unrecorded credit memos for customer returns. [mod] [ti1] Unexpected interim errors change the rest of the year. [now] Instead of analytics alone, you [now2] test fourth-quarter credit memos in detail, [dec] confirm another sample at [dec2] December 31, [kep] while [kep2] keeping the interim results as evidence. [resp] Even if $45,000 sits below performance materiality, [x1] you cannot [ti2] just book the adjustment and keep the [x1b] old Q4 plan, because the same breakdown may keep running. [v1] Standards require you to [v1b] revise risk upward [v2] and modify the [v2b] nature, timing, and extent of remaining-period tests. [frd] Always check whether a pattern [ti3] signals fraud. [fd1] Look for unrecorded returns piled [fd1b] near year-end [fd2] or signs of management [fd2b] overriding billing controls. [fd3] Reassess fraud risk and [fd3b] inform those charged with governance. [ada] Finally, on public company audits, flagging items with data analytics [ti4] is not sampling. [ad1] Under PCAOB rules, investigate every [ad1b] flagged item for misstatements or control deficiencies. [ad3] Because flagged items were picked for looking unusual, they [ad3b] cannot be projected. [unf] And never ignore [ti6] unflagged items. [ad2] Scanning every row does not mean every row was [ad2b] tested. [ad4] Consider whether unflagged items could hold a [ad4b] material misstatement, [ad5] and if so, perform [ad5b] substantive tests on them.

## Six habits for every exception (recap)

```screen
# Ask why it happened, and __@ti1 what else it touches__
recap
- @r1 :filter: Classify | Separate __@r1b* timing__ from misstatements
- @r2 :calculator: Project | __@r2b* Include the sample__; never double count
- @r3 :shield-alert: U.S. rules | AICPA and PCAOB __@r3b* project one-offs__
- @r4 :search: Patterns | Measure the __@r4b* whole affected group__
- @r5 :arrow-right: Controls | Errors show __@r5b* failure__; zero proves nothing
- @r6 :calendar: Interim | Revise risk; __@r6b* strengthen remaining tests__
```

Whenever a test of details turns up a difference, ask why it happened and [ti1] what else it touches. [r1] Classify first so you separate [r1b] timing from true misstatements. [r2] Project every error without double counting, because the total [r2b] already includes the sample. [r3] Remember AICPA and PCAOB [r3b] project one-offs too, with no anomaly carve-out. [r4] For systematic causes, measure the [r4b] whole affected group directly. [r5] Apply the one-way rule: errors show [r5b] control failure, while zero errors prove nothing about controls. [r6] And after interim surprises, revise risk and [r6b] strengthen remaining-period tests.

## Where to go next (outro)

Every exception is a lead, and following its cause protects the whole audit. [links] Read the Substantive Procedures chapter, try the practice questions, and work the simulation free on cpabear.com. [next] Next, we step back near the end of the audit for the last look at the whole picture, and test what to do when management's explanation does not hold up. [date] See you there.
