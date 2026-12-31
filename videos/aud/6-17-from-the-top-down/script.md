---
number: 6.17
title: From the top down
subtitle: Entity-level controls, significant accounts, and what to test
bear: textbook
voice: Rob
spoken: shine
strip: Statements | Entity-level | Accounts | Walkthrough | Test
links: COSO Framework and Reporting on Internal Control: the chapters, practice questions, and simulations
---

## Start at the top, not the bottom (hook)

```screen
# Do not start __@ti1 at the bottom__
[left 38]
image top-down-control-funnel 1:1 w=460
[right]
big @td __@td2* Top-down, risk-based approach__
list plain
- @as Required by __@as2* PCAOB AS 2201__ // for __@sox* SOX Section 404__ audits
- @no You do __@no2=yellow not test every control__
- @nr Narrow from company-wide risks // down to __@nr2* controls that matter__
--- @why
# Why __@ti2 top-down__ beats bottom-up
buckets h=180
- @b1 ![no-review] __@b1b=yellow Bottom-up testing__
  - @u1 Wastes hours on // __@u1b petty cash__ and small tabs
  - @u2 Can miss __@u2b pervasive risks__ // at the financial close
- @b2 ![shield] __@b2b* Top-down approach__
  - @t1 Evaluates __@t1b tone and oversight__ first
  - @t2 Focuses testing on // __@t2b material misstatements__
--- @pub
# Public issuers: __@ti3* SOX Section 404__
[left 38]
image pcaob-board 1:1 w=460
[right]
list plain
- @p1 Accelerated filers need an integrated // audit of __@p1b* ICFR__ under __@p1c PCAOB AS 2201__
- @p2 Internal Control over Financial Reporting // uses the __@p2b COSO__ framework
--- @prv
# Private companies: __@ti4* AICPA GAAS__
[left 38]
image audit 1:1 w=460
[right]
list plain
- @pr1 Optional integrated audits // under __@pr1b* AICPA__ standards
- @pr2 Same __@pr2b COSO__ risk-assessment logic // on every financial audit
```

A large public company can document 400 or 500 internal controls. [td] Under [as] [as2] PCAOB AS 2201 for [sox] Sarbanes-Oxley, or SOX, Section 404 audits, an auditor does [ti1] not start at the bottom testing every rubber stamp. You use a [td2] top-down, risk-based approach. [no] You do [no2] not test every control; [nr] you narrow from company-wide risks down to [nr2] the controls that matter. [why] See why [ti2] top-down beats bottom-up. [b1] [b1b] Bottom-up testing [u1] burns hours on [u1b] petty cash receipts [u2] while missing [u2b] pervasive risks at the financial close. [b2] A [b2b] top-down approach [t1] checks [t1b] tone and oversight first, [t2] then aims testing straight at [t2b] material misstatements. [pub] Where does it apply? First, [ti3] SOX Section 404 for public issuers. [p1] Accelerated filers require an integrated audit of internal control over financial reporting, or [p1b] ICFR, under [p1c] PCAOB AS 2201, [p2] evaluated against the [p2b] COSO framework. [prv] Second, [ti4] AICPA GAAS for private companies: [pr1] optional integrated audits under [pr1b] AICPA rules, such as for regulated banks, [pr2] plus the same [pr2b] COSO risk-assessment logic on every single financial statement audit. [title] In this video, we'll audit one company through [funnel] five top-down levels, [elc] entity-level controls, [env] the COSO control environment, [accounts] significant accounts and assertions, [walk] walkthroughs, and [select] risk-based testing and precision.

## Five levels from top to bottom (funnel)

```screen
# Meet __@ti1 Panda Supply Inc.__
[left 38]
image warehouse 1:1 w=460
[right]
big Panda Supply Inc.
list plain
- @rev __@rev2 $80,000,000__ kitchen-equipment seller
- @fil Large accelerated filer: __@fil2 SOX 404(b)__
- @mat Year 2 materiality: __@mat2 $800,000__
- @ctl __@ctl2 380 controls__ across 12 sites, // audited by __@aud Bear Partners LLP__
--- @fnl
strip 1
# Narrow __@ti2 380 controls__ down to __@ti2b 35__
svg h=450
<g data-at="l1"><path d="M40 4H1540L1518 80H62Z" fill="var(--track)" /><text x="790" y="55" text-anchor="middle" hl="l1b">1. Financial statement level</text></g>
<g data-at="l2"><path d="M145 94H1435L1413 170H167Z" fill="var(--track)" /><text x="790" y="145" text-anchor="middle" hl="l2b">2. Entity-level controls</text></g>
<g data-at="l3"><path d="M250 184H1330L1308 260H272Z" fill="var(--track)" /><text x="790" y="235" text-anchor="middle" hl="l3b">3. Significant accounts and assertions</text></g>
<g data-at="l4"><path d="M355 274H1225L1203 350H377Z" fill="var(--track)" /><text x="790" y="325" text-anchor="middle" hl="l4b">4. Likely sources of misstatement</text></g>
<g data-at="l5"><path d="M510 364H1070L1048 440H532Z" fill="var(--tint)" /><text x="790" y="415" text-anchor="middle" font-weight="500" hl="l5b*">5. Controls to test (35)</text></g>
--- @stp1
# Step one: begin at __@ti3 the financial statement level__
strip done 1 @stp1 Overall risks
[left 38]
image books-close 1:1 w=460
[right]
list plain
- @ov1 Understand __@ov1b overall risks__ to ICFR
- @ov2 Weigh industry pressure, // __@ov2b fraud risk__, and leadership
- @ov3 Shapes every decision __@ov3b further down__
```

Meet [ti1] Panda Supply Inc. [rev] It sells [rev2] $80 million of commercial kitchen equipment a year. [fil] As a large accelerated filer under [fil2] SOX 404(b), it needs an integrated audit. [mat] Year 2 materiality is [mat2] $800,000, [ctl] and management has [ctl2] 380 documented controls across 12 sites, audited by [aud] Bear Partners. [fnl] Watch how the top-down funnel narrows [ti2] 380 controls down to [ti2b] 35 key controls. [l1] Level one: [l1b] the financial statement level. [l2] Level two: [l2b] entity-level controls. [l3] Level three: [l3b] significant accounts and relevant assertions. [l4] Level four: [l4b] likely sources of misstatement. [l5] Level five: [l5b] the 35 controls we actually test. [stp1] Step one begins at [ti3] the financial statement level. [ov1] Before touching any single account, Bear Partners understands [ov1b] overall risks to ICFR, [ov2] weighing industry pressure, [ov2b] fraud risk, and leadership. [ov3] Everything learned here shapes every step [ov3b] further down the funnel.

## Entity-level controls come first (elc)

```screen
strip 2
# Two levels of __@ti1 internal control__
buckets h=180
- @e1 ![cabinet-guard] __@e1b* Entity-level controls__
  - @u1 Pervasive across __@u1b the whole company__
  - @u2 Shape how reliably // __@u2b other controls__ operate
- @e2 ![stamp] __@e2b* Transaction-level controls__
  - @t1 Operate inside __@t1b one business process__
  - @t2 Three-way match, // __@t2b credit approval__, counts
--- @el1
# PCAOB AS 2201: __@ti2 governance and risk__
cards h=190
- @g1 ![boss] __@g1b Control environment__ ;; Tone at the top and // board oversight
- @g2 ![shield] __@g2b Override controls__ ;; Checks on executive // journal entries
- @g3 ![clear] __@g3b Risk assessment__ ;; How management // spots new risks
--- @el2
# Entity-level controls: __@ti3 close and monitoring__
cards h=190
- @m1 ![books-close] __@m1b* Period-end close__ ;; Always evaluated; // touches every account
- @m2 ![servers] __@m2b Centralized IT__ ;; Shared services and // system controls
- @m3 ![audit] __@m3b Monitoring__ ;; Internal audit and // operations reviews
--- @trp
# Exam check: __@ti4 which one__ is entity-level?
table Control at Panda Supply Inc. | Control level
- @k1 Controls over __@k1b period-end financial reporting__ | __@k1c* Entity-level__
- @k2 Matching invoices to purchase orders and receipts | __@k2b Transaction-level__
- @k3 Approving customer credit before shipping | __@k3b Transaction-level__
- @k4 Comparing physical counts to perpetual inventory | __@k4b Transaction-level__
--- @prec
# How entity-level controls __@ti5 change your testing__
strip done 2 @prec Precision checked
list numbers
- @p1 __@p1b Indirect__ (tone at the top) ;; Shapes risk; __@p1c=yellow cannot replace__ process tests
- @p2 __@p2b Monitoring__ (variance reviews) ;; Can __@p2c narrow__ process-level testing
- @p3 __@p3b* Direct and precise__ (at materiality) ;; Can __@p3c* catch misstatements__ on its own
```

Step two evaluates entity-level controls. First, separate [ti1] two levels of control. [e1] [e1b] Entity-level controls are [u1] pervasive across [u1b] the whole company [u2] and shape how reliably [u2b] every other control works. [e2] [e2b] Transaction-level controls [t1] sit inside [t1b] one business process, [t2] like a three-way match, [t2b] customer credit check, or warehouse count. [el1] PCAOB AS 2201 highlights key entity-level controls. First, [ti2] governance and risk: [g1] [g1b] the control environment, [g2] controls over [g2b] management override, [g3] and the company's [g3b] risk assessment process. [el2] Second, [ti3] close and monitoring: [m1] controls over the [m1b] period-end financial reporting process, always evaluated because the close affects every account; [m2] [m2b] centralized IT and shared services; [m3] and [m3b] monitoring controls like internal audit. [trp] Try a classic exam check: [ti4] which one is entity-level? [k1] Controls over [k1b] period-end financial reporting are [k1c] entity-level. [k2] A three-way match is [k2b] transaction-level. [k3] Credit approval is [k3b] transaction-level. [k4] Physical count comparisons are [k4b] transaction-level. [prec] How much do entity-level controls [ti5] change your process testing? Precision decides. [p1] [p1b] Indirect controls like tone at the top shape risk, but [p1c] never replace process tests. [p2] [p2b] Monitoring controls can [p2c] narrow process testing if tight enough. [p3] Only [p3b] direct, precise entity-level controls operating at materiality can [p3c] catch material misstatements on their own.

## The COSO control environment (env)

```screen
# Why the __@ti1* control environment__ sits on top
[left 38]
image boss 1:1 w=460
[right]
big @ce __@ce2* Tone at the top__
small Committee of Sponsoring Organizations (COSO)
list plain
- @fn Foundation for __@fn2 all five COSO components__
- @wk Strong checklists __@wk2=yellow will not survive__ // leaders who ignore them
--- @p13
# COSO Principles 1 to 3: __@ti2 ethics, board, authority__
list numbers
- @c1 __@c1b* Integrity and ethics__ ;; Leaders model and enforce conduct rules
- @c2 __@c2b* Independent board__ ;; Audit committee oversees internal control
- @c3 __@c3b* Clear authority__ ;; Structures and reporting lines match duties
--- @p45
# Principles 4 and 5: __@ti3 competence and accountability__
[left 38]
image staff-class 1:1 w=460
[right]
list plain
- @c4 Principle 4: attract, develop, // and retain __@c4b* competent people__
- @c5 Principle 5: hold staff __@c5b* accountable__ // through reviews, pay, and discipline
- @ev Rating controls in annual bonuses // supports __@ev2* Principle 5__
--- @wkac
# What if __@ti4=yellow the audit committee__ is ineffective?
[left 38]
image board 1:1 w=460
[right]
list
- (!@a1) @a1 Strong indicator of // a __@a1b=yellow* material weakness__
- (v@a2) @a2 Under PCAOB rules, communicate // __@a2b* in writing__ to the __@a2c* full board__
- (x@a3) @a3 Do __@a3b=yellow not__ send it only to the CFO // or to the audit committee itself
```

At the heart of entity-level controls sits the COSO [ti1] control environment, [ce] known as [ce2] tone at the top. [fn] In the Committee of Sponsoring Organizations, or COSO, framework, it is the foundation for [fn2] all five components. [wk] Even neat process controls [wk2] break down under leaders who wave them aside. [p13] Five COSO principles build this foundation. First come [ti2] ethics, board, and authority. [c1] Principle 1: [c1b] integrity and ethical values. [c2] Principle 2: an [c2b] independent board and audit committee overseeing internal control. [c3] Principle 3: [c3b] clear structures, reporting lines, and approval authority. [p45] Next come [ti3] competence and accountability. [c4] Principle 4 commits to attracting and keeping [c4b] competent people. [c5] Principle 5 holds individuals [c5b] accountable through performance reviews, incentives, and discipline. [ev] When Panda ties part of each manager's bonus to control ratings, that supports [ev2] Principle 5. [wkac] Watch one critical PCAOB rule: what if [ti4] the audit committee's oversight is ineffective? [a1] That is a strong indicator of a [a1b] material weakness. [a2] Because the finding involves the committee itself, Bear Partners communicates it [a2b] in writing directly to the [a2c] full board of directors, [a3] [a3b] not to the CFO or just back to the committee.

## Significant accounts and assertions (accounts)

```screen
strip 3
# What makes an account __@ti1* significant__?
stairs
- @q1 Reasonable possibility // of __@q1b misstatement__? | @q1n No > Skip account
- @q2 Could the effect // be __@q2b material__? | @q2n No > Skip account
- @q3 (end) __@q3b* Significant account__
--- @inh
# Judge accounts on __@ti2* inherent risk__
[left 38]
image magnifier 1:1 w=460
[right]
list
- (v@in1) @in1 Evaluate __@in1b* before__ subtracting // the effect of controls
- (x@in2) @in2 Strong controls __@in2b=yellow never disqualify__ // a significant account
--- @tbl
# Picking accounts at __@ti3 Panda Supply Inc.__
table Account (Materiality: $800,000) | Balance | Significant?
- @r1 Revenue | $80,000,000 | __@r1b* Yes__ (Occurrence, Cutoff)
- @r2 Inventory | $14,000,000 | __@r2b* Yes__ (Existence, Valuation)
- @r3 Accrued liabilities | $180,000 | __@r3b* Yes__ (__@r3c* Completeness__)
- @r4 Prepaid insurance | $90,000 | __@r4b=yellow No__ (Remote risk)
--- @sml
# Why __@ti4 $180,000__ beats $800,000 materiality
stack max=800000 Accrued liabilities exposure
- @bk green 180000 $180,000 ;; Recorded balance
- @un (hatch) 620000 __@un2=yellow* Unrecorded bills can exceed $800,000__
text @cp Recorded balance caps __@cp2 overstatement__, // __@cp3=yellow* never understatement__
--- @ass
# Test only the __@ti5* relevant assertions__
strip done 3 @ass Accounts picked
[left 38]
image notes-check 1:1 w=460
[right]
list plain
- @a1 Every significant account has // specific __@a1b* relevant assertions__
- @a2 Relevance means a __@a2b reasonable possibility__ // of material misstatement
- @a3 Focus controls on __@a3b what can go wrong__, // not every assertion blindly
```

Step three identifies [ti1] significant accounts, disclosures, and their relevant assertions. [q1] First, is there a reasonable possibility, meaning more than remote, of [q1b] misstatement? [q1n] If remote, skip it. [q2] Second, could the misstatement be [q2b] material, alone or combined? [q2n] If not, skip it. [q3] Yes to both makes it a [q3b] significant account. [inh] Always judge on [ti2] inherent risk. [in1] Evaluate every account [in1b] before considering the effect of internal controls, [in2] because strong controls [in2b] never remove an account from your significant list. [tbl] Apply that test to [ti3] Panda Supply Inc., with $800,000 materiality. [r1] Revenue at $80 million: [r1b] yes, significant, for occurrence and cutoff. [r2] Inventory at $14 million: [r2b] yes, significant, for existence and valuation. [r3] Accrued liabilities at just $180,000: [r3b] yes, still significant for [r3c] completeness. [r4] Prepaid insurance at $90,000: [r4b] no, remote risk. [sml] Why does a [ti4] $180,000 liability beat $800,000 materiality? [bk] The recorded balance is $180,000, [un] but [un2] unrecorded liabilities can easily exceed $800,000. [cp] Remember: a recorded balance caps [cp2] overstatement, [cp3] never understatement. [ass] Even inside a significant account, test only [ti5] relevant assertions. [a1] Identify the specific [a1b] assertions with [a2] a [a2b] reasonable possibility of material misstatement, [a3] focusing controls straight on [a3b] what can genuinely go wrong rather than testing every assertion blindly.

## Walkthroughs find what could go wrong (walk)

```screen
strip 4
# Step four: perform __@ti1* a walkthrough__
svg h=350
<trail y="172" stops="w1 180, w2 580, w3 980, w4 1380" />
<g data-at="w1"><icon name="clipboard-list" x="180" y="66" size="64" /><text x="180" y="244" text-anchor="middle" hl="w1b">Order</text><text class="ax" x="180" y="294" text-anchor="middle">Sales entry</text></g>
<g data-at="w2"><icon name="truck" x="580" y="66" size="64" /><text x="580" y="244" text-anchor="middle" hl="w2b">Ship</text><text class="ax" x="580" y="294" text-anchor="middle">Dock log</text></g>
<g data-at="w3"><icon name="receipt-text" x="980" y="66" size="64" /><text x="980" y="244" text-anchor="middle" hl="w3b">Bill</text><text class="ax" x="980" y="294" text-anchor="middle">Invoice</text></g>
<g data-at="w4"><icon name="book-open" x="1380" y="66" size="64" /><text x="1380" y="244" text-anchor="middle" hl="w4b">Record</text><text class="ax" x="1380" y="294" text-anchor="middle">General ledger</text></g>
--- @how
# Use the __@ti2 same documents and IT__ as staff
[left 38]
image shipping-log 1:1 w=460
[right]
list
- (v@h1) @h1 Follow one transaction from // __@h1b initiation through recording__
- (v@h2) @h2 Combine inquiry with // __@h2b* observation and inspection__
- (x@h3) @h3 Inquiry alone is // __@h3b=yellow* never enough__
--- @what
# What a walkthrough __@ti3 tells you__
cards h=200
- @k1 ![clear] __@k1b Misstatement points__ ;; Where errors could // enter the books
- @k2 ![checklist] __@k2b Control design__ ;; Would the control // stop or catch it?
- @k3 ![stamp] __@k3b* Implementation__ ;; Is it placed in // operation today?
--- @und
# Understanding vs. __@ti4* operating effectiveness__
strip done 4 @und Risks mapped
table Audit step | When it is required
- @u1 __@u1b* Design and implementation__ | __@u1c* Every audit__ (GAAS and PCAOB), // even fully substantive
- @u2 __@u2b* Operating effectiveness__ | To __@u2c rely on controls__, when substantive // alone fails, or in an __@u2d* ICFR audit__
```

Step four finds likely sources of misstatement by performing [ti1] a walkthrough. Follow one Panda Supply Inc. kitchen-equipment sale end to end: [w1] [w1b] order entry, [w2] [w2b] warehouse shipping dock, [w3] [w3b] automated invoicing, [w4] and [w4b] general ledger posting. [how] How do you run it right? [h1] Trace from [h1b] initiation through recording using [ti2] the same documents and IT systems staff use. [h2] Combine inquiry with [h2b] observation and inspection. [h3] On the exam, inquiry alone is [h3b] never enough. [what] Watch what a walkthrough [ti3] tells you. [k1] [k1b] Likely misstatement points, what could go wrong. [k2] [k2b] Control design: would it stop or catch an error? [k3] And [k3b] implementation, placed in operation: is someone using it? [und] Keep this split sharp: [u1] evaluating [u1b] design and implementation is required on [u1c] every audit under GAAS and PCAOB, even fully substantive audits. [u2] Testing [ti4] [u2b] operating effectiveness all year is required only to [u2c] rely on controls, when substantive tests alone fail, or in an [u2d] integrated ICFR audit.

## Select controls, match risk, check precision (select)

```screen
strip 5
# Step five: select __@ti1* controls to test__
[left 38]
image top-down-control-funnel 1:1 w=460
[right]
list
- (v@s1) @s1 Pick controls that address // __@s1b* each relevant assertion__
- (x@s2) @s2 Skip redundant controls // or __@s2b=yellow low-risk noise__
- (v@s3) @s3 Test both __@s3b design and operating__ // effectiveness
--- @rhi
# PCAOB AS 2201: __@ti2* higher-risk controls__
[left 38]
image clear 1:1 w=460
[right]
big Higher-risk areas
list plain
- @h1 Manual, complex, or // __@h1b judgment-heavy__ controls
- @h2 Demand __@h2b* more persuasive evidence__ // and larger samples
- @h3 Test __@h3b closer to year-end__, // performed directly by the auditor
--- @rlo
# Lower-risk controls and __@ti3* work of others__
[left 38]
image second-partner-review 1:1 w=460
[right]
list
- (v@l1) @l1 Automated, routine controls // with a __@l1b clean history__ need less evidence
- (v@l2) @l2 Use competent, objective // __@l2b* internal audit__ mainly in lower-risk areas
- (v@l3) @l3 As risk rises, external auditor // does __@l3b* more work directly__
--- @cmp
# When a control fails: __@ti4* compensating controls__
[left 38]
image compensating-control-bridge 1:1 w=460
[right]
big @fl Three-way match fails on purchases
list plain
- @cf Management points to the CFO's // __@cf2 monthly expense variance review__
- @th CFO flags only variances above // __@th2=yellow $2,500,000__
--- @prc
# Precision decides __@ti5 if it compensates__
stack max=3000000 Size of a purchase misstatement (Materiality: $800,000)
- @z1 gray 800000 Under $800k ;; Not material
- @z2 (hatch) 1700000 __@z2b=yellow* $800k to $2.5M__ ;; __@z2c=yellow* Material and uncaught__
- @z3 green 500000 Over $2.5M ;; CFO flags it
text @gd A __@gd2=yellow $1,700,000 blind spot__: review is __@gd3=yellow* too coarse__
--- @ver
# Coarse reviews __@ti6=yellow do not compensate__
strip done 5 @ver 35 key controls
[left 38]
image watched-count 1:1 w=460
[right]
list
- (x@v1) @v1 Senior title or monthly timing // __@v1b=yellow cannot fix__ coarse precision
- (v@v2) @v2 Must operate precisely enough to // catch a __@v2b* material misstatement__
- (!@v3) @v3 No mitigation: missing match // remains a __@v3b=yellow* material weakness__
```

Step five: [ti1] select the controls to test. [s1] Pick controls addressing [s1b] each relevant assertion, [s2] skipping [s2b] redundant or low-risk controls. [s3] Then test their [s3b] design and operating effectiveness. [rhi] Under PCAOB AS 2201, evidence scales with risk. First, [ti2] higher-risk controls: [h1] manual, complex, or [h1b] judgment-heavy processes. [h2] They demand [h2b] more persuasive evidence and larger samples, [h3] tested [h3b] closer to year-end directly by the auditor. [rlo] Contrast that with lower-risk areas and [ti3] the work of others. [l1] Automated, routine controls with a [l1b] clean history require less evidence. [l2] Even when [l2b] internal audit is highly competent and objective, use their work mainly in lower-risk areas. [l3] As risk climbs, Bear Partners performs [l3b] more of the testing directly. [cmp] Finally, suppose a control fails and management cites [ti4] a compensating control. [fl] At Panda, the three-way match over purchases fails. [cf] Management points to the CFO's [cf2] monthly variance review. [th] The catch: the CFO checks only variances above [th2] $2.5 million. [prc] Look at the math: [ti5] precision decides if it compensates. [z1] Errors under $800,000 are immaterial. [z3] Errors over $2.5 million get flagged. [z2] Everything from [z2b] $800,000 to $2.5 million is [z2c] material and completely uncaught. [gd] That [gd2] $1.7 million blind spot is [gd3] too coarse. [ver] Remember: [ti6] coarse reviews never compensate. [v1] A senior title or monthly frequency [v1b] cannot fix a loose threshold. [v2] A compensating control mitigates a deficiency only if it can catch a [v2b] material misstatement. [v3] Here, the missing match stays a [v3b] material weakness.

## Working from the top down (recap)

```screen
strip off
# Working __@ti1 from the top down__
recap
- @r1 :filter: Five levels | Statements, __@z1* entity-level__, accounts, walkthrough, test
- @r2 :building-2: Entity-level | Tone, override, __@z2* period-end close__, monitoring
- @r3 :crown: Environment | __@z3* 5 COSO principles__; weak committee goes to board
- @r4 :layers: Accounts | __@z4* Inherent risk__; small liabilities can be material
- @r5 :footprints: Walkthroughs | End to end; __@z5* inquiry alone is never enough__
- @r6 :scale: Risk & precision | Auditor takes high risk; __@z6* coarse reviews fail__
```

Let's review [ti1] the entire top-down funnel. [r1] Follow five levels: statements, [z1] entity-level controls, significant accounts, walkthroughs, and controls to test. [r2] Entity-level controls include tone, override, monitoring, and always the [z2] period-end financial close. [r3] The control environment rests on [z3] five COSO principles, and an ineffective audit committee goes in writing to the full board. [r4] Pick significant accounts on [z4] inherent risk before controls, remembering small liability balances still carry understatement risk. [r5] Run walkthroughs end to end, because [z5] inquiry alone is never enough. [r6] And match testing to risk, saving internal audit for lower risk and rejecting [z6] coarse reviews that miss material misstatements.

## Where to go next (outro)

Start at the top, keep your eyes on precision and risk, and 380 controls quickly narrow to the ones protecting the statements. [links] The COSO Framework and Reporting on Internal Control chapters, practice questions, and simulations are free on cpabear.com. [next] Next, we apply these ideas inside a specific business cycle, looking at controls over property and equipment: approvals, asset tags, physical counts, and disposals. [date] See you there.
