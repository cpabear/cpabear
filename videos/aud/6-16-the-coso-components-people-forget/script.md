---
number: 6.16
title: The COSO components // people forget
subtitle: Risk assessment, information, and monitoring in one company
bear: balloons
voice: Rob
spoken: shine
strip: Risk assessment | Information | Monitoring
links: COSO Framework: the chapter, practice questions, and simulations
---

## The three parts people miss (hook)

```screen
# Two COSO parts get __@ti1 all the attention__
cards h=220
- @e1 ![boss] __@e1b Control environment__ ;; Tone at the top
- @e2 ![stamp] __@e2b Control activities__ ;; Approvals and locks
small @cs COSO: Committee of Sponsoring Organizations of the Treadway Commission
--- @thr
# The exam loves __@ti2* the other three__
cards h=200
- @f1 ![clear] __@f1b* Risk assessment__ ;; What could change?
- @f2 ![megaphone] __@f2b* Information__ ;; Who gets the data?
- @f3 ![magnifier] __@f3b* Monitoring__ ;; Does it still work?
--- @all5
# All five COSO parts must __@ti3* work together__
[left 38]
image team 1:1 w=460
[right]
list
- (v@a1) @a1 Every component and principle must // be __@a1b* present and functioning__
- (x@a2) @a2 Four out of five is // __@a2b=yellow* never enough__
```

When candidates study the internal control framework from [cs] the Committee of Sponsoring Organizations of the Treadway Commission, or COSO, [ti1] two components get all the attention. [e1] Everyone remembers [e1b] the control environment, tone at the top, [e2] and [e2b] control activities, like approvals and locks. [thr] So the exam loves testing [ti2] the other three: [f1] [f1b] risk assessment, [f2] [f2b] information and communication, [f3] and [f3b] monitoring activities. [all5] All five COSO parts must [ti3] work together as one integrated system. [a1] Every component and relevant principle must be [a1b] present and functioning. [a2] Four out of five is [a2b] never enough. [title] In this video, we'll follow one company through [launch] a major billing change to see [risk] risk assessment and the four risk responses, [info] what belongs in information and communication, [monitor] how ongoing and separate monitoring adjust to change, [tellapart] how to tell all four components apart on one report, and [effective] ownership and three classic COSO exam traps.

## Polar Medical Corp.'s big launch (launch)

```screen
# Meet __@ti1 Polar Medical Corp.__
[left 38]
image factory 1:1 w=460
[right]
big Polar Medical Corp.
list plain
- @rev __@rev2 $40,000,000__ in annual revenue
- @prd Makes diagnostic sensors
- @aud Audited by __@aud2 Bear Partners LLP__ in Year 2
--- @chg
# Year 2 brings __@ti2 two big changes__
[left 38]
image system-setup 1:1 w=460
[right]
list plain
- @erp Moves 30% of sales (__@erp2 $12,000,000__) // to a new cloud __@erp3* ERP__ billing portal
- @sup Two veteran billing supervisors // __@sup2 retire mid-year__
- @str Both changes test the // __@str2 three forgotten COSO parts__
```

Meet [ti1] Polar Medical Corp. [rev] It brings in [rev2] $40 million a year [prd] making diagnostic sensors, [aud] and [aud2] Bear Partners audits its Year 2 statements. [chg] Year 2 brings [ti2] two big changes. [erp] First, Polar moves 30% of its sales, [erp2] $12 million, onto a new cloud Enterprise Resource Planning, or [erp3] ERP, billing portal. [sup] Second, two veteran billing supervisors [sup2] retire mid-year. [str] Together, those changes put all [str2] three forgotten COSO components under real stress.

## Risk assessment: Principles 6 to 9 (risk)

```screen
strip 1
# Principle 6: specify __@ti1* clear objectives__ first
cards h=190
- @o1 ![warehouse] __@o1b* Operations__ ;; Efficiency and // __@o1c safeguarding assets__
- @o2 ![report] __@o2b* Reporting__ ;; Internal and external, // __@o2c financial or not__
- @o3 ![law-books] __@o3b* Compliance__ ;; Applicable laws // and regulations
--- @vol
# Reporting covers __@ti2* nonfinancial reports__, too
[left 38]
image windmills 1:1 w=460
[right]
big Voluntary emissions report
list
- (v@v1) @v1 Reconciling emissions to plant meters // serves __@v1b* Reporting__
- (x@v2) @v2 Not Compliance: __@v2b=yellow no law requires it__
- (v@v3) @v3 Warehouse badge locks serve // __@v3b* Operations__ (safeguarding assets)
--- @p7
# Principle 7: weigh __@ti3* likelihood and impact__
svg h=520
<rect x="220" y="0" width="660" height="205" fill="var(--track)" /><rect x="890" y="0" width="660" height="205" fill="var(--ahead)" /><rect x="220" y="215" width="660" height="205" fill="var(--track)" /><rect x="890" y="215" width="660" height="205" fill="var(--track)" />
<text x="0" y="114" font-weight="500">Severe</text><text x="0" y="330" font-weight="500">Minor</text>
<text x="550" y="476" text-anchor="middle" font-weight="500">Unlikely</text><text x="1220" y="476" text-anchor="middle" font-weight="500">Likely</text>
<g data-at="m1"><text x="550" y="92" text-anchor="middle" hl="m1b">Cleanroom fire</text><text class="ax" x="550" y="142" text-anchor="middle">Reduce and share</text></g>
<g data-at="m2"><text x="1220" y="92" text-anchor="middle" hl="m2b*">ERP cutover errors</text><text class="ax" x="1220" y="142" text-anchor="middle">Strong controls needed</text></g>
<g data-at="m3"><text x="550" y="330" text-anchor="middle">May need no action</text></g>
<g data-at="m4"><text x="1220" y="308" text-anchor="middle" hl="m4b">Petty cash differences</text><text class="ax" x="1220" y="358" text-anchor="middle">Accept it</text></g>
--- @p8
# Principle 8: consider __@ti4* fraud risk__
[left 38]
image fake-receipt 1:1 w=460
[right]
list plain
- @fr1 Sales bonuses could push staff // to book __@fr1b early subscription sales__
- @fr2 New ERP access could allow // __@fr2b fictitious credit memos__
- @fr3 Management asks __@fr3b how fraud // could happen__ before choosing controls
--- @p9
# Principle 9: assess __@ti5* significant change__
[left 38]
image laptops 1:1 w=460
[right]
list plain
- @ch1 Analyzing how the new billing app // could misstate revenue __@ch1b before launch__
- @ch2 Checking how retiring supervisors // affect __@ch2b existing reconciliations__
- @ch3 Looking ahead at change is // __@ch3b* risk assessment__, not monitoring
--- @rsp
# Four COSO ways to __@ti6 respond to a risk__
cards h=180
- @r1 ![paper-clips] __@r1b* Accept__ ;; $400 petty cash
- @r2 ![closed-store] __@r2b* Avoid__ ;; Exit risky dealer
- @r3 ![stamp] __@r3b* Reduce__ ;; Add ERP controls
- @r4 ![policy-office] __@r4b* Share__ ;; Buy insurance
--- @shrt
# COSO trap: a __@ti7* fidelity bond__ is sharing
strip done 1 @shrt 4 principles
[left 38]
image erm-climate-umbrella 1:1 w=460
[right]
list
- (x@fb1) @fb1 Does __@fb1b=yellow not lower__ the chance // of employee theft (not reduce)
- (v@fb2) @fb2 Moves part of the loss // to an insurer: __@fb2b* share__
- (v@fb3) @fb3 Pair with __@fb3b reduce__ controls // for the part you keep
```

Start with risk assessment, Principles 6 through 9. [o1] Principle 6 says specify [ti1] clear objectives first across three categories: [o1b] operations, which includes [o1c] safeguarding assets; [o2] [o2b] reporting, covering internal and external reports, [o2c] financial or nonfinancial; [o3] and [o3b] compliance with laws. [vol] Watch two objective traps. Suppose Polar publishes a voluntary sustainability report on plant emissions. [v1] Reconciling those figures to plant meters serves [v1b] reporting, because reporting covers [ti2] nonfinancial reports too. [v2] It is not compliance, since [v2b] no law requires it. [v3] Meanwhile, badge locks on the warehouse serve [v3b] operations, because safeguarding assets lives under operations. [p7] Under Principle 7, management identifies risks and weighs [ti3] likelihood and impact. [m3] Unlikely minor risks need little work. [m4] Small [m4b] petty cash differences are likely but minor, so Polar accepts them. [m1] A [m1b] cleanroom fire is unlikely but severe, so Polar installs alarms and buys insurance. [m2] [m2b] ERP billing cutover errors are both likely and severe, calling for strong controls. [p8] Principle 8 requires explicitly considering [ti4] fraud risk. [fr1] Could quarterly bonuses tempt salespeople into [fr1b] early subscription sales? [fr2] Could new ERP logins allow [fr2b] fake credit memos? [fr3] Management asks [fr3b] how fraud could occur before designing controls. [p9] Principle 9 covers [ti5] significant change. [ch1] When management meets [ch1b] before launch to study how the new billing app could misstate revenue, [ch2] or how retiring supervisors affect [ch2b] reconciliations, [ch3] that forward look is [ch3b] risk assessment, not monitoring. [rsp] Once a risk is analyzed, COSO lists [ti6] four responses. [r1] [r1b] Accept tiny petty cash differences. [r2] [r2b] Avoid a risk by exiting a high-risk foreign distributor. [r3] [r3b] Reduce it with control activities like automated billing checks. [r4] Or [r4b] share it with insurance or hedging. [shrt] Watch this exam favorite: a [ti7] fidelity bond covering employee theft. [fb1] It does [fb1b] not stop theft from happening, so it is not reduce. [fb2] It shifts part of the loss to an insurer, so COSO classifies it as [fb2b] share, [fb3] often paired with [fb3b] reduce controls.

## Information and communication (info)

```screen
strip 2
# One test defines __@ti1 this component__
[left 38]
image pass-file 1:1 w=460
[right]
big @mv __@mv2* Producing or moving information__
list plain
- @sys Systems that __@sys2 capture and process__ // transactions
- @chn Channels that share __@chn2 expectations // and problems__ inside and outside
--- @p13
# Principle 13: __@ti2* relevant, quality information__
[left 50]
doc Daily billing report ;; Polar Medical Corp.
- @d1 Subscriptions billed | 420
- @d2 Daily revenue | $38,500
- (hl@d3b) @d3 Billing exceptions | 3
[right]
list plain
- @q1 ERP captures every sale // and __@q1b delivers daily reports__
- @q2 Accurate, timely data // for __@q2b the managers who need it__
--- @p14
# Principle 14: __@ti3* internal communication__
[left 38]
image staff-class 1:1 w=460
[right]
list plain
- @in1 Post accounting policies on // __@in1b the company intranet__
- @in2 Train new and current staff // on __@in2b billing control duties__
- @in3 Maintain an anonymous // __@in3b* whistleblower hotline__
--- @p15
# Principle 15: __@ti4* external communication__
[left 38]
image review-talk 1:1 w=460
[right]
list plain
- @ex1 Respond to inquiries from // __@ex1b regulators__
- @ex2 Share matters cleanly with // __@ex2b external auditors__
- @ex3 Receive feedback from // __@ex3b customers and suppliers__
--- @itp
# Trap one: __@ti5=yellow IT access rules__ are not here
buckets h=180
- @b1 ![pass-file] __@b1b* Information & communication__
  - @u1 ERP captures sales and // __@u1b sends billing reports__
  - @u2 Moves quality information // to people who need it
- @b2 ![locked-files] __@b2b* Control activities (Principle 11)__
  - @c1 Restricting logins and // __@c1b testing program changes__
  - @c2 __@c2b=yellow General IT controls__ // protect the system
--- @defp
# Trap two: __@ti6=yellow reporting deficiencies__ is monitoring
strip done 2 @defp 3 principles
[left 38]
image audit 1:1 w=460
[right]
list
- (x@df1) @df1 Internal audit tells the audit committee // about a broken control: __@df1b=yellow not Principle 14__
- (v@df2) @df2 Communicating deficiencies for fixes // is __@df2b* Monitoring (Principle 17)__
```

Next is information and communication, Principles 13 through 15. [mv] One simple test defines [ti1] this component: [mv2] producing or moving information. [sys] It covers the systems that [sys2] capture and process transactions [chn] and the channels that share [chn2] expectations and problems. [p13] Principle 13 calls for [ti2] relevant, quality information. [q1] Polar's ERP captures every order and [q1b] delivers a daily billing report: [d1] 420 subscriptions, [d2] $38,500 billed, [d3] [d3b] 3 billing exceptions. [q2] Giving timely, accurate data to [q2b] managers who need it is Principle 13. [p14] Principle 14 covers [ti3] internal communication: [in1] posting accounting policies on [in1b] the intranet, [in2] training staff on [in2b] new billing duties, [in3] and providing an anonymous [in3b] whistleblower hotline so employees can bypass a supervisor. [p15] Principle 15 covers [ti4] external communication: [ex1] responding to [ex1b] regulators, [ex2] talking openly with [ex2b] external auditors, [ex3] and listening to [ex3b] customer complaints that expose billing bugs. [itp] Now dodge two classic traps. First, [ti5] IT access rules do not belong here. [b1] [b1b] Information and communication [u1] [u1b] sends the billing report. [u2] It moves data. [b2] Restricting logins or [c1] [c1b] testing program changes belongs in [b2b] control activities, Principle 11, as [c2] [c2b] general IT controls. [defp] Second, [ti6] reporting deficiencies is monitoring. [df1] When internal audit reports a failed control to the audit committee, it sounds like communication, [df1b] but it is not Principle 14. [df2] Reporting deficiencies to those who fix them is [df2b] Monitoring, Principle 17.

## Monitoring activities (monitor)

```screen
strip 3
# Ongoing monitoring runs __@ti1* inside daily work__
[left 38]
image dashboard-inspector 1:1 w=460
[right]
big @on __@onb* Ongoing evaluations__
list plain
- @o1 Built right into __@o1b routine operations__
- @o2 Weekly controller review of // ERP __@o2b exception reports__
- @o3 Catches control failures __@o3b quickly__
--- @sep
# Separate evaluations bring __@ti2* fresh eyes__
[left 38]
image audit 1:1 w=460
[right]
big @sp __@spb* Separate evaluations__
list plain
- @s1 Periodic tests by people // __@s1b outside the process__
- @s2 Internal audit testing // __@s2b billing controls__
- @s3 Gives an independent, __@s3b objective look__
--- @adj
# Adjust separate tests to __@ti3* risk and change__
[left 52]
columns h=360
- (legend) gray Internal audit evaluations
- @st1 Stable payroll // (3 years) | ((@st1b=black 1))
- @st2 New ERP billing // (Year 2 alone) | ((@st2b 2))
[right]
list plain
- @bs Start with a __@bs2 baseline__ // of how controls are designed
- @ch New ERP + retired supervisors // mean __@ch2* sooner and deeper__ tests
--- @mix
# Strong daily checks mean __@ti4 fewer separate ones__
[left 38]
image calendar 1:1 w=460
[right]
table Process conditions | Separate evaluations
- @m1 Strong ongoing checks, // __@m1b clean 5-year history__ | __@m1c Less often__
- @m2 New ERP, turnover, // or __@m2b past deficiencies__ | __@m2c* Sooner and deeper__
--- @p17
# Principle 17: __@ti5* report and track fixes__
svg h=340
<trail y="172" stops="t1 230, t2 790, t3 1350" />
<g data-at="t1"><icon name="search" x="230" y="66" size="68" /><text x="230" y="244" text-anchor="middle" hl="t1b">Evaluate</text><text class="ax" x="230" y="294" text-anchor="middle">Spot the deficiency</text></g>
<g data-at="t2"><icon name="megaphone" x="790" y="66" size="68" /><text x="790" y="244" text-anchor="middle" hl="t2b">Communicate</text><text class="ax" x="790" y="294" text-anchor="middle">Leaders and board</text></g>
<g data-at="t3"><icon name="check" x="1350" y="66" size="68" /><text x="1350" y="244" text-anchor="middle" hl="t3b*">Track fixes</text><text class="ax" x="1350" y="294" text-anchor="middle">Verify it was fixed</text></g>
--- @unr
# A report that __@ti6=yellow sits unread__ fixes nothing
strip done 3 @unr 2 principles
[left 38]
image unread 1:1 w=460
[right]
list plain
- @u1 Monitoring does __@u1b=yellow not end__ // when a memo is issued
- @u2 Management must track // __@u2b* timely corrective action__
- @u3 Unfixed findings leave // __@u3b the risk wide open__
```

Component five is monitoring activities, Principles 16 and 17. Under Principle 16, monitoring takes two forms. [on] First, [onb] ongoing evaluations run [ti1] inside daily work: [o1] built into [o1b] routine operations, [o2] like Polar's controller reviewing ERP [o2b] exception reports every week, [o3] catching breakdowns [o3b] fast. [sep] Second, [sp] [spb] separate evaluations bring [ti2] fresh eyes: [s1] periodic tests by people [s1b] outside the process, [s2] like internal audit testing [s2b] billing controls, [s3] delivering an [s3b] objective look. [adj] Management picks the mix based on [ti3] risk and the rate of change. [bs] First, establish a [bs2] baseline of how controls are designed, then scale testing. [st1] Polar's stable payroll is tested [st1b] once every three years. [st2] Its new ERP billing system is tested [st2b] twice in Year 2 alone, right after conversion and again at year-end, [ch] because a new system and retired supervisors demand [ch2] sooner and deeper checks. [mix] Notice the trade-off: [m1] stronger ongoing checks and a [m1b] clean five-year history mean [ti4] [m1c] less frequent separate tests, [m2] while a new ERP, turnover, or [m2b] prior issues call for [m2c] sooner and deeper work. [p17] Under Principle 17, you [ti5] report and track fixes. [t1] [t1b] Evaluate the deficiency, [t2] [t2b] communicate it timely to leaders and the board, [t3] and [t3b] track whether it actually got fixed. [unr] [u1] Monitoring does [u1b] not stop when a report [ti6] sits unread. [u2] Management must follow up on [u2b] timely corrective action, [u3] because an unfixed report leaves [u3b] the risk wide open.

## Tell them apart on one report (tellapart)

```screen
strip off
# One billing system, __@ti1 four COSO components__
table Activity at Polar Medical Corp. | COSO component
- @a1 Analyze new app risks __@a1b before launch__ | __@a1c* Risk assessment__
- @a2 ERP generates and __@a2b emails daily report__ | __@a2c* Information & comm.__
- @a3 Manager reconciles report to __@a3b fix errors__ | __@a3c* Control activity__
- @a4 Internal audit checks __@a4b if reviews happened__ | __@a4c* Monitoring__
--- @sort
# Ask __@ti2 what the person is doing__
cards h=190
- @q1 ![clear] __@q1b* Ahead__ ;; Risk // assessment
- @q2 ![megaphone] __@q2b* Data__ ;; Information
- @q3 ![stamp] __@q3b* Errors__ ;; Control // activity
- @q4 ![magnifier] __@q4b* Controls__ ;; Monitoring
```

Here is how the exam tests all three together: using [ti1] one billing system across four COSO components. [a1] Management analyzes new app risks [a1b] before launch: [a1c] risk assessment. [a2] The ERP captures sales and [a2b] emails a daily billing report: [a2c] information and communication. [a3] The billing manager compares that report to shipments to [a3b] fix billing errors: [a3c] a control activity. [a4] Internal audit checks [a4b] whether the manager actually performed those reviews and reports gaps to the audit committee: [a4c] monitoring. [sort] Whenever a question feels close, ask [ti2] what the person is doing. [q1] Looking [q1b] ahead at risks or changes? Risk assessment. [q2] Capturing or moving [q2b] data? Information and communication. [q3] Preventing or fixing [q3b] errors? Control activity. [q4] Checking whether [q4b] controls work? Monitoring.

## Ownership and three COSO traps (effective)

```screen
# Who owns internal control __@ti1 inside COSO__?
table Party inside Polar Medical Corp. | COSO role
- @w1 __@w1b Management__ (led by CEO) | __@w1c* Designs, implements, and runs__ it
- @w2 __@w2b Board and audit committee__ | __@w2c Oversees__ internal control
- @w3 __@w3b Internal audit__ | Evaluates controls (__@w3c monitoring__)
- @w4 __@w4b All other personnel__ | Perform controls __@w4c daily__
--- @pof
# Trap one: __@ti2* points of focus__ are guidance
[left 38]
image checklist 1:1 w=460
[right]
big Three COSO layers
list numbers
- @l1 __@l1b 5 components__ ;; Required
- @l2 __@l2b 17 principles__ ;; Required if relevant
- @l3 __@l3b* Points of focus__ ;; Guidance, __@l3c=yellow not a checklist__
text @ok Skipping two that do not fit: // __@ok2* still effective__
--- @maj
# Trap two: __@ti3=yellow a major deficiency__ stops everything
[left 38]
image locked-files 1:1 w=460
[right]
big @mj __@mj2=yellow Major deficiency__ in monitoring
list
- (x@m1) @m1 Strong control activities __@m1b=yellow cannot offset__ // a major deficiency elsewhere
- (x@m2) @m2 Management __@m2b=yellow* cannot conclude__ // internal control is effective
- (v@m3) @m3 All five components must be // __@m3b* present, functioning, and together__
--- @ext
# Trap three: __@ti4=yellow the auditor__ is not a control
[left 38]
image notes-check 1:1 w=460
[right]
big @dup Bear Partners finds a __@dup2 $90,000__ duplicate bill
list
- (v@e1) @e1 Polar Medical Corp. corrects it: // __@e1b statements are fixed__
- (x@e2) @e2 External auditors are __@e2b=yellow* not part of COSO__
- (v@e3) @e3 Finding it reveals a __@e3b* control deficiency__
```

Before we wrap up, check who owns internal control [ti1] inside COSO, then dodge three traps. [w1] [w1b] Management, led by the CEO, [w1c] designs, implements, and maintains it. [w2] [w2b] The board and audit committee [w2c] oversee it. [w3] [w3b] Internal audit evaluates it as [w3c] monitoring. [w4] And [w4b] all other personnel perform controls [w4c] daily. [pof] Trap one: [ti2] points of focus. COSO has three layers: [l1] [l1b] five components, [l2] [l2b] 17 principles, [l3] and [l3b] points of focus. Points of focus are guidance, [l3c] never a rigid checklist. [ok] If Polar skips two that do not fit its business, controls are [ok2] still effective. [maj] Trap two: [ti3] a major deficiency. [mj] Suppose Polar has a [mj2] major deficiency in monitoring. [m1] Strong control activities [m1b] cannot offset a major deficiency elsewhere. [m2] Management [m2b] cannot conclude internal control is effective [m3] until all five components are [m3b] present, functioning, and operating together. [ext] Trap three: [ti4] the external auditor is not a control. [dup] Suppose Bear Partners catches a [dup2] $90,000 duplicate invoice before Polar issues its statements. [e1] Polar corrects the books, so [e1b] the statements are fixed. [e2] Can the controller say controls worked? No: external auditors are [e2b] never part of COSO. [e3] An error caught only by the auditor reveals a [e3b] control deficiency.

## The three forgotten parts (recap)

```screen
# The COSO components __@ti1 people forget__
recap
- @r1 :triangle-alert: Risk assessment | __@z1* Objectives, likelihood, fraud, and change__
- @r2 :umbrella: Four responses | __@z2* Accept, avoid, reduce, share__ (fidelity bond)
- @r3 :megaphone: Information | __@z3* Moves quality data__; IT locks are Principle 11
- @r4 :search-check: Monitoring | __@z4* Ongoing vs. separate__; scale to risk
- @r5 :check: Track fixes | Principle 17 reports gaps and __@z5* tracks fixes__
- @r6 :shield-check: Effective COSO | All 5 together; __@z6* auditor is not a control__
```

Let's put [ti1] the forgotten components on one screen. [r1] Risk assessment covers [z1] clear objectives, likelihood and impact, fraud, and significant change. [r2] Respond by choosing [z2] accept, avoid, reduce, or share, and remember a fidelity bond is share. [r3] Information and communication [z3] moves quality data; IT access rules belong in control activities, Principle 11. [r4] Monitoring combines [z4] ongoing and separate evaluations scaled to risk and change. [r5] Principle 17 communicates deficiencies and [z5] tracks fixes until resolved. [r6] And effective COSO needs all five components working together, points of focus are guidance, and the [z6] external auditor is never part of internal control.

## Where to go next (outro)

When the exam hands you a report, a new app, or a fidelity bond, ask what purpose it serves and the right COSO component snaps into focus. [links] The full COSO Framework chapter, practice questions, and simulations are free on cpabear.com. [next] Next, we step into the auditor's shoes and work from the top down: from entity-level controls, to significant accounts, to the exact controls worth testing. [date] See you there.
