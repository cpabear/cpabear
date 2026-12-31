---
number: 12.12
title: Can another control // make up for it?
subtitle: Compensating controls, precision, and four deficiencies ranked
bear: rocket
voice: Rob
spoken: shine
strip: Precision | Understatements | Four cases | Prudent official
links: Reporting on Internal Control: the chapter and its practice questions
---

## When a backup control steps in (hook)

```screen
# Can another control __@ti1 make up for it__?
[left 38]
image compensating-control-bridge 1:1 w=480
[right]
big @cc __@cc2* Compensating control__
list plain
- @br A backup control that // __@br2 catches errors__
- @red Can __@red2* lower the severity__ of a flaw
- @nev __@nev2=yellow* Never eliminates__ the deficiency
--- @why
# Why __@ti2 this call decides__ the opinion
cards h=210
- @mw ![report] __@mw2=yellow* Material weakness__ ;; Forces an __@adv=yellow adverse__ opinion // on internal control
- @sd ![board] __@sd2* Significant deficiency__ ;; Reported to governance, // __@cln clean__ opinion stays
--- @std
# One standard, __@ti3 strict tests__
[left 38]
image top-down-control-funnel 1:1 w=460
[right]
big @as Public Company Accounting // Oversight Board (PCAOB)
list plain
- @rul __@rul2* PCAOB AS 2201__ covers // Internal Control over Financial // Reporting (ICFR)
- @aic __@aic2 American Institute of Certified // Public Accountants (AICPA)__: // __@aic3 same severity logic__ for nonissuers
```

When an audit finds a broken control, management almost always asks: [ti1] can another control make up for it? [cc] That backup is a [cc2] compensating control. [br] It bridges a broken gear to [br2] catch misstatements before they reach the statements. [red] A strong backup can [red2] lower severity. [nev] It can [nev2] never eliminate the deficiency itself. [why] This call [ti2] decides the opinion. [mw] In an issuer integrated audit, one [mw2] material weakness forces an [adv] adverse opinion on internal control. [sd] Lower it to a [sd2] significant deficiency, and the [cln] clean opinion stays. [std] [as] Public Company Accounting Oversight Board, or PCAOB, standards set [ti3] strict rules under [rul] [rul2] PCAOB AS 2201 for internal control over financial reporting, or ICFR. [aic] The [aic2] American Institute of Certified Public Accountants, or AICPA, applies the [aic3] same severity logic for private companies. [title] Today we'll [meet] meet one issuer, test [precision] precision against seniority, see [understate] why understatements have no cap, rank [cases] four cases, apply [prudent] the prudent official test, and [together] tie everything into audit end.

## Meet Kodiak Plastics Inc. (meet)

```screen
# Kodiak Plastics Inc., __@ti1 Year 2 audit__
[left 38]
image factory 1:1 w=460
[right]
big Kodiak Plastics Inc.
list plain
- @pub An issuer with an __@pub2 ICFR__ audit // by Bear Partners LLP
- @mat Overall materiality: __@mat2* $500,000__
- @fou __@fou2 Four control deficiencies__ found // before year-end
--- @four
# Four broken controls, __@ti2 four backup claims__
cards h=175
- @c1 ![bills] __@c1b Accrued // liabilities__ ;; Completeness // missed
- @c2 ![invoice] __@c2b Purchase // orders__ ;; Approval // skipped
- @c3 ![warehouse] __@c3b Inventory // valuation__ ;; Two flaws // together
- @c4 ![coins] __@c4b Petty cash // logs__ ;; Receipts // unsigned
```

Meet Kodiak Plastics Inc., a maker of molded parts. [pub] It's an issuer, so Bear Partners LLP runs a [ti1] Year 2 integrated audit of its financial statements and [pub2] ICFR. [mat] Overall materiality is [mat2] $500,000. [fou] Before December 31, we find [fou2] four control deficiencies, and management claims a backup fixes every one. [four] Here are our [ti2] four cases. [c1] First, [c1b] accrued liabilities missed its completeness check. [c2] Second, [c2b] purchase orders skipped second signatures. [c3] Third, [c3b] inventory valuation has two flaws in one account. [c4] Fourth, [c4b] petty cash logs lack sign-offs. Let's test them one by one.

## Why precision decides the call (precision)

```screen
# Case 1: __@ti1 a review that is too coarse__
strip 1
[left 38]
image notes-check 1:1 w=460
[right]
big @cfo Management's backup claim
list plain
- @def Accrued liabilities completeness // control __@def2 did not operate__
- @rev CFO flags quarterly expense // variances __@rev2=yellow* over $2,000,000__
- @ask Does the CFO's review __@ask2 compensate__?
--- @gap
# Which missing liabilities __@ti2 would anyone notice__?
stack max=2500 Size of a missing liability at Kodiak Plastics Inc.
- @u5 gray 500 Under $500,000 ;; Not material
- @mid (hatch) 1500 __@mid2 $500,000 to $2,000,000__ ;; __@mid3=yellow* Material, and no control catches it__
- @top green 500 Above $2,000,000 ;; The CFO's review // flags it
--- @rule
# The __@rule2* precision rule__ under PCAOB AS 2201
[left 38]
image plan 1:1 w=460
[right]
list plain
- @pr1 A backup mitigates only if it // catches a __@pr1b* material misstatement__
- @pr2 A $2,000,000 threshold is // __@pr2b=yellow four times__ our materiality
- @pr3 A $900,000 omission walks // __@pr3b=yellow right through__ unnoticed
--- @tr1
# Two traps: __@ti3 title and frequency__
table Management claims | Fixes precision?
- @t1 "The __@t1b CFO__ performs it" | __@t1c=yellow* No__ ;; Rank never narrows a threshold
- @t2 "It runs __@t2b every month__" | __@t2c=yellow* No__ ;; Blunt monthly checks still miss errors
--- @tr2
# One more trap: __@ti4 manual controls__
[left 38]
image audit 1:1 w=460
[right]
list
- (v@m1) @m1 __@m1b* Manual reviews can compensate__ // if their threshold is tight enough
- (x@m2) @m2 This review fails on __@m2b=yellow precision__, // not because a human performs it
```

Start with Case 1, [ti1] a review that is too coarse. [def] Kodiak's completeness control over accrued liabilities [def2] did not operate. [cfo] Management offers a backup. [rev] The CFO reviews quarterly expenses and investigates variances [rev2] over $2,000,000. [ask] Does that [ask2] compensate? [gap] Compare it to $500,000 materiality. [u5] Under $500,000 isn't material. [top] Over $2,000,000 trips the CFO's alarm. [mid] Look at the open gap: [mid2] $500,000 to $2,000,000. Every omission there is [mid3] material, and [ti2] nobody would notice. [rule] Under PCAOB AS 2201, the [rule2] precision rule is strict. [pr1] A backup mitigates only if it catches a [pr1b] material misstatement. [pr2] This threshold is [pr2b] four times materiality, [pr3] so a $900,000 omission walks [pr3b] right through. [tr1] Watch [ti3] two exam traps. [t1] Saying [t1b] the CFO does it: [t1c] no, a senior title never shrinks a $2,000,000 threshold. [t2] Saying it runs [t2b] every month: [t2c] no, frequent blunt checks still miss $700,000 errors. [tr2] And don't fall for the trap on [ti4] manual controls. [m1] [m1b] Manual reviews can compensate when precise enough. [m2] This one fails on [m2b] precision, not because a human runs it.

## Understatements have no ceiling (understate)

```screen
# "How can a __@ti1=yellow $90,000 account__ be material?"
strip 2
strip done 1 @un0 $2M review too coarse
[left 38]
image bills 1:1 w=460
[right]
big @ctl The controller pushes back
list plain
- @bal Recorded accrued liabilities: __@bal2 $90,000__
- @mat Overall materiality: __@mat2 $500,000__
- @arg "Errors cannot exceed __@arg2=yellow the recorded balance__"
--- @asym
# Overstatements cap. __@ti2 Understatements do not.__
svg h=390
<g data-at="ov" data-fx="sweep"><bar x="0" y="170" width="220" height="64" class="gray" /></g>
<g data-at="ov"><text x="0" y="290">Recorded accrued liabilities: $90,000</text></g>
<arrow x="0" y="84" width="220" class="gray" way="back" data-at="cap!" />
<g data-at="cap+0.4"><text x="0" y="48">Overstatement cap: <tspan font-weight="500">$90,000</tspan></text></g>
<arrow x="240" y="168" width="1240" class="green" data-at="unc!" />
<g data-at="unc+0.4"><text x="240" y="136">Completeness understatement: <tspan font-weight="500">no cap from the balance</tspan></text></g>
text @ver Case 1 verdict: __@ver2=yellow* Material weakness__
--- @lik
# __@ti3 Likelihood__ needs no percentage
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @f1 __@f1b Nature__ of account and // fraud susceptibility
- @f2 __@f2b Subjectivity__ and complexity // of the amount
- @f3 __@f3b Interaction__ with other // controls and flaws
--- @cld
# Judge what __@ti4 could happen__
[left 38]
image checklist 1:1 w=460
[right]
big @co1 PCAOB AS 2201 rule
list plain
- @co2 Clean substantive tests support // the __@co2b financial statements__
- @co3 They do __@co3b=yellow* not lower__ control // deficiency severity
```

[un0] Management pushes back on Case 1. [ctl] The controller points to the balance sheet. [bal] Accrued liabilities sit at only [bal2] $90,000, [mat] way below [mat2] $500,000 materiality. [arg] Surely an error can't exceed [arg2] the recorded balance? [ti1] How can a $90,000 account be material? [asym] Direction is the key. [ov] Here is the $90,000 on the books. [cap] Overstatements generally cap at that recorded balance. [unc] But completeness is about bills left out, and [ti2] understatements have no cap. Kodiak could easily omit $800,000 of vendor invoices. [ver] With uncapped magnitude and a coarse backup, Case 1 is a [ver2] material weakness. [lik] Remember [ti3] likelihood too: you never compute a percentage. Weigh [f1] the account's [f1b] nature and fraud risk, [f2] its [f2b] subjectivity and complexity, [f3] and how it [f3b] interacts with other controls and flaws. [cld] Under [co1] PCAOB AS 2201, always judge what [ti4] could happen. [co2] Finding zero errors helps the [co2b] financial statements, [co3] but it does [co3b] not lower the control's severity.

## Testing a backup that works (cases)

```screen
# Three gates for __@ti1 any compensating control__
strip 3
strip done 2 @cs0 Completeness = no cap
stairs
- @q1 Same risk and // __@q1b assertion__? | @q1n No > __@q1x=yellow Fails__
- @q2 __@q2b Tested__ and // effective? | @q2n No > __@q2x=yellow Fails__
- @q3 __@q3b Precise__ enough // for materiality? | @q3n No > __@q3x=yellow Fails__
- @q4 (end) __@q4b* Lowers__ // __@q4b* severity__
- @q5 (note) Never erases // the deficiency
--- @p2
# Case 2: __@ti2 missing signatures__, tight review
[left 38]
image invoice 1:1 w=460
[right]
big Purchase orders at Kodiak Plastics Inc.
list plain
- @po Second signatures skipped over // $15,000 (__@po2 $6,000,000__ spend)
- @bk Controller reviews every purchase // __@bk2* over $25,000__ against budgets
- @ts We __@ts2 tested__ the monthly review // and found zero exceptions
--- @p2v
# Case 2 clears __@ti3 all three gates__
table Gate | Kodiak Plastics Inc. purchase review
- @g1 Same assertion? | ((@g1b Yes)) ;; Catches unauthorized orders
- @g2 Tested effective? | ((@g2b Yes)) ;; Zero exceptions in sample
- @g3 Precise enough? | ((@g3b Yes)) ;; $25,000 limit vs. $500,000
text @g4 Verdict: lowered to __@g4b* significant deficiency__, // __@g4c=yellow not eliminated__
--- @p2x
# Change one fact: __@ti4 what if we skipped testing__?
[left 38]
image locked-files 1:1 w=460
[right]
list
- (x@nt1) @nt1 We only __@nt1b asked__ the controller // about the $25,000 review
- (x@nt2) @nt2 Or our test found __@nt2b=yellow repeated skips__
- (v@nt3) @nt3 Gate 2 fails: Case 2 stays a // __@nt3b=yellow* material weakness__
```

[cs0] Put [ti1] any compensating control through three gates. [q1] First, does it hit the same risk and [q1b] assertion? [q1n] No, it [q1x] fails. [q2] Second, did we [q2b] test it and prove it works? [q2n] Taking management's word [q2x] fails. [q3] Third, is it [q3b] precise enough for materiality? [q3n] Too wide, it [q3x] fails. [q4] Pass all three, and it [q4b] lowers severity, [q5] though it never erases the deficiency. [p2] Now test Case 2: [ti2] missing signatures on purchase orders. [po] Clerks skipped second sign-offs on orders over $15,000, exposing [po2] $6,000,000 of spending. [bk] Each month, the controller checks every purchase [bk2] over $25,000 against approved budgets and vendors. [ts] We [ts2] tested that review and found zero exceptions. [p2v] Case 2 clears [ti3] all three gates. [g1] [g1b] Yes, same unauthorized-purchase risk. [g2] [g2b] Yes, tested effective. [g3] [g3b] Yes, $25,000 is twenty times tighter than $500,000 materiality. [g4] So it drops from a material weakness to a [g4b] significant deficiency, [g4c] not eliminated. The audit committee still needs to hear about the broken signatures. [p2x] Now change one fact: [ti4] what if we skipped testing that review? [nt1] Suppose we only [nt1b] asked the controller how it works, [nt2] or our sample turned up [nt2b] repeated months where nobody ran it. [nt3] Then Gate 2 fails immediately, and Case 2 goes right back to a [nt3b] material weakness. Inquiry alone never proves a compensating control operates.

## Combination and the wrong-assertion trap (more)

```screen
# Case 3: __@ti1 two flaws__ in one account
[left 38]
image warehouse 1:1 w=460
[right]
big Inventory valuation ($4,000,000)
list plain
- @i1 Flaw A: standard-cost updates // __@i1b lack review__
- @i2 Flaw B: slow-moving reports // __@i2b go unchecked__
- @ic PCAOB and AICPA: evaluate // __@ic2* in combination__
--- @wra
# Management's backup tests __@ti2=yellow the wrong assertion__
buckets h=170
- @wr1 ![warehouse] Year-end physical count
  - @wr1 Tests __@wr1b existence__
  - @wr1 Proves boxes sit on shelves
- @wr2 ![scale] Inventory valuation flaws
  - @wr2 Hit __@wr2b valuation__
  - @wr2 Wrong unit costs and old stock
text @wr3 Verdict: __@wr3b=yellow* Material weakness__ in combination
--- @p4
# Case 4: __@ti3 small exposure__, ordinary flaw
[left 38]
image coins 1:1 w=460
[right]
big Petty cash at Kodiak Plastics Inc.
list plain
- @pc Clerks skipped sign-offs // on minor branch receipts
- @pe Total petty cash: __@pe2* $12,000__ // (far below $500,000 materiality)
- @pv Verdict: __@pv2* control deficiency__ only
--- @cmp
# Four exposures vs. __@ti4 $500,000 materiality__
columns h=300 $
- (legend) green Exposed balance (Case 1 uncapped)
- @b1 Case 1 // Accruals | ((@b1b 1000000))
- @b2 Case 2 // Purchasing | ((@b2b 6000000))
- @b3 Case 3 // Inventory | ((@b3b 4000000))
- @b4 Case 4 // Petty cash | ((@b4b 12000))
--- @rk
# All four deficiencies __@ti5 ranked__
table Case | Compensating control? | Final level
- @r1 1. Accrued liabilities | @r1b Too coarse ($2M) | __@r1c=yellow* Material weakness__
- @r2 2. Purchase orders | @r2b Tight ($25K), tested | __@r2c* Significant deficiency__
- @r3 3. Inventory valuation | @r3b Wrong assertion | __@r3c=yellow* Material weakness__
- @r4 4. Petty cash logs | @r4b Not needed ($12K max) | __@r4c Control deficiency__
```

Look at Case 3: [ti1] two flaws in Kodiak's $4,000,000 inventory. [i1] Standard-cost updates [i1b] lack review. [i2] Slow-moving reports [i2b] go unchecked. [ic] Under PCAOB and AICPA rules, flaws sharing one account and assertion are judged [ic2] in combination. Together, nothing catches mispriced or obsolete goods. [wra] Management points to the year-end physical count, which tests [ti2] the wrong assertion. [wr1] Counting boxes checks [wr1b] existence. [wr2] Our flaws hit [wr2b] valuation: wrong costs and obsolete stock. Counting obsolete parts still leaves them overstated. [wr3] Case 3 fails Gate 1 and stands as a [wr3b] material weakness in combination. [p4] Case 4 has [ti3] small exposure. [pc] Clerks skipped sign-offs on branch petty cash receipts. [pe] Total petty cash across all sites is [pe2] $12,000, nowhere near materiality, with no senior fraud. [pv] That makes Case 4 an ordinary [pv2] control deficiency. [cmp] Compare all four exposures against [ti4] $500,000 materiality. [b1] Case 1 accruals are uncapped and easily pass [b1b] $1,000,000. [b2] Purchasing exposes [b2b] $6,000,000, [b3] inventory [b3b] $4,000,000, [b4] and petty cash just [b4b] $12,000. [rk] Here are all four [ti5] ranked. [r1] Accruals had a [r1b] $2,000,000 review: [r1c] material weakness. [r2] Purchase orders had a [r2b] tested $25,000 review: [r2c] significant deficiency. [r3] Inventory had a [r3b] wrong-assertion backup: [r3c] material weakness. [r4] Petty cash had [r4b] tiny exposure: ordinary [r4c] control deficiency.

## The prudent official test (prudent)

```screen
# Close call? Apply __@ti1 the prudent official test__
strip 4
strip done 3 @pr0 Four cases ranked
[left 38]
image scale 1:1 w=460
[right]
big @po PCAOB AS 2201 backstop
list plain
- @po1 Would __@po2* prudent officials__ // conducting their own affairs
- @po3 Have __@po4 reasonable assurance__ // transactions are recorded for GAAP?
- @po5 If __@po6=yellow no__, it is an // __@po7* indicator of material weakness__
--- @poex
# Seeing the test __@ti4 in action__
[left 38]
image desk 1:1 w=460
[right]
list plain
- @px1 Manual revenue spreadsheets // with __@px1b no change log__
- @px2 Even with __@px2b zero errors__ found // this year, prudent officials pause
- @px3 Evaluate as __@px3b* at least significant__ // and test for material weakness
--- @in1
# Classic indicators: __@ti2 fraud and restatements__
cards h=210
- @d1 ![boss] __@d1b* Senior fraud__ ;; Fraud of __@d1c any size__ // by senior management
- @d2 ![torn-report] __@d2b* Restatement__ ;; Prior statements fixed // for a __@d2c material error__
--- @in2
# Two more indicators: __@ti3 auditor catches and board__
cards h=210
- @d3 ![magnifier] __@d3b* Auditor catch__ ;; Material error controls missed, // __@d3c even if corrected__
- @d4 ![board] __@d4b* Weak oversight__ ;; Ineffective audit committee, // reported to __@d4c the board__
```

[pr0] What if a judgment call feels close? [po] PCAOB AS 2201 gives you [ti1] the prudent official test. [po1] Ask whether [po2] prudent officials, conducting their own affairs, [po3] would conclude they have [po4] reasonable assurance that transactions are recorded properly under GAAP. [po5] If [po6] no, treat that as an [po7] indicator of a material weakness. [poex] See how it works [ti4] in action. [px1] Imagine Kodiak calculates key revenue adjustments on manual spreadsheets with [px1b] no change log. [px2] Even when we find [px2b] zero errors this year, prudent officials wouldn't feel assured. [px3] So we treat it as [px3b] at least significant and evaluate closely for a material weakness. [in1] Keep that alongside the four classic indicators, starting with [ti2] fraud and restatements. [d1] [d1b] Senior management fraud of [d1c] any size, even $500, calls the whole control environment into question. [d2] And a [d2b] restatement of prior statements to fix a [d2c] material error signals controls broke down. [in2] Watch for [ti3] two more indicators. [d3] An [d3b] auditor catch: a material error we found that controls missed, [d3c] even if management corrects it. [d4] And [d4b] weak oversight by the audit committee, which for an issuer we report in writing directly to [d4c] the board of directors.

## Putting it together at audit end (together)

```screen
# How control flaws fit __@ti1 the end of the audit__
strip done 4 @tg0 Prudent official checked
svg h=340
<trail y="106" stops="st1 150, st2 550, st3 950, st4 1390" />
<icon name="list-checks" x="150" y="16" size="60" /><text x="150" y="182" text-anchor="middle" font-weight="500" hl="st1b">Accumulate</text><text x="150" y="236" text-anchor="middle" class="ax">Errors above<tspan x="150" dy="44">clearly trivial</tspan></text>
<icon name="calculator" x="550" y="16" size="60" /><text x="550" y="182" text-anchor="middle" font-weight="500" hl="st2b">Evaluate</text><text x="550" y="236" text-anchor="middle" class="ax">Reassess materiality<tspan x="550" dy="44">and get rep letter</tspan></text>
<icon name="shield-alert" x="950" y="16" size="60" /><text x="950" y="182" text-anchor="middle" font-weight="500" hl="st3b">Classify</text><text x="950" y="236" text-anchor="middle" class="ax">Rank controls,<tspan x="950" dy="44">expand testing</tspan></text>
<icon name="file-check" x="1390" y="16" size="60" /><text x="1390" y="182" text-anchor="middle" font-weight="500" hl="st4b">Report</text><text x="1390" y="236" text-anchor="middle" class="ax">Communicate and<tspan x="1390" dy="44">form opinions</tspan></text>
--- @cp
# Communicating at __@ti2 an issuer (PCAOB)__
table Level at Kodiak Plastics Inc. | Written to whom and when?
- @p1 Material weaknesses (1, 3) | Management and audit committee __@p1b* before ICFR report__
- @p2 Significant deficiency (2) | Audit committee, __@p2b in writing__
- @p3 Control deficiency (4) | Management __@p3b* in writing__; notify audit committee
--- @ca
# Compare: __@ti3 a nonissuer (AICPA / GAAS)__
table Level | How and when?
- @a1 Material weaknesses // and significant deficiencies | __@a1b* In writing__ to governance and management // within __@a1c* 60 days__ after report release
- @a2 Other deficiencies | __@a2b Orally or in writing__ to management // only if they merit attention
--- @op
# Two opinions at __@ti4 Kodiak Plastics Inc.__
cards h=210
- @op1 ![checklist] __@op1b Financial statements__ ;; Clean if all material // misstatements are fixed
- @op2 ![report] __@op2b* ICFR opinion__ ;; __@op2c=yellow* Adverse__ because Cases 1 and 3 // exist at year-end
text @noq __@noq2=yellow* No qualified opinion__ exists for internal control
--- @fix
# What if Kodiak Plastics Inc. __@ti5 fixed it by December 31__?
timeline 0..13.4 pad=0
- @fy year gray 0..12 Year 2
- @f1 6 w=260 __@f1b June__ ;; Flaw found
- @f2 8 w=260 __@f2b August__ ;; New control starts
- @f3 12 w=360 __@f3b December 31__ ;; Clean __@f3c* ICFR__ opinion
- @fs span gray 0..8 Substantive tests for statements
- @fc span green 9..12 Q4 tests
```

[tg0] Now see how this fits [ti1] the end of the audit. [st1] First, [st1b] accumulate every misstatement above clearly trivial and request corrections. [st2] Next, reassess materiality on actual results, [st2b] evaluate uncorrected errors, and get the representation letter. [st3] Then [st3b] classify control deficiencies, apply compensating controls, and expand substantive testing. [st4] Finally, [st4b] communicate and form opinions. [cp] For [ti2] an issuer under PCAOB rules, [p1] material weaknesses go in writing to management and the audit committee [p1b] before the ICFR report goes out. [p2] Significant deficiencies go to the audit committee [p2b] in writing. [p3] Every ordinary deficiency goes to management [p3b] in writing, with notice to the audit committee. [ca] Compare [ti3] a nonissuer under AICPA GAAS. [a1] Material weaknesses and significant deficiencies go [a1b] in writing within [a1c] 60 days after report release. [a2] Other deficiencies go [a2b] orally or in writing only when they merit attention. [op] That settles both opinions for [ti4] Kodiak Plastics Inc. [op1] The [op1b] financial statement opinion stays clean if our expanded tests confirm fair balances. [op2] The [op2b] ICFR opinion must be [op2c] adverse, because Cases 1 and 3 exist at year-end. [noq] Remember: [noq2] no qualified opinion exists on internal control. [fix] One last twist: what if Kodiak [ti5] fixed a weakness before December 31? [fy] During Year 2, [f1] suppose we spotted a flaw in [f1b] June, [f2] and management put a new control in place by [f2b] August. [fc] If we test it in the fourth quarter and it works, [f3] by [f3b] December 31 our [f3c] ICFR opinion can be clean, since it speaks as of year-end. [fs] For earlier months, we expand substantive tests on the financial statements.

## The whole thing on one screen (recap)

```screen
# Compensating controls __@ti1 in six lines__
strip off
recap
- @r1 :shield-check: What it does | __@z1* Lowers severity__, never erases the deficiency
- @r2 :crosshair: Precision | Must catch a __@z2* material__ misstatement
- @r3 :arrow-up-down: Direction | Overstatements cap; __@z3* understatements do not__
- @r4 :layers: Three gates | __@z4* Same assertion__, tested effective, precise enough
- @r5 :scale: Prudent official | If not satisfied, an __@z5* indicator of material weakness__
- @r6 :clipboard-check: ICFR opinion | One unmitigated material weakness means __@z6=yellow* adverse__
```

Here are compensating controls [ti1] in six lines. [r1] A backup [z1] lowers severity, never erases the flaw. [r2] It must catch a [z2] material misstatement, regardless of title or frequency. [r3] Overstatements cap at balance; [z3] understatements do not. [r4] Pass three gates: [z4] same assertion, tested effective, and precise enough. [r5] When close, the prudent official test flags an [z5] indicator of material weakness. [r6] And one unmitigated material weakness at year-end means an [z6] adverse ICFR opinion.

## Where to go next (outro)

Never accept a backup control on a title alone: check its assertion, test it, and measure its precision against materiality. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we'll pick up a draft representation letter and fix every flaw before anyone signs. [date] See you there.
