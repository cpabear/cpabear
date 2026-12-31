---
number: 7.9
title: Can an auditor rely // on what AI wrote?
subtitle: Four checks on a schedule built by a machine
bear: high-five
voice: Rob
spoken: shine
links: Reliability of Data and Information: the chapter, practice questions, and simulations
---

## Polished output is not proof (hook)

```screen
# Polished output is not __@ti1 reliable evidence__
[left 38]
image ai-schedule-magnifier 1:1 w=480
[right]
big Artificial intelligence (AI)
list plain
- @pol AI schedules look __@pol2 neat and authoritative__
- @mgt They are still __@mgt2* management-produced information__
- @chk Test the data and the tool // before you __@chk2* rely on them__
--- @four
# Four attributes, plus __@ti2 the tool itself__
cards
- @a1 :list-checks: __@a1b Completeness__ ;; Every contract?
- @a2 :target: __@a2b Accuracy__ ;; Right terms?
- @a3 :fingerprint-pattern: __@a3b Authenticity__ ;; Altered later?
- @a4 :scale: __@a4b Bias__ ;; Steered one way?
note @blk Plus one extra risk: a model acting like __@blk2=yellow* a black box__
--- @case
# Meet __@ti3 Polar Manufacturing Corp.__
[left 38]
image warehouse 1:1 w=460
[right]
big Polar Manufacturing Corp.
list plain
- @c1 Holds __@c1b 240 lease contracts__ // in Year 2
- @c2 Uses generative AI to build // its __@c2b lease schedule__
- @c3 Bear Partners LLP decides // whether to __@c3b rely on it__
```

When a client hands you a schedule built by artificial intelligence, it looks [pol] [pol2] neat and authoritative. [mgt] Yet polished output is not [ti1] reliable evidence, because it is still [mgt2] management-produced information. [chk] Before you [chk2] rely on it, you test the schedule and the tool. [four] You ask about [ti2] four attributes, plus the tool itself. [a1] [a1b] Completeness: every contract? [a2] [a2b] Accuracy: right terms? [a3] [a3b] Authenticity: altered later? [a4] And [a4b] management bias: steered one way? [blk] With AI, you also watch for opacity, a model acting like [blk2] a black box. [case] Follow one case at [ti3] Polar Manufacturing Corp. [c1] The company holds [c1b] 240 lease contracts in Year 2. [c2] Generative AI read them to build the [c2b] lease schedule behind its lease liability. [c3] Bear Partners LLP must decide whether to [c3b] rely on it. [title] In this video, we'll test [comp] completeness, [acc] accuracy, [auth] authenticity, and [bias] bias. Then we'll check [controls] controls over the tool, [blackbox] a black box, and [firmai] the audit firm's own AI.

## Is every lease on the schedule? (comp)

```screen
# Start with the __@ti1 contract count and error log__
stack max=240 240 lease contracts in the repository
- @p1 gray 234 __@p1b 234__ ;; Read by the AI tool
- @p2 green 6 __@p2b=yellow 6__ ;; Skipped
list plain
- @p3 Agree processed count to the __@p3b* contract repository__ // and the __@p3c* tool's error log__
--- @skip
# Why an AI tool __@ti2=yellow silently skips__ a contract
[left 38]
image coffee-spill 1:1 w=460
[right]
list plain
- @s1 __@s1b Poor scans__ or stained pages // the tool cannot read
- @s2 __@s2b Handwritten amendments__ // added after signing
- @s3 Contracts __@s3b=yellow never uploaded__ // to the folder at all
--- @cash
# Catch leases that __@ti3 never reached the folder__
[left 38]
image bills 1:1 w=460
[right]
list numbers
- @k1 Pull recurring rent payments // from __@k1b cash disbursements__
- @k2 Trace each lessor forward // to __@k2b* the lease schedule__
- @k3 Found __@k3b=yellow 2 more leases__ // never placed in the folder
--- @tot
# Two checks uncover __@ti4 8 missing leases__
bridge h=420
- @t1 (start) Read by AI tool | 234
- @t2 Skipped in error log | +6
- @t3 Found in rent payments | +2
- @t4 (total) Active Year 2 leases | ((@t4b 242))
```

First, completeness. [p3] Start by agreeing the count processed to [p3b] the contract repository and checking [p3c] the tool's error log. [p1] Out of 240 files on hand, the tool read [p1b] 234. [p2] It skipped [p2b] 6, which [ti1] the count and error log catch at once. [skip] Why does AI [ti2] silently skip contracts? [s1] Four were [s1b] poor scans with smudged text. [s2] Two had [s2b] handwritten amendments. [s3] And what if a lease was [s3b] never uploaded at all? [cash] The error log cannot see a file that [ti3] never reached the folder. [k1] So you pull recurring rent payments from [k1b] cash disbursements. [k2] Trace every lessor forward to [k2b] the lease schedule. [k3] That catches [k3b] 2 more warehouse leases missing from the folder. [tot] Together, both checks uncover [ti4] 8 missing leases. [t1] Start at 234, [t2] add 6 from the error log, [t3] add 2 from rent payments, [t4] and Polar really has [t4b] 242 active leases.

## Did the tool read every term right? (acc)

```screen
# An AI tool can __@ti1=yellow invent a term__
[left 38]
image exhibits 1:1 w=480
[right]
list plain
- @h1 It can __@h1b misread__ a payment, // a date, or a lease term
- @h2 It can invent a term not in // the file (__@h2b=yellow* a hallucination__)
- @h3 Neat formatting hides // __@h3b wrong numbers__
--- @doc
# Lease 118, __@ti2 side by side__
[left 50]
doc Signed Lease 118 ;; Polar Manufacturing Corp.
- @d1 Start date | January 1, Year 1
- @d2 Monthly payment | $8,500
- @d3 Base term | 5 years
- (hl@d4b) @d4 Renewal option | 5 years
[right]
doc AI Lease Schedule ;; Lease 118
- @e1 Start | January 1, Year 1
- @e2 Payment | $8,500
- @e3 Base term | 5 years
- @e4 Renewal | __@e4b=yellow* None__
--- @fld
# Focus on fields that __@ti3 drive the accounting__
table Field on schedule | Why it matters
- @f1 Start date | Sets when the lease __@f1b starts__
- @f2 Monthly payment | Drives the __@f2b cash outflows__
- @f3 Term and options | Sets __@f3b* how many years__ you discount
- @f4 Recalculate liability | Checks the __@f4b* final dollar total__
--- @agr
# Agreeing to the ledger __@ti4=yellow proves nothing__
[left 50]
doc AI Schedule ;; Year 2 Total
- @g1 Recorded leases | 234
- (hl@g2b) @g2 Lease liability | $14.4 million
[right]
doc General Ledger ;; Dec 31, Year 2
- @g3 Account | Lease liability
- (hl@g3b) @g3c Balance | $14.4 million
[full]
text @g4 The ledger entry came __@g4b=yellow* from this schedule__, // so vouch to signed leases and recalculate
```

Second, accuracy. [h1] An AI tool can [h1b] misread a payment, a commencement date, or a lease term. [h2] Even worse, it can [ti1] invent a plausible detail that is not in the contract at all, which people call [h2b] a hallucination. [h3] Clean formatting makes [h3b] wrong numbers easy to miss. [doc] So Bear Partners picks a sample and agrees extracted terms [ti2] side by side to the signed contracts. Look at Lease 118. [d1] [e1] The start date agrees. [d2] [e2] The $8,500 monthly payment agrees. [d3] [e3] The 5-year base term agrees. [d4] Yet the signed lease includes a [d4b] 5-year renewal option Polar is reasonably certain to use, [e4] while the schedule says [e4b] None. That leaves out half the lease term. [fld] Focus your accuracy testing on the fields that [ti3] drive the accounting: [f1] start date sets when it [f1b] starts, [f2] monthly payment drives [f2b] cash outflows, [f3] and term and renewal options set [f3b] how many years you discount. [f4] Then independently recalculate the liability to verify [f4b] the final dollar total. [agr] Watch out for one trap: [g1] [g2] [g2b] the schedule's $14.4 million total matches [g3] [g3c] [g3b] the general ledger to the penny. [g4] That [ti4] proves nothing about accuracy, because the ledger entry came [g4b] from this schedule.

## Is this really what the tool produced? (auth)

```screen
# Trace the schedule's __@ti1 full path__
svg h=350
<trail y="148" stops="t1 190, t2 610, t3 1030, t4 1450" />
<g data-at="t1"><icon name="files" x="190" y="54" size="56" /><text x="190" y="218" text-anchor="middle" font-weight="500">Contracts</text><text x="190" y="268" text-anchor="middle" class="ax" hl="t1b=yellow">Drafts or signed?</text></g>
<g data-at="t2"><icon name="bot" x="610" y="54" size="56" /><text x="610" y="218" text-anchor="middle" font-weight="500">AI tool</text><text x="610" y="268" text-anchor="middle" class="ax" hl="t2b">Run log</text></g>
<g data-at="t3"><icon name="user" x="1030" y="54" size="56" /><text x="1030" y="218" text-anchor="middle" font-weight="500">Management</text><text x="1030" y="268" text-anchor="middle" class="ax" hl="t3b=yellow">Edited file?</text></g>
<g data-at="t4"><icon name="search" x="1450" y="54" size="56" /><text x="1450" y="218" text-anchor="middle" font-weight="500">Auditor</text><text x="1450" y="268" text-anchor="middle" class="ax">Receives copy</text></g>
--- @log
# Compare management's file to __@ti2 the run log__
table Lease | Direct tool run log | Schedule given to auditor
- @l1 Lease 42 | 10 years | @l1b __@l1c=yellow 5 years__
- @l2 Lease 87 | 10 years | @l2b __@l2c=yellow 5 years__
- @l3 Lease 104 | 5 years | @l3b 5 years
- @l4 Lease 155 | 10 years | @l4b __@l4c=yellow 5 years__
--- @con
# Verify the inputs were __@ti3 executed contracts__
[left 38]
image contract 1:1 w=460
[right]
list numbers
- @c1 Check for __@c1b* signatures and dates__ // from both parties
- @c2 Confirm the tool did not read // __@c2b=yellow unsigned drafts__
- @c3 Pull the output __@c3b* directly__ // from the tool or its run log
--- @att
# Match each test to __@ti4 its own attribute__
table What the auditor does | Attribute tested
- @u1 Agrees contract count to repository | __@u1b Completeness__
- @u2 Agrees sample terms to signed leases | __@u2b Accuracy__
- @u3 Compares schedule to tool's run log | __@u3b* Authenticity__
```

Third, authenticity: is this really what the tool produced? [t1] Follow [ti1] its full path. First, was the tool fed [t1b] unsigned drafts instead of signed leases? [t2] Second, after the tool writes its [t2b] run log, [t3] someone could [t3b] edit the exported file [t4] before sending it to you. [log] So Bear Partners pulls the output directly from [ti2] the tool's run log and compares it to management's file. [l1] Lease 42 shows 10 years in the log, [l1b] [l1c] 5 in the schedule. [l2] Lease 87 dropped from 10 [l2b] [l2c] to 5. [l3] [l3b] Lease 104 matches at 5. [l4] Lease 155 dropped from 10 [l4b] [l4c] to 5. Someone edited the file afterward. [con] Authenticity checks cover both ends. [c1] Check source files for [c1b] signatures and dates [c2] to verify [ti3] executed contracts, not [c2b] unsigned drafts. [c3] And pull output [c3b] directly from the run log. [att] Remember how the exam pairs [ti4] each test: [u1] contract counts test [u1b] completeness, [u2] sample terms test [u2b] accuracy, [u3] and comparing to the direct run log tests [u3b] authenticity.

## Did management steer the schedule? (bias)

```screen
# Management controls __@ti1 three levers__
[left 38]
image tilted-scale 1:1 w=480
[right]
list numbers
- @b1 Writes the __@b1b prompts__ // given to the AI tool
- @b2 Chooses the __@b2b settings__ // and extraction rules
- @b3 Decides which outputs // to __@b3b* manually override__
--- @ovr
# Look at __@ti2 which way the overrides go__
svg h=340
<many name="file-text" count="30" across="10" x="40" y="10" size="48" step="72" green="27" data-at="o1" />
<text x="800" y="96" font-weight="500" data-at="o1" hl="o1b=yellow*">27 of 30 overrides</text>
<text x="800" y="152" data-at="o2">Shortened the lease term</text>
<text x="800" y="208" data-at="o2">Lowered the lease liability</text>
<text x="800" y="294" class="ax" data-at="o3" hl="o3b">Only 3 lengthened the term</text>
--- @why
# One manager, __@ti3 one direction__
stack max=30 30 manual overrides approved by one manager
- @w1 green 27 __@w1b=yellow 27 (90%)__ ;; Shortened term, lower liability
- @w2 gray 3 __@w2b 3 (10%)__ ;; Lengthened term
note @w3 __@w3b* Susceptibility to management bias__: // one-way overrides plus a debt covenant incentive
--- @act
# How the auditor __@ti4 responds to bias__
list numbers
- @r1 Read the __@r1b prompts and settings__ // used to run the tool
- @r2 Inspect __@r2b who approved__ // every manual override
- @r3 Vouch overridden terms back to // __@r3b* signed contracts__ and require corrections
```

Fourth, susceptibility to management bias. Software feels neutral, yet management controls [ti1] three levers: [b1] the [b1b] prompts, [b2] the [b2b] settings, [b3] and which outputs to [b3b] manually override. [ovr] Comparing Polar's run log to its schedule reveals 30 overrides, all approved by one manager. Check [ti2] which way they go. [o1] [o1b] 27 of the 30 [o2] shortened the lease term, lowering the lease liability. [o3] [o3b] Only 3 lengthened it. [why] [w1] That is [w1b] 90% in one direction [w2] versus [w2b] 10% in the other, [ti3] cleared by one person. [w3] That pattern raises [w3b] management bias, especially with a bank debt covenant at stake. [act] One override alone could be valid, so here is how you [ti4] respond. [r1] Read the [r1b] prompts and settings. [r2] Check [r2b] who approved each override. [r3] Vouch every overridden lease back to [r3b] signed contracts and real evidence, and require corrections where support is missing.

## Controls over the AI tool (controls)

```screen
# Three controls protect __@ti1 the AI tool__
[left 38]
image servers 1:1 w=470
[right]
list numbers
- @c1 __@c1b Access controls__ ;; Who edits prompts or settings?
- @c2 __@c2b* Change management__ ;; Are updates tested and approved?
- @c3 __@c3b Management review__ ;; Are outputs checked before posting?
small @itg __@itg2 Information technology (IT) general controls__ protect the tool over time
--- @rev
# Nobody checking the output __@ti2=yellow leaves errors open__
[left 38]
image no-review 1:1 w=470
[right]
list plain
- @v1 Check how __@v1b precisely__ management // compares outputs to contracts
- @v2 A quick sign-off // __@v2b=yellow does not catch__ missed terms
- @v3 Effective controls let you // test __@v3b fewer contracts directly__
--- @aug
# What if the model changed __@ti3 in August__?
timeline 0..12 pad=60
- @q1 year gray 0..12 Year 2
- @q1 3 March ;; Tested Q1 version: accurate
- @ch 8 __@ch+0.3=yellow August__ ;; IT installs new model, // no testing or approval
- @ye 12 December 31 ;; Year-end reserve
- @q1 span green 0..8 Old version
- @ch span gray 8..12 Untested new version
text @no Q1 test results __@no2=yellow* cannot carry forward__ to December 31
--- @rsp
# How control results __@ti4 change your testing__
table What you find | How you respond
- @x1 Effective controls over the tool | Test __@x1b fewer contracts__ directly
- @x2 Untested August model update | Test the __@x2b* new version's year-end output__ // or build an independent expectation
- @x3 Weak controls are __@x3b=yellow not__ a scope limitation | Do __@x3c=yellow* not__ disclaim an opinion
```

Next, look past the schedule to the controls over [ti1] the AI tool itself. [c1] [c1b] Access controls limit who can open the tool and edit prompts or settings. [c2] [c2b] Change management ensures new model versions and prompt edits are tested and approved before they go live. [itg] Those are [itg2] information technology general controls, or IT general controls. [c3] And [c3b] management review checks AI outputs against signed contracts before posting them to the ledger. [rev] When [ti2] nobody checks the output carefully, errors hit the financial statements. [v1] You check how [v1b] precisely management compares outputs to contracts. [v2] A quick sign-off [v2b] does not catch missed renewal options. [v3] On the other hand, when controls over the tool are tested and effective, you can test [v3b] fewer contracts directly. [aug] Now change one fact. Say Polar also uses a vendor machine-learning tool for its warranty reserve. [q1] Bear Partners tested it in March and found it accurate. [ch] Then [ti3] in August, IT installed a new version with no testing or approval. [ye] That new version produced the December 31 reserve. [no] Because change controls failed, March test results [no2] cannot carry forward to year-end. [rsp] See how that [ti4] changes your testing. [x1] Strong controls let you test [x1b] fewer contracts directly. [x2] After an untested August update, you test [x2b] the new version's year-end output or build an independent expectation, and you evaluate the control deficiency. [x3] Weak controls are [x3b] not a scope limitation, so do [x3c] not disclaim an opinion.

## When the model is a black box (blackbox)

```screen
# Good inputs cannot fix __@ti1=yellow a black box__
[left 38]
image chip 1:1 w=460
[right]
big @b0 Obsolete inventory model
list plain
- @b1 Polar Manufacturing Corp. runs // a __@b1b vendor machine-learning tool__
- @b2 Input data tested: // __@b2b complete and accurate__
- @b3 Vendor refuses to share logic: // __@b3b=yellow* you cannot reperform it__
--- @fk
# Follow __@ti5 the reliability decision__
fork
- @k1 Are the input data complete and accurate? ;; Tested and verified | @k1+0.4 No > Test or fix inputs
- @k2 (no) Can you understand or reperform the logic? ;; Vendor keeps the model secret | @k3 No > Output is __@k3b=yellow* less reliable__
- (end) Rely on the tool's output
--- @vnd
# Vendor software is still __@ti2 management's estimate__
buckets h=160
- @m1 ![signing-no] Common exam traps
  - @m2 Clean inputs make output __@m2b=yellow reliable__
  - @m3 Outside vendor means __@m3b=yellow independent__
  - @m4 Black box forces a __@m4b=yellow disclaimer__
- @r1 ![audit] Auditing standards
  - @r2 Inputs alone are __@r2b not enough__
  - @r3 Still __@r3b* management-produced__ data
  - @r4 Limits tool reliance, __@r4b* not the audit__
--- @opt
# Three ways to audit around __@ti3 an opaque model__
cards h=200
- @o1 ![calculator-tape] Build an __@o1b* independent // expectation__ ;; From verified data
- @o2 ![contract] Test __@o2b* directly__ // from source files ;; Skip the AI schedule
- @o3 ![exhibits] Bring in __@o3b* an IT // specialist__ ;; Or data scientist // for complex models
--- @six
# Six steps for any __@ti4 AI-generated estimate__
list numbers
- @s1 __@s1b Understand__ the system, model, or tool
- @s2 __@s2b Validate__ the input data
- @s3 __@s3b Test__ the processing where possible
- @s4 __@s4b Assess__ IT and review controls
- @s5 __@s5b* Compare__ outputs to independent expectations
- @s6 __@s6b Involve specialists__ for complex models
```

Sometimes the issue is opacity. [b0] [b1] Say Polar estimates obsolete inventory with a [b1b] vendor machine-learning tool. [b2] Bear Partners verifies the input data are [b2b] complete and accurate. [b3] Still, the vendor keeps its model secret, so [b3b] you cannot reperform it. Clean inputs cannot fix [ti1] a black box. [fk] Walk through [ti5] the decision. [k1] Are inputs complete and accurate? Yes. [k2] Can you understand or reperform the logic? [k3] No, so the output is [k3b] less reliable, no matter how clean the data going in were. [vnd] Watch three exam traps here. [m1] [m2] Clean inputs alone do not make output [m2b] reliable. [m3] Outside vendor software is not [m3b] independent evidence. [m4] And opacity does not force a [m4b] disclaimer of opinion. [r1] [r2] Reliable inputs are [r2b] not enough on their own. [r3] Polar chose and ran the tool, so the estimate is still [ti2] [r3b] management-produced data. [r4] Opacity limits your reliance on the tool, [r4b] not the audit itself. [opt] Instead, audit around [ti3] an opaque model three ways. [o1] Build an [o1b] independent expectation from verified inventory data. [o2] Test the balance [o2b] directly from source contracts or sales prices, leaving the AI schedule aside. [o3] Or for a complex model, bring in [o3b] an IT audit specialist or data scientist. [six] Together, those give you [ti4] six steps for any technology-generated estimate: [s1] [s1b] understand the tool, [s2] [s2b] validate inputs, [s3] [s3b] test processing where possible, [s4] [s4b] assess controls, [s5] [s5b] compare outputs to independent expectations, and [s6] [s6b] involve specialists when needed.

## When the audit firm uses its own AI (firmai)

```screen
# Even your own firm's AI __@ti1 needs review__
[left 38]
image team 4:3 w=520
[right]
big Bear Partners LLP
list plain
- @f1 Uses a __@f1b firm-approved AI tool__ // built by its technology group
- @f2 Scans all __@f2b 2,400 sales contracts__ // of Polar Manufacturing Corp.
- @f3 Flags __@f3b 85 contracts__ with // customer rights of return
--- @unf
# Never test __@ti2=yellow only what it flagged__
columns h=360
- @u1 green Flagged for // return rights | ((@u1b 85))
- @u2 gray Unflagged // contracts | ((@u2b=black 2,315))
text @u3 An AI tool can miss an unusual return clause, // so test a selection of __@u3b* unflagged contracts__ too
--- @rsp2
# The audit team stays __@ti3* fully responsible__
[left 38]
image magnifier 1:1 w=460
[right]
list numbers
- @a1 __@a1b* Understand__ how the tool works // and what data went in
- @a2 __@a2b* Supervise__ its use on the audit
- @a3 __@a3b* Review__ its output against signed // contracts, like a staff member's work
--- @trp
# Three myths about __@ti4 firm-approved AI__
table What sounds tempting | Why it fails
- @t1 "Our tech group built it, // so __@t1b=yellow no testing__" | Approval does not prove // accuracy on __@t1c* these contracts__
- @t2 "Our firm's tool creates // __@t2b=yellow independent__ evidence" | Inputs still come from // __@t2c Polar Manufacturing Corp.__
- @t3 "Disclose the AI tool // in __@t3b=yellow the auditor's report__" | The report does __@t3c=yellow* not__ // list the audit team's tools
```

What if the AI tool belongs to your own firm? [f1] Bear Partners uses a [f1b] firm-approved AI tool built by its technology group [f2] to scan all [f2b] 2,400 of Polar's Year 2 sales contracts. [f3] It flags [f3b] 85 with return rights. Even your own firm's AI [ti1] needs review. [unf] Never [ti2] test only what it flagged. [u1] Checking the [u1b] 85 flagged contracts confirms whether those 85 really carry return rights. [u2] What about the [u2b] 2,315 unflagged contracts? [u3] AI can miss an oddly worded return clause, so you never treat unflagged files as cleared. Test a selection of [u3b] unflagged contracts too. [rsp2] Whoever built the tool, the audit team stays [ti3] fully responsible for the evidence. [a1] [a1b] Understand how it works and what data went in. [a2] [a2b] Supervise its use on the engagement. [a3] [a3b] Review its output against signed contracts, just like a staff member's work. [trp] Watch [ti4] three myths on the exam. [t1] Tech-group approval never means [t1b] no testing, because firm approval does not prove accuracy on [t1c] these contracts. [t2] Your firm's tool does not create [t2b] independent evidence, since inputs still come from [t2c] Polar Manufacturing. [t3] And you never disclose the tool in [t3b] the auditor's report; the report does [t3c] not list your tools.

## Put the AI checks together (recap)

```screen
# Before you rely on an __@ti1 AI-generated schedule__
recap
- @r1 :list-checks: Completeness | Check counts, error logs, and __@z1* rent payments__
- @r2 :target: Accuracy | Vouch key terms to __@z2* signed contracts__
- @r3 :fingerprint-pattern: Authenticity | Compare to __@z3* tool run log__ and signed files
- @r4 :scale: Bias | Read prompts, settings, and __@z4* overrides__
- @r5 :shield-check: Controls | Untested changes or black box need __@z5* direct tests__
- @r6 :users: Firm AI | Understand, supervise, test __@z6* unflagged items__
```

So before you rely on [ti1] an AI-generated schedule, run all six checks. [r1] Completeness: agree counts, inspect error logs, and trace [z1] recurring rent payments. [r2] Accuracy: vouch key terms to [z2] signed contracts and recalculate the total. [r3] Authenticity: compare management's file to [z3] the tool's run log and executed copies. [r4] Bias: read prompts and settings and watch for one-way [z4] overrides. [r5] Controls and opacity: untested changes or a black box call for [z5] direct tests or an independent expectation, not a disclaimer. [r6] And for firm AI, understand it, supervise it, and test [z6] unflagged items too.

## Where to go next (outro)

Polished output from a machine is a starting point, never proof on its own. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we'll look at one account, weigh everything the audit team found, and decide whether it's enough evidence. [date] See you there.
