---
number: 6.5
title: The process on paper, // and what staff do
subtitle: Reconciling walkthrough gaps and improving an AIS without breaking controls
bear: laptop
voice: Rob
spoken: shine
strip: Walkthrough | Classify | Limits | Improve
links: Enterprise and Accounting Information Systems: the chapter, practice questions, and a simulation
---

## What documentation says, and what staff do (hook)

```screen
# Real processes __@ti1 drift away from paper__
[left 38]
image review-talk 1:1 w=460
[right]
big Accounting Information System (AIS)
list plain
- @what Documentation shows how work // __@b1 is supposed to run__
- @drift Turnover and volume turn // __@b2* shortcuts into habits__
- @rec Reconciling compares actual steps // to __@b3 flowcharts, BPMN, and narratives__
--- @pan
# Inquiry alone __@ti2=yellow never proves the process__
[left 38]
image exhibits 1:1 w=460
[right]
big @p0 Panda Industries, AIS credit block
list
- (x@p1) Ask the credit manager ;; Still __@p1b=yellow inquiry__
- (x@p2) Read the narrative ;; Paper you __@p2b are testing__
- (x@p3) Get a signed statement ;; Still __@p3b=yellow written inquiry__
- (v@p4) @p4 __@p4+0.2* Trace a real over-limit order__ // and inspect its __@p4b ERP approval__
```

Every [what] accounting information system, or AIS, relies on [rec] [b3] flowcharts, BPMN diagrams, and narratives showing how work [b1] is supposed to run. [drift] Over time, [ti1] real work drifts away from paper as people leave, volume grows, systems change, and [b2] informal shortcuts turn into daily habits. Reconciling an AIS compares the actual sequence of steps, documents, and tools against what the documentation claims. [pan] One rule governs every walkthrough: [ti2] inquiry alone never proves what happens, because staff describe how things should work. [p0] Suppose Panda Industries' supervisor says the ERP blocks over-limit sales orders until the credit manager approves them. [p1] Asking the credit manager [p1b] is still inquiry. [p2] Reading the narrative just checks [p2b] the paper you are reconciling. [p3] Even a signed statement is [p3b] written inquiry. [p4] Instead, trace a real over-limit order through the system and inspect its [p4b] ERP approval. [title] In this video, we'll cover [walkthrough] scoping a walkthrough, [classify] classifying four types of gaps, [limits] compensating controls and process mining, [improve] picking AIS improvements, [benefits] counting full benefits, and [controls] keeping controls intact afterward.

## Running a complete walkthrough (walkthrough)

```screen
strip 1
# Trace one transaction down __@ti1 every significant path__
[left 38]
image three-gates 1:1 w=460
[right]
big @po Polar Inc.: pick __@pick2* one invoice per path__
list numbers
- @w1 Under $10,000 ;; ERP __@w1b automatic three-way match__
- @w2 $10,000 or more ;; Match + __@w2b AP manager ERP approval__
- @w3 Services (no PO) ;; Dept. head __@w3b approves by email__
--- @tab
strip done 1 @t4 Record matches too
# Build a __@ti2 complete reconciliation table__
[left 38]
image checklist 1:1 w=460
[right]
list numbers
- @t1 Compare steps ;; Documented vs. observed __@t1b + evidence__
- @t2 Ask the cause ;; Never guess why staff __@t2b changed it__
- @t3 Classify & assign ;; Risk, category, fix, __@t3b and owner__
- @t4 __@t4+0.2* Record matches too__ ;; Panda Industries __@t4b payroll check__
```

How do you pick transactions for a walkthrough? [po] At Polar Inc., accounts payable invoices travel three different paths, so tracing only the largest invoice misses the small path and the risky email path. [w1] Invoices under $10,000 clear an [w1b] automatic three-way match. [w2] Invoices of $10,000 or more also need [w2b] manager approval in the ERP. [w3] Service invoices have no purchase order and are [w3b] approved by email. Trace [pick2] one real invoice down [ti1] every significant path, inspecting screens, approvals, and logs at every stop. [tab] Record your work in a [ti2] reconciliation table. [t1] Pair each documented step with what you observed [t1b] and the evidence inspected. [t2] Ask staff why a step differs; never guess [t2b] the cause. [t3] Note the risk, classify the gap, and assign a fix [t3b] with an owner. [t4] Record agreements too, like Panda Industries' monthly [t4b] payroll clearing reconciliation that ran exactly as written. Omitting matches makes a verified step look unchecked.

## Four ways to classify a gap (classify)

```screen
strip 2
# __@ti1 Two questions__ sort every walkthrough difference
stairs
- @q1 Does it affect // a control? | @q1n No > __@q1r* Inefficiency__
- @q2 Is the risk // left uncovered? | @q2n No > __@q2r* Outdated docs__
- @q3 Would the doc // control work? | @q3n No > __@q3r* Control gap__
- @q4 (end) __@q4r* Operating // deviation__
--- @four
# __@ti2 Four real walkthrough findings__, classified
cards h=180
- @f1 ![filing-pile] __@f1+0.2 Inefficiency__ ;; Polar Inc. prints __@f1b ERP // approvals__ nobody uses
- @f2 ![stamp] __@f2+0.2 Outdated docs__ ;; Bear Co. scans slips // into __@f2b ERP, not paper__
- @f3 ![no-review] __@f3+0.2 Control gap__ ;; Panda Industries payroll // role __@f3b=yellow can add staff__
- @f4 ![open-gate] __@f4+0.2 Deviation__ ;; Grizzly Inc. skipped // __@f4b $25,000 approval__
--- @both
strip done 2 @b4 Both at once
# One difference can be __@ti3 both a deviation and a gap__
buckets h=190
- @b1 ![letter] Operating deviation
  - Kodiak Corp. controller approves // __@b1b $50,000+ entries by email__
  - Sound ERP control // __@b1c not performed in system__
- @b2 ![zero-trust-keycard] Control gap (design)
  - Senior accountant posts using // __@b2b=yellow* an ERP role override__
  - System lets entries post with // __@b4=yellow no approval at all__
```

[ti1] Two core questions sort every difference into four categories. [q1] First, does it affect a control that prevents or detects error or fraud? [q1n] If not, it's an [q1r] inefficiency to eliminate. [q2] Second, is risk left uncovered? [q2n] If the process changed for a good reason and a new control covers the risk, it's [q2r] outdated documentation: update it and test the new control. [q3] If risk is uncovered, would the documented control work if followed? [q3n] If it was never designed, never set up, or fails even when performed perfectly, it's a [q3r] control gap in design. [q4] If a sound control was skipped, it's an [q4r] operating deviation. [four] See all [ti2] four in practice. [f1] Polar Inc. clerks print [f1b] unread ERP approval screens: inefficiency, so stop printing. [f2] Bear Co. scans packing slips into the [f2b] ERP to block payment instead of paper reports: outdated documentation, so update the narrative and test the block. [f3] Panda Industries' payroll clerk [f3b] can add employees in the ERP even though HR added every hire: unused access is still a design control gap, just like a supervisor reviewing only department payroll totals who could never spot a ghost employee. [f4] And Grizzly's buyer skipped a [f4b] $25,000 purchase-order approval while her manager traveled: a deviation. [both] Watch out: one practice can be [ti3] both. [b1] At Kodiak Corp., the controller approves [b1b] journal entries over $50,000 by email while traveling, a deviation because approval [b1c] isn't recorded in the ERP. [b2] Then the senior accountant posts using [b2b] an ERP override, a design gap that lets entries post with [b4] no approval at all.

## Compensating controls and testing limits (limits)

```screen
strip 3
# A __@ti1 compensating control__ lowers risk, never erases the gap
[left 38]
image shield 1:1 w=450
[right]
big @c0 Kodiak Corp.: cash clerk issues credit memos
list tight
- (v@c1) @c1 Credit manager checks __@c1b* every memo weekly__
- (x@c2) @c2 Clerk initials memos: __@c2b=yellow not independent__
- (x@c3) @c3 Monthly sales vs. budget: __@c3b=yellow too coarse__
- @c4 Still report gap & __@c4b remove clerk access__
--- @lim
# A walkthrough shows __@ti2 implementation__, not the whole year
[left 38]
image audit 1:1 w=450
[right]
table Walkthrough finding | What it proves & next step
- @l1 1 clean $40,000 PO // (of 600, Bear Co.) | __@l1b* Implemented__ only; // test __@l1c period sample__ or ERP + IT
- @l2 1 skipped $32,000 PO // (Grizzly Inc.) | Failed __@l2b=yellow* at least once__; // test __@l2c how often__ over period
--- @pm
strip done 3 @pm4 Every log event
# __@ti3 Process mining__ extends the walkthrough to 100% of logs
[left 36]
image siem-log-radar 1:1 w=420
[right]
code ERP event log (3 fields)
- @pm1 case_id | activity | time     | user
- @pm2 INV-408 | Entered  | 09:12:04 | clk04
- @pm3 (hl@pm3) INV-408 | Paid     | 09:18:22 | clk04
list plain
- @pm4 __@pm4+0.2* Conformance checking__ flags every bypass
- @pm5 Blind to __@pm5b=yellow spreadsheets, emails, and why__
```

Before rating a gap's severity, check for a [ti1] compensating control, usually a detective check later in the process. [c0] Suppose Kodiak Corp.'s cash receipts clerk can also issue credit memos to hide a stolen check. A compensating control must cover the same risk, be independent, and be precise and frequent enough. [c1] The credit manager reviewing [c1b] every credit memo against support weekly passes all three. [c2] Clerk initials are [c2b] not independent. [c3] Comparing monthly sales to budget is [c3b] far too coarse. [c4] Even with a strong review, you still report the gap and [c4b] remove the clerk's rights. [lim] Next, know walkthrough limits. [l1] Tracing one approved $40,000 purchase order out of 600 at Bear Co. proves [ti2] [l1b] implementation only, not year-long operation; that takes a [l1c] period sample or testing the ERP block plus IT general controls. [l2] Finding one skipped order at Grizzly proves failure [l2b] at least once, so you test [l2c] how often it occurred. [pm] [ti3] Process mining checks every ERP transaction using its event log. [pm1] Every event needs three core fields: case ID, activity, and timestamp, plus user ID. [pm2] Discovery maps every path, [pm3] and [pm4] conformance checking counts every violation across the year, like an invoice entered and paid by the same user. [pm5] Because logs miss [pm5b] side spreadsheets, emails, and why staff skip steps, pair process mining with the walkthrough.

## Choosing the right AIS improvement (improve)

```screen
strip 4
# Improve an AIS __@ti1 in the right order__
stairs
- @s1 Does the step // add value? | @s1n No > __@s1r* Eliminate first__
- @s2 No native ERP // feature exists? | @s2n No > __@s2r* Configure ERP__
- @s3 Rule-based and // stable screens? | @s3n No > Keep judgment
- @s4 (end) Good fit // for __@s4r* RPA__
- @s5 (note) Next: outsource
--- @rpa
# When __@ti2 robotic process automation (RPA)__ fits, and fails
buckets h=190
- @r1 ![robot-test] Good fit for RPA
  - Copying daily rates from a // __@r1b carrier site with no interface__
  - Matching 3,000 routine // invoices on __@r1c* stable screens__
- @r2 ![no-review] Poor fit for RPA
  - Credit-loss estimates or // __@r2b=yellow negotiations (judgment)__
  - Monthly screen changes or // __@r2c=yellow native ERP features__
--- @out
# Outsourcing moves work, __@ti3=yellow never responsibility__
[left 38]
image soc-trust-boundary 1:1 w=450
[right]
big @o0 Polar Inc. payroll at Kingfisher Industries
list tight
- (v@o1) @o1 Obtain a __@o1b* SOC 1 Type 2__ report ;; Financial controls __@o1c over a period__
- (v@o2) @o2 Perform __@o2b* user controls (CUECs)__ ;; Review __@o2c pay-rate & bank changes__
- (x@o3) @o3 Skipping reviews = __@o3b=yellow Polar Inc.'s own gap__
```

Once gaps are clear, [ti1] improve the AIS in order. [s1] First, does the step add value or control? [s1n] If not, [s1r] eliminate it before automating anything, like Kodiak Corp.'s unread 40-page weekly aging report. [s2] Second, can the ERP already do it natively, like automatic three-way matching? [s2n] If so, [s2r] configure the ERP to keep the control and audit trail in the system of record. [s3] Third, is the task high-volume, rule-based, and on stable screens? [s3n] If it needs judgment, keep it with people. [s4] Otherwise, it fits [s4r] robotic process automation, or RPA. [s5] Beyond that sit outsourcing and system replacement. [rpa] Sharpen the line for [ti2] RPA. [r1] Bots excel at copying daily rates from a [r1b] carrier portal with no interface, or matching 3,000 routine invoices on [r1c] stable screens. [r2] They fail on [r2b] judgment like credit-loss estimates or negotiations, on screens changing every month, or [r2c] when your ERP does it natively. [out] What about outsourcing? [o0] Polar Inc. outsources payroll to Kingfisher Industries, moving the work [ti3] but never the accountability. [o1] Polar needs a [o1b] SOC 1 Type 2 report testing financial reporting controls [o1c] over a period, not a Type 1 or SOC 2 report. [o2] Polar must also perform the [o2b] complementary user entity controls, or {CUECs|C U E C's}, such as reviewing [o2c] pay-rate and bank-change reports. [o3] Skipping them creates [o3b] Polar's own control gap.

## Counting every benefit, not just hours (benefits)

```screen
strip 4
# __@ti1 Early-payment discounts__ can dwarf saved clerk hours
bridge h=390 $
- @g1 (start) Discounts // (75% of $7.2M) | ((@g1a 108,000))
- @g2 green Clerk time // (200 hrs) | ((@g2a +8,000))
- @g3 gray Annual // module fee | ((@g3a -9,000))
- @g4 (total) Net annual // benefit | ((@g4a 107,000))
text @g5 Grizzly Inc. ERP workflow: $600k/mo on __@g5b 2/10, net 30__, cuts approval under 10 days
--- @net
# Counted on clerk hours alone, __@ti2=yellow it looked like a loss__
[left 38]
image scale 1:1 w=450
[right]
table Grizzly Inc. workflow | 3-yr net (less $25k)
- @n1 With discounts ($107k/yr) | ((@n2b $296,000))
- @n3 Clerk hours only (-$1k/yr) | __@n4b=yellow* ($28,000) loss__
text @n5 Count every measurable benefit that __@n5b follows from the change__, __@n5c across all options__
```

When comparing system improvements, don't stop at clerk wages. Faster workflows capture [ti1] early-payment discounts and eliminate duplicate or late fees. [g5] Grizzly Inc. buys $600,000 a month on [g5b] 2/10, net 30 terms, yet 18-day approvals capture zero discounts. An ERP workflow lets Grizzly pay 75% within 10 days. [g1] On $7.2 million a year, 75% times 2% earns [g1a] $108,000 in discounts. [g2] Add 200 saved clerk hours at $40, or [g2a] $8,000, [g3] less the [g3a] $9,000 annual fee, [g4] for [g4a] $107,000 a year. [net] Over three years, [n1] three times $107,000 minus the $25,000 setup cost nets [n2b] $296,000. [n3] Counted on clerk hours alone, $8,000 minus $9,000 times three minus setup looks like a [ti2] [n4b] $28,000 loss. [n5] Always count every measurable benefit that [n5b] follows from the change [n5c] across all options, and count saved hours as cash only when labor cost truly disappears.

## Hard stops, soft stops, and new controls (controls)

```screen
strip 4
# __@ti1 Hard blocks__ vs. __@ti2 soft warnings__ in the ERP
buckets h=190
- @h1 ![firewall-shield-wall] Blocking (hard stop)
  - Halts entry until __@h1a condition is met__
  - Needs change control over __@h1c settings__
  - __@h1b=yellow* Remove clerk overrides__
- @h2 ![clear] Warning (soft stop)
  - Alerts user, but lets them post
  - Fits __@h2b legitimate exceptions__ (Bear Co.)
  - Needs __@h2c* logged overrides + review__
--- @mat
strip done 4 @m4 Match safeguards
# Every improvement shifts risk and __@ti3 needs matching controls__
table tight AIS change | New risk | Required safeguard
- @m1 Configure ERP | Altered rule or override | __@m1b* Change control__ + split roles
- @m2 Add RPA bot | Shared ID, screen drift | __@m2b* Least-privilege bot ID__, // vault, __@m2c rule control & monitoring__
- @m3 Outsource | Third-party reliance | __@m3b* SOC 1 Type 2__ + perform CUECs
- @m4 New system | Migration data loss | __@m4b* Conversion totals__ + review later
```

Finally, keep improvements from breaking controls. In the ERP, choose between a [ti1] hard block and a [ti2] soft warning. [h1] A blocking control stops invalid transactions until [h1a] requirements are met. It needs change management over its [h1c] configuration settings and [h1b] zero clerk overrides, because an overridable block is just an unmonitored warning. [h2] A warning lets users acknowledge an alert and proceed, fitting [h2b] legitimate exceptions like Bear Co. receiving two genuine same-day vendor invoices for the same amount. Warnings work only if overrides are [h2c] logged and independently reviewed. [mat] Every improvement shifts risk and [ti3] needs matching safeguards. [m1] ERP setup needs [m1b] change control over tolerances and segregated roles. [m2] RPA needs a [m2b] dedicated least-privilege bot ID with vaulted credentials, never borrowing a supervisor's login, plus [m2c] rule change control and daily monitoring so a changed screen doesn't quietly break postings. [m3] Outsourcing needs a [m3b] SOC 1 Type 2 report and performed {CUECs|C U E C's}. [m4] And replacing a system needs [m4b] conversion totals and a post-implementation review.

## Everything on one screen (recap)

```screen
strip off
# Walkthrough gaps and AIS improvements, in order
recap
- @r1 :footprints: Walkthrough scope | @r1b Trace __@z1* every path__ with real evidence
- @r2 :scale: Classify gaps | @r2b __@z2* Inefficiency__, docs, control gap, or deviation
- @r3 :shield-check: Compensate & mine | @r3b __@z3* Lower risk__ only; mining checks 100% of logs
- @r4 :trash-2: Improvement order | @r4b __@z4* Eliminate__, configure ERP, RPA, or outsource
- @r5 :dollar-sign: Count all benefits | @r5b Include __@z5* early-payment discounts__ with hours
- @r6 :lock: Protect new flow | @r6b __@z6* Override reviews__, bot IDs, SOC 1 + CUECs
```

Here it is on one screen. [r1] Trace real transactions down [r1b] [z1] every significant path with real evidence, recording agreements alongside differences. [r2] Sort every finding into [r2b] [z2] an inefficiency, outdated documentation, a design control gap, or an operating deviation. [r3] Check whether an independent, precise compensating control [r3b] [z3] lowers severity without erasing the gap, and pair walkthroughs with process mining. [r4] Improve in order: [r4b] [z4] eliminate waste first, configure your ERP next, and save RPA for stable, rule-based work. [r5] Count every measurable gain, including [r5b] [z5] early-payment discounts. [r6] And build matching safeguards into every change: [r6b] [z6] override reviews, dedicated least-privilege bot IDs, and SOC 1 Type 2 reports with user controls.

## Where to go next (outro)

Good process work closes control gaps and cuts wasted effort together. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on enterprise and accounting information systems. [next] That wraps up business processes. Next, we start laws and frameworks with HIPAA and who can see a patient's record. [date] See you there.
