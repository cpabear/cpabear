---
number: 1.7
title: What bias looks like // in an audit
subtitle: Five hidden traps, tight budgets, and how a team pushes back
bear: journal
voice: Rob
spoken: shine
links: Professional Skepticism and Professional Judgment: the chapter, practice questions, and a simulation
---

## Bias hides inside normal work (hook)

```screen
# Unconscious bias sounds like __@ti1 good sense__
[left 40]
image cognitive-bias-anchor 1:1 w=500
[right]
big __@bi* Unconscious bias__
list plain
- @b1 A systematic error // __@b1b in how you think__
- @b2 Rarely noticed // __@b2b=yellow while it happens__
- @b3 Bends judgment // __@b3b without anyone trying__
--- @who
# Meet the audit of __@ti2 Grizzly Manufacturing Inc.__
[left 38]
image factory 1:1 w=480
[right]
big @gr Grizzly Manufacturing Inc.
list plain
- @g1 Makes __@g1b industrial pumps__
- @g2 Private company, audited under __@g2b* GAAS__ // (generally accepted auditing standards)
- @g3 Audited by __@g3b Bear Partners LLP__ // for five years
--- @why
# Why smart auditors __@ti3=yellow still miss things__
cards h=200
- @w1 ![cognitive-bias-anchor] __@w1b Anchoring__ ;; Sticking too close // to last year
- @w2 ![aging-piles] __@w2b Confirmation__ ;; Explaining away // what disagrees
- @w3 ![overtime] __@w3b Pressure__ ;; Tight hours // and deadlines
```

Unconscious bias is one of the easiest ways to fail an audit without skipping a checklist. [bi] It is [b1] a systematic error [b1b] in how you think, [b2] and you rarely notice [b2b] while it happens. On an audit, bias usually sounds like [ti1] good sense, [b3] bending judgment [b3b] without anyone trying. [who] We will follow one Year 2 audit for [ti2] [gr] Grizzly Manufacturing. [g1] It makes [g1b] industrial pumps. [g2] It is private, so its audit follows generally accepted auditing standards, or [g2b] GAAS. [g3] Our firm, [g3b] Bear Partners, has audited it for five years. [why] We will see why smart auditors [ti3] still miss big misstatements, from [w1] [w1b] sticking too close to last year, to [w2] [w2b] explaining away contrary clues, to [w3] [w3b] rushing under pressure. [title] In this video, we will watch [anchor] anchoring on an estimate, [confirm] confirmation bias on customer replies, and [three] three more biases on the same audit. Then we cover [unbiased] unbiased risk assessment, [pressure] threats and deadlines, [firm] what the firm must fix, and [structure] the safeguards that work.

## Anchoring on last year's number (anchor)

```screen
# Anchoring ties you to __@ti1 the starting point__
[left 40]
image cognitive-bias-anchor 1:1 w=500
[right]
big __@an* Anchoring bias__
list plain
- @a1 Start from __@a1b an early number__
- @a2 Adjust __@a2b=yellow too little__ // when facts change
--- @all
# Look at the __@ti2 allowance for credit losses__
table Grizzly Manufacturing Inc. | Year 1 | Year 2 (client)
- @r1 Accounts receivable | $5,000,000 | $5,000,000
- @r2 Allowance for credit losses | ((@y1=black $100,000)) | ((@y2 $110,000))
- @r3 Share of receivables | 2% | 2.2%
text @n1 Nora thinks: __@n1b=yellow "Up 10% from last year, looks safe"__
--- @age
# Look at __@ti3 what changed__ in Year 2
[left 38]
image aging-piles 1:1 w=480
[right]
big @ag1 Year 2 receivables aging
list plain
- @ag2 Current accounts: __@ag2b $4,500,000__
- @ag3 Two troubled buyers // over 90 days: __@ag3b=yellow $500,000__
- @ag4 Expected loss on troubled buyers: __@ag4b 40%__
--- @reb
# Rebuild the estimate from __@ti4 Year 2 facts__
table Year 2 aging | Balance | Loss rate | Allowance
- @g1 Current | $4,500,000 | 2% | $90,000
- @g2 Over 90 days | $500,000 | 40% | __@g2b $200,000__
- (total) @g3 Fresh estimate | $5,000,000 | | ((@g3b $290,000))
--- @gap
# Anchoring hid a __@ti5=yellow $180,000 gap__
columns h=440 $
- @c1 Year 1 // allowance | 100,000
- @c2 Year 2 // client book | 110,000
- @c3 green Year 2 // fresh estimate | ((@c3b 290,000))
text @c4 Management's allowance is __@c4b=yellow* $180,000 too low__
```

Start with [an] anchoring bias. [a1] You latch onto [a1b] a starting number, like last year's balance or management's estimate, [a2] and adjust [a2b] too little when conditions shift. Your workpaper stays chained to [ti1] that starting point. [all] Watch it on Grizzly's [ti2] allowance for credit losses. [r1] Receivables are $5,000,000 in both years. [r2] Last year's allowance was [y1] $100,000, [r3] or 2%. This year, management booked [y2] $110,000, or 2.2%. [n1] Nora, our senior, checks last year and thinks, [n1b] "Up 10%, looks safe." [age] Now throw out last year and check [ti3] [ag1] what changed in Year 2. [ag2] Current receivables are [ag2b] $4,500,000. [ag3] But two big distributors fell over 90 days past due, owing [ag3b] $500,000. [ag4] Their expected loss rate is [ag4b] 40%. [reb] Rebuild from [ti4] Year 2 facts. [g1] $4,500,000 at 2% gives $90,000. [g2] $500,000 at 40% adds [g2b] $200,000. [g3] Together, the fresh estimate is [g3b] $290,000. [gap] Compare the three bars. [c1] Year 1 was $100,000. [c2] The client booked $110,000. [c3] Current credit facts call for [c3b] $290,000. [c4] Anchoring hid a [ti5] [c4b] $180,000 gap.

## Seeing only what agrees (confirm)

```screen
# Confirmation bias favors __@ti1 what you expect__
stack max=40 40 customer confirmations sent
- @s1 gray 37 ((@s1b=black 37 agreed)) ;; Matches client books
- @s2 green 3 ((@s2b 3 lower)) ;; $85,000 less than recorded
list plain
- @s3 Nora expected __@s3b healthy sales growth__
- @s4 She blames __@s4b=yellow "timing"__ and stops looking
--- @cf
# Look at what __@ti2 those three replies__ mean
table | What Nora praised | What she dismissed
- @f1 Evidence | 37 clean replies | __@f1b=yellow 3 lower balances__
- @f2 Meaning | Supports her view | __@f2b* Possible fake // or early sales__
text @f4 __@f4b* Confirmation bias__: favoring friendly clues // and explaining away the rest
--- @rec
# What a skeptical auditor __@ti3 does next__
[left 38]
image magnifier 1:1 w=460
[right]
list ticks
- @rc1 Reconcile __@rc1b* every exception__
- @rc2 Check __@rc2b shipping records__ // and delivery dates
- @rc3 Trace __@rc3b cash receipts__ // and credit memos
```

Next, watch Nora test sales. [s3] In planning, she decided a new distributor explained [s3b] strong Year 2 sales growth. [s1] The team sends 40 customer confirmations, and [s1b] 37 match Grizzly's books. [s2] Three come back [s2b] $85,000 lower in total. [s4] Nora blames [s4b] "timing" and moves on, highlighting the 37 matches. [cf] That is [f4] [f4b] confirmation bias: [ti1] favoring evidence that fits what you expect, and explaining away what disagrees. [f1] She focused on 37 clean replies and brushed aside [ti2] [f1b] three lower balances. [f2] Yet lower balances from customers are the exact warning sign of [f2b] fictitious or overstated sales. [rec] So what should Nora [ti3] do next? [rc1] Never vote 37 to 3; reconcile [rc1b] every exception. [rc2] Pull independent [rc2b] shipping records and delivery dates, [rc3] and trace [rc3b] cash receipts and credit memos after year-end.

## Three more traps on the same audit (three)

```screen
# Availability bias chases __@ti1 vivid stories__
[left 38]
image newspaper 1:1 w=480
[right]
big __@av* Availability bias__
list plain
- @av1 Overweighting what is // __@av1b recent or vivid__
- @av2 Just read about // __@av2b hospital payroll fraud__
- @av3 Over-audits Grizzly Manufacturing Inc.'s // __@av3b=yellow quiet payroll__
--- @ov
# Overconfidence skips __@ti2 planned steps__
[left 38]
image careless 1:1 w=480
[right]
big __@ov1* Overconfidence bias__
list plain
- @ov2 Overrating __@ov2b your own knowledge__
- @ov3 Five years on this client, // assumes __@ov3b nothing changed__
- @ov4 Skips a walkthrough, // __@ov4b=yellow misses a new ERP__
small @ov4 ERP: enterprise resource planning system
--- @au
# Automation bias trusts __@ti3 the clean printout__
[left 42]
image ai-schedule-magnifier 4:3 w=510
[right]
big __@au1* Automation bias__
list plain
- @au2 Over-relying on __@au2b systems, // analytics, or AI tools__
- @au3 AI matches __@au3b 100% of inventory__
- @au4 Trap: left out // __@au4b=yellow* the second warehouse__
small @au2 AI: artificial intelligence
--- @ask
# Ask one question of __@ti4 every system report__
[left 38]
image desk 1:1 w=470
[right]
big @q1 How do I know this is // __@q1b* complete and accurate__?
list
- (v@q2) @q2 Agree the total to // __@q2b the general ledger__
- (v@q3) @q3 Test the logic on // __@q3b a sample of items__
- (x@q4) @q4 Never trust output just // because __@q4b=yellow software built it__
```

Three more unconscious biases show up on the same audit. [av] First is [ti1] availability bias: [av1] overweighting information that is [av1b] recent or vivid. [av2] Nora just read a vivid story about [av2b] hospital payroll fraud. [av3] Even though Grizzly is an unrelated pump maker with flat payroll, she pours extra hours into [av3b] quiet payroll instead of receivables. [ov] Second is [ov1] overconfidence bias: [ov2] overestimating [ov2b] your own knowledge or accuracy. [ov3] After five years on Grizzly, Nora assumes [ov3b] nothing changed [ov4] and [ti2] skips a planned walkthrough, missing a brand-new enterprise resource planning system, or [ov4b] ERP. [au] Third is [au1] automation bias: [au2] over-relying on [au2b] systems, analytics, or artificial intelligence, or AI. [au3] An AI tool reconciles [au3b] 100% of Grizzly's inventory aging sheet. [ti3] The printout looks crisp, [au4] until you realize it skipped [au4b] the second warehouse. [ask] For [ti4] every system or AI report, ask one neutral question: [q1] how do I know this is [q1b] complete and accurate? [q2] Agree totals to [q2b] the general ledger, [q3] and test the logic on [q3b] a sample. [q4] Never accept numbers just because [q4b] software built them.

## Gather risk evidence without bias (unbiased)

```screen
# Risk assessment cannot lean __@ti1 toward agreement__
[left 38]
image review-talk 1:1 w=480
[right]
big @u1 GAAS rule for risk assessment
list plain
- @u2 Not biased toward // __@u2b* corroborative evidence__
- @u3 Not biased toward excluding // __@u3b* contradictory evidence__
- @u4 Only interviewing the CFO // __@u4b=yellow leans one way__
--- @src
# Pull from __@ti2 inside and outside__ accounting
buckets h=190
- @in ![factory] Inside the company
  - @in1 Sales managers
  - @in2 In-house legal counsel
  - @in3 Internal auditors
- @ex ![newspaper] Outside the company
  - @ex1 Trade publications
  - @ex2 Industry data and news
  - @ex3 Regulators and analysts
--- @fnd
# What those extra sources __@ti3 uncovered__
[left 60]
doc Risk note ;; Grizzly Manufacturing Inc.
- @fd1 CFO | New rival had __@fd1b=yellow no effect__
- @fd2 Sales staff | __@fd2b Deep price cuts__
- @fd3 Trade press | Pump prices __@fd3b falling fast__
- (total) @fd4 Audit risk | __@fd4b* Inventory over NRV__
[right]
text @fd5 Contrary clues are // __@fd5b the first sign of risk__
small @fd4 NRV: net realizable value
```

Skepticism is not just a mindset. [u1] GAAS builds it into how you gather risk information. [u2] Risk assessment procedures cannot be biased toward [u2b] corroborative evidence, [u3] or toward excluding [u3b] contradictory evidence. Planning cannot [ti1] lean toward agreement. [u4] If Grizzly's CFO says a new rival had no effect, interviewing only the CFO and controller [u4b] hears one side, and getting it in writing just repeats the same source. [src] Instead, draw from sources [ti2] inside and outside accounting. [in] Inside Grizzly, talk to [in1] sales managers, [in2] in-house legal counsel, and [in3] internal auditors. [ex] Outside, read [ex1] trade publications, [ex2] industry data and news, [ex3] plus regulator and analyst reports. [fnd] Look what those sources [ti3] uncovered. [fd1] The CFO said the rival had [fd1b] no effect. [fd2] Yet sales managers reported [fd2b] deep price cuts, [fd3] and trade journals showed prices [fd3b] falling fast. [fd4] Now the team spots a real risk that inventory sits [fd4b] above net realizable value, or NRV. [fd5] Contrary evidence is not a nuisance; it is [fd5b] the first sign of risk.

## Threats and deadlines push too (pressure)

```screen
# Two relationship threats erode __@ti1 skepticism__
buckets h=190
- @t1 ![coins] __@t1b* Self-interest__
  - @t1c Huge share of firm fees
  - @t1d Reluctant to raise // __@t1e hard issues__
- @t2 ![review-talk] __@t2b* Familiarity__
  - @t2c Long friendship with CFO
  - @t2d Accepts answers // __@t2e=yellow too easily__
--- @th2
# Two more threats push teams __@ti2 to back down__
buckets h=190
- @t3 ![fires-auditor] __@t3b* Undue influence__
  - @t3c CEO hints at // replacing the firm
  - @t3d Pressures team // __@t3e=yellow to give in__
- @t4 ![own-mirror] __@t4b* Self-review__
  - @t4c Auditing the firm's // own inventory model
  - @t4d Rarely looks hard for // __@t4e=yellow own mistakes__
--- @pr
# Three __@ti3 engagement pressures__ hit the team
[left 38]
image overtime 1:1 w=480
[right]
list plain
- @p1 __@p1b Fee pressure__ and tight budgets
- @p2 __@p2b Deadline pressure__ to finish fast
- @p3 Desire to keep __@p3b a profitable client__
text @p4 None of these is __@p4b=yellow* an excuse__ // to skip required evidence
--- @cut
# What a __@ti4 rigid budget cut__ looks like
svg h=390
<text x="0" y="42" data-at="h1">Year 1 actual</text><bar x="380" y="4" width="840" class="gray" data-at="h1" /><text x="1250" y="42" data-at="h1" ring="h1b=black">400 hrs</text>
<text x="0" y="176" data-at="h2">Year 2 budget (-5%)</text><bar x="380" y="138" width="798" class="dark" data-at="h2" /><text x="1208" y="176" data-at="h2" ring="h2b=black">380 hrs</text>
<text x="0" y="310" data-at="h3">Year 2 risk needs</text><bar x="380" y="272" width="966" class="green" data-at="h3" /><text x="1376" y="310" data-at="h3" ring="h3b">460 hrs</text>
text @h4 Cutting hours by 5% leaves an __@h4b=yellow 80-hour gap__ // right where Year 2 risk grew
```

Ethical threats erode [ti1] skepticism right alongside independence. [t1] Heavy fee dependence on Grizzly creates [t1b] a self-interest threat: [t1c] when one client pays a big slice of firm revenue, [t1d] teams hesitate to raise [t1e] hard issues. [t2] A long friendship with the CFO creates [t2b] familiarity: [t2c] you like the person, [t2d] so explanations go down [t2e] too easily. [th2] Two more threats push teams [ti2] to back down. [t3] A CEO hinting the firm may be replaced creates [t3b] undue influence, [t3c] also called intimidation, [t3d] pressuring the auditor [t3e] to give in. [t4] And auditing an inventory model your own firm built creates [t4b] self-review: [t4c] people rarely look hard [t4d] for [t4e] their own mistakes. [pr] Add three everyday [ti3] engagement pressures: [p1] [p1b] fee pressure and tight budgets, [p2] [p2b] tight deadlines, [p3] and wanting to keep [p3b] a profitable client. [p4] None of them is ever [p4b] an excuse to skip sufficient appropriate evidence. [cut] See what [ti4] a rigid budget does. [h1] Year 1 took [h1b] 400 hours. [h2] For Year 2, Bear Partners cuts every budget 5%, to [h2b] 380 hours. [h3] Yet Grizzly's new software and overdue customers need [h3b] 460 hours. [h4] That [h4b] 80-hour squeeze pushes staff straight toward shortcuts.

## What the firm has to change (firm)

```screen
# One auditor cannot fix __@ti1 firm-wide incentives__
[left 38]
image budget-blueprint-desk 1:1 w=480
[right]
big @q1 Quality management standards
list plain
- @q2 Nonissuers: __@q2b* AICPA SQMS 1__ // (Statement on Quality Management // Standards 1)
- @q3 Issuers: __@q3b* PCAOB QC 1000__ // (Public Company Accounting // Oversight Board)
text @q4 Both put responsibility on // __@q4b firm leadership and culture__
--- @lv1
# Firm lever 1: tie __@ti2 resources to risk__
[left 38]
image calendar 1:1 w=460
[right]
big __@l1* Priorities and resources__
list plain
- @l1a Quality guides __@l1b financial // and operational priorities__
- @l1c Plan hours and staffing from // __@l1d* each audit's risks__
- @l1e Never last year's hours // __@l1f=yellow minus a flat cut__
--- @lv2
# Firm lever 2: tie __@ti3 pay to quality__
[left 38]
image coins 1:1 w=460
[right]
big __@l2* Evaluations and incentives__
list plain
- @l2a Recognize quality in // __@l2b reviews, pay, and promotions__
- @l2c Count __@l2d inspection results__ // and hard judgments
- @l2e Never reward __@l2f=yellow billings // and retention alone__
--- @bad
# Spot the __@ti4=yellow wrong fixes__ on the exam
list
- (x@x1) @x1 Send a memo saying __@x1b=yellow "quality comes first"__
- (x@x2) @x2 Raise every budget 5% __@x2b=yellow the same way__
- (x@x3) @x3 Exceed budget only with __@x3b=yellow client fee approval__
- (x@x4) @x4 Pay bonuses for __@x4b=yellow finishing under budget__
- (v@x5) @x5 Tie hours to risk, and __@x5b* tie pay to quality__
```

An individual auditor cannot fix [ti1] firm-wide incentives alone. [q1] So quality management standards put the duty on the firm. [q2] For nonissuers, the American Institute of CPAs, or AICPA, issues Statement on Quality Management Standards 1, or [q2b] SQMS 1. [q3] For issuers, the Public Company Accounting Oversight Board sets parallel expectations under [q3b] PCAOB QC 1000. [q4] Both require [q4b] firm leadership and culture to put quality ahead of commercial pressure. [lv1] First, tie [ti2] [l1] resources to risk. [l1a] Quality must guide the firm's [l1b] financial and operational priorities. [l1c] Hours and staffing must reflect [l1d] each engagement's assessed risks, [l1e] not last year's hours [l1f] minus a flat cut. [lv2] Second, tie [ti3] [l2] pay to quality. [l2a] Hold personnel accountable through timely [l2b] evaluations, pay, and promotions, [l2c] rewarding strong [l2d] inspection results and tough calls, [l2e] not [l2f] billings and client retention alone. [bad] Spot [ti4] the wrong fixes on the exam. [x1] A memo saying [x1b] "quality comes first" changes nothing. [x2] Raising every budget 5% [x2b] the same way still ignores risk. [x3] Waiting for [x3b] client fee approval puts fees first. [x4] Bonuses for [x4b] finishing under budget reward cutting corners. [x5] Only risk-based hours and [x5b] quality-based pay fix the incentive.

## Structure beats good intentions (structure)

```screen
# Telling people "be less biased" __@ti1=yellow fails__
cards h=200
- @st1 ![audit-team-brainstorm] __@st1b* Brainstorm__ ;; Invite competing // explanations
- @st2 ![plan] __@st2b* Opposite view__ ;; Assign a challenger, // set criteria first
- @st3 ![second-partner-review] __@st3b* Outside eyes__ ;; Consult specialists, // use quality review
--- @op
# How the opposite view breaks __@ti2 anchoring__
stairs
- @fk1 Argue the allowance // is too small? | @fk1b No > __@fk1c=yellow Stay at $100,000__
- @fk2 Rebuild from Year 2 // aging facts? | @fk2b No > __@fk2c=yellow Miss $180,000__
- @fk3 (end) __@fk3b* $290,000 allowance__
- @fk4 (note) Grounded in Year 2 facts
--- @doc
# Document what __@ti3 pointed the other way__
[left 60]
doc Workpaper memo ;; Inventory, Year 2
- @d1 Initial view | Fairly stated
- @d2 Contrary clue | __@d2b=yellow Obsolete pumps email__
- @d3 Follow-up | Written off Dec. 31
- (total) @d4 File rule | __@d4b* Keep and document__
[right]
image workpaper-review-notes 1:1 w=360
text @d5 Even when the answer // __@d5b stands unchanged__
--- @sh
# Why shortcuts fail __@ti4 the file test__
[left 38]
image filing-cabinet 1:1 w=460
[right]
list
- (x@sh1) @sh1 Do not __@sh1b=yellow remove__ a resolved // contrary email
- (x@sh2) @sh2 Do not __@sh2b=yellow roll forward__ // last year's workpapers
- (v@sh3) @sh3 Show __@sh3b* how the team addressed__ // every significant inconsistency
```

Because biases are unconscious, telling auditors to be less biased [ti1] fails. Structure works. [st1] Hold team [st1b] brainstorming sessions that invite competing explanations. [st2] Set explicit decision criteria up front, and assign someone to argue [st2b] the opposite view. [st3] Consult on tough matters, and bring in [st3b] outside eyes, like an engagement quality reviewer. [op] Watch that structure break [ti2] anchoring on Grizzly's allowance. [fk1] Assign a challenger to argue the allowance is too small; otherwise [fk1b] the team [fk1c] stays anchored to $100,000. [fk2] That forces a rebuild from Year 2 credit facts, instead of [fk2b] [fk2c] missing the $180,000 gap. [fk3] The result is [fk3b] $290,000, [fk4] grounded in current evidence. [doc] One last rule pushes back against shortcuts: when information is inconsistent with your final conclusion on a significant matter, document [ti3] how you addressed it. [d1] Say Nora concludes inventory is fairly stated, [d2] then finds [d2b] an email about obsolete pumps. [d3] She verifies Grizzly already wrote them off before year-end. [d5] The conclusion [d5b] stands unchanged. [d4] Still, you [d4b] document the resolution in the file. [sh] That is [ti4] the file test. [sh1] Never [sh1b] pull a resolved email out of the workpapers, [sh2] and never blindly [sh2b] roll forward last year's file. [sh3] Show [sh3b] how the team resolved every significant inconsistency.

## Five traps, and how to beat them (recap)

```screen
# How to spot and counter __@ti1 audit bias__
recap
- @r1 :anchor: Anchoring | Rebuild from __@r1b* current facts__, not last year
- @r2 :check-check: Confirmation | Investigate __@r2b* every exception__
- @r3 :cpu: Three more traps | __@r3b* Availability, overconfidence, automation__
- @r4 :compass: Risk assessment | Gather __@r4b* inside and outside__ evidence
- @r5 :briefcase: Firm incentives | __@r5b* SQMS 1 and QC 1000__: risk hours, quality pay
- @r6 :file-text: Safeguards | Use __@r6b* structure__, and document contrary clues
```

Here is the whole playbook for [ti1] audit bias. [r1] For anchoring, rebuild estimates from [r1b] current facts instead of last year's number. [r2] For confirmation bias, investigate [r2b] every exception instead of cheering matches. [r3] Watch for [r3b] availability, overconfidence, and automation bias, and always test system reports for completeness and accuracy. [r4] Build risk assessment from [r4b] inside and outside sources so contrary clues surface. [r5] Under [r5b] SQMS 1 and QC 1000, firms tie hours to risk and pay to quality. [r6] And counter unconscious bias with [r6b] structure, while documenting how every significant contrary clue was resolved.

## Where to go next (outro)

Good auditors do not assume they are immune to bias; they build teams and habits that catch it early. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] Next time, we see who sets the auditing rulebooks, AICPA, PCAOB, and GAO, and what every audit under GAAS must do. [date] See you there.
