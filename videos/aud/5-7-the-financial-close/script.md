---
number: 5.7
title: The financial close
subtitle: Journal entries, consolidations, and one-time transactions
bear: hourglass
voice: Rob
spoken: shine
links: Business Processes and Walkthroughs: the chapter, practice questions, and simulations
---

## Where every number lands (hook)

```screen
# Every daily process stops __@ti1 at the subledger__
[left 38]
image books-close 1:1 w=480
[right]
big Financial close and reporting
list plain
- @cl1 Moves subledger totals into // __@cl1b* the general ledger__
- @cl2 Posts __@cl2b* adjusting and consolidating__ entries
- @cl3 Builds the statements and __@cl3b disclosures__
--- @why
# Why fraud loves __@ti2 the financial close__
cards h=200
- @c1 ![ledger] __@c1b* Manual entries__ ;; Outside daily flow
- @c2 ![exhibits] __@c2b* Topside entries__ ;; Late spreadsheets
- @c3 ![warehouse] __@c3b* One-time deals__ ;; Daily controls skip them
--- @ev
# Significant in __@ti3 every single audit__
[left 38]
image top-down-control-funnel 1:1 w=480
[right]
list plain
- @ev1 Every account and footnote // __@ev1b passes through it__
- @ev2 Evaluate journal entry controls // even in a __@ev2b* substantive audit__
- @ev3 Management override usually // enters __@ev3b=yellow* right here__
```

Daily processes like sales, purchasing, and payroll all stop [ti1] at the subledger. Then comes the financial close. [cl1] It pulls subledger totals into [cl1b] the general ledger, [cl2] posts [cl2b] adjusting and consolidating entries, [cl3] and builds the financial statements and [cl3b] footnote disclosures. [why] It's also why fraud loves [ti2] the financial close. [c1] [c1b] Manual entries run outside the daily flow. [c2] [c2b] Topside entries happen late in spreadsheets, in senior hands. [c3] And [c3b] one-time deals bypass routine controls completely. [ev] That's why the financial close is significant in [ti3] every single audit. [ev1] Every balance and footnote [ev1b] passes through it. [ev2] Even on a 100% [ev2b] substantive audit, you still evaluate journal entry controls, [ev3] because management override usually enters [ev3b] right here. [title] In this video, we'll trace [polar] Polar Holdings Inc.'s close from subledgers to statements, [tiers] separate standard, manual, and topside entries, and [stds] compare private and public rules. Then we'll [walk] catch a close design flaw, [elim] eliminate an intercompany sale, and [nonr] audit two nonroutine deals daily controls never touch.

## Polar Holdings Inc.'s close flow (polar)

```screen
# Meet __@ti1 Polar Holdings Inc.__
[left 38]
image shops 1:1 w=480
[right]
big Polar Holdings Inc.
list plain
- @sub Public parent with __@subb 3 food subsidiaries__
- @pca Integrated audit: __@pcab* PCAOB standards__
- @bp Audited by __@bpb Bear Partners LLP__
small @ai0 We compare __@ai0b AICPA rules__ for private companies alongside each step
--- @flow
# Four stages from __@ti2 subledgers to statements__
svg h=370
<trail y="152" stops="f1 190, f2 610, f3 1020, f4 1430" />
<g data-at="f1"><icon name="database" x="190" y="30" size="80" /><text x="190" y="236" text-anchor="middle" font-weight="500">3 subledgers</text><text class="ax" x="190" y="296" text-anchor="middle">ERP sales,</text><text class="ax" x="190" y="346" text-anchor="middle">bills, payroll</text></g>
<g data-at="f2"><icon name="book-open" x="610" y="30" size="80" /><text x="610" y="236" text-anchor="middle" font-weight="500" hl="f2b">General ledger</text><text class="ax" x="610" y="296" text-anchor="middle">Manual year-end</text><text class="ax" x="610" y="346" text-anchor="middle">adjustments</text></g>
<g data-at="f3"><icon name="table-2" x="1020" y="30" size="80" /><text x="1020" y="236" text-anchor="middle" font-weight="500" hl="f3b">Consolidation</text><text class="ax" x="1020" y="296" text-anchor="middle">Eliminations and</text><text class="ax" x="1020" y="346" text-anchor="middle">topside entries</text></g>
<g data-at="f4"><icon name="file-text" x="1430" y="30" size="80" /><text x="1430" y="236" text-anchor="middle" font-weight="500" hl="f4b">Statements</text><text class="ax" x="1430" y="296" text-anchor="middle">Balances and</text><text class="ax" x="1430" y="346" text-anchor="middle">disclosures</text></g>
small ERP: enterprise resource planning
--- @hand
# Watch every __@ti3 manual hand-off__
[left 38]
image servers 1:1 w=480
[right]
list plain
- @hd1 Inside the ERP, daily totals // __@hd1b post automatically__
- @hd2 At close, trial balances export // to __@hd2b=yellow* a spreadsheet__
- @hd3 Hand-offs are where numbers // __@hd3b=yellow drop, double, or change__
--- @ind
# Both direct and __@ti4 indirect data__ feed the close
buckets h=200
- @in1 ![ledger] Direct flows
  - @in1b Subledger postings and // __@in1c* journal entries__
  - @in1d Become amounts on the face
- @in2 ![notes] Indirect flows
  - @in2b Aging schedules and // __@in2c* disclosure tables__
  - @in2d Drive estimates and footnotes
```

Meet [ti1] Polar Holdings Inc. [sub] It's a public parent company with [subb] three food and cold-storage subsidiaries: North, South, and Cold Storage. [pca] Because it's an issuer, [pcab] PCAOB standards govern its integrated audit, [bp] performed by [bpb] Bear Partners LLP. [ai0] We'll compare [ai0b] AICPA rules for private companies at every step. [flow] Trace Polar's close across [ti2] four stages. [f1] Daily sales, bills, and payroll run inside the ERP, or enterprise resource planning system, across three subledgers. [f2] Those feed [f2b] the general ledger, where accountants add manual year-end adjustments. [f3] Next, trial balances move into [f3b] consolidation spreadsheets for eliminations and topside entries. [f4] Finally, those produce [f4b] the financial statements and disclosures. [hand] Look closely at [ti3] every manual hand-off. [hd1] Inside the ERP, routine entries [hd1b] post automatically with a clean audit trail. [hd2] At close, exporting trial balances into [hd2b] a spreadsheet creates a manual hand-off [hd3] where numbers easily [hd3b] drop, double, or change. [ind] Map both direct and [ti4] indirect data. [in1] Direct flows are postings and [in1b] [in1c] journal entries that [in1d] become line items. [in2] Indirect flows are aging reports and [in2b] [in2c] disclosure tables that [in2d] drive estimates and footnotes.

## Three tiers of journal entries (tiers)

```screen
# Not all entries carry __@ti1 the same risk__
cards h=200
- @t1 ![servers] __@t1b* Standard__ ;; Automated subledgers
- @t2 ![ledger] __@t2b* Nonstandard__ ;; Manual accruals and fixes
- @t3 ![exhibits] __@t3b* Topside__ ;; Outside the ledger
--- @std
# Tier one: __@ti2 standard automated entries__
[left 38]
image servers 1:1 w=480
[right]
list plain
- @st1 High volume: daily sales, // purchases, and __@st1b payroll__
- @st2 Posted __@st2b automatically__ from subledgers
- @st3 Guarded by automated edits // and __@st3b* IT general controls__
--- @non
# Tier two: __@ti3 nonstandard manual entries__
[left 38]
image ledger 1:1 w=480
[right]
list plain
- @no1 Accruals, estimates, error fixes, // and __@no1b one-time deals__
- @no2 Keyed by hand near __@no2b* period-end__
- @no3 Higher risk of error or // __@no3b=yellow* management override__
--- @top
# Tier three: __@ti4=yellow topside spreadsheet entries__
[left 38]
image exhibits 1:1 w=480
[right]
list plain
- @tp1 Entered straight into __@tp1b=yellow consolidation spreadsheets__
- @tp2 Never pass through the // __@tp2b* ERP general ledger__
- @tp3 Late, senior-level, and rarely // checked by __@tp3b automated controls__
```

Every journal entry sits in one of three tiers, and they never carry [ti1] the same risk. [t1] [t1b] Standard entries run through subledgers. [t2] [t2b] Nonstandard entries are keyed manually. [t3] [t3b] Topside entries sit outside the ledger altogether. [std] Tier one covers [ti2] standard automated entries. [st1] Thousands of daily sales, purchases, and [st1b] payroll runs [st2] post [st2b] automatically from subledgers, [st3] guarded by application edits and [st3b] IT general controls. [non] Risk climbs sharply at tier two: [ti3] nonstandard manual entries. [no1] Accruals, reserves, error fixes, and [no1b] one-time deals [no2] get keyed by hand near [no2b] period-end, [no3] opening the door to error or [no3b] management override. [top] Risk peaks at tier three: [ti4] topside spreadsheet entries. [tp1] Senior staff enter these straight into [tp1b] consolidation spreadsheets. [tp2] They never touch the [tp2b] ERP general ledger, [tp3] happen late, and skip [tp3b] automated controls altogether.

## AICPA versus PCAOB close rules (stds)

```screen
# Nonissuers under __@ti1 AICPA standards__
[left 38]
image audit 1:1 w=480
[right]
big Always evaluate journal entry controls
list plain
- @ai1 Identify controls over __@ai1b* journal entries__, // including nonstandard entries
- @ai2 Evaluate __@ai2b* design__ and verify __@ai2c* implementation__
- @ai3 Required even in a __@ai3b* substantive audit__
--- @inq
# Inquiry alone __@ti2=yellow never proves implementation__
cards h=200
- @iq1 ![review-talk] __@iq1b* Inquiry__ ;; Ask how it works
- @iq2 ![audit] __@iq2b* Inspection__ ;; Check signed approvals
- @iq3 ![workpaper-review-notes] __@iq3b* Observation__ ;; Watch or redo the step
text @iq4 Always pair inquiry with __@iq4b* at least one other procedure__
--- @pc1
# Issuers: PCAOB period-end review, __@ti3 part one__
doc Period-end financial reporting ;; Polar Holdings Inc.
- @p1 __@p1b* Inputs and outputs__ | Subledgers, ledger, statements, notes
- @p2 __@p2b* IT involvement__ | Where ERP stops and spreadsheets start
- @p3 __@p3b* Participants__ | Controller, CFO, and subsidiary heads
--- @pc2
# Issuers: PCAOB period-end review, __@ti4 part two__
doc Period-end financial reporting ;; Polar Holdings Inc.
- @p4 __@p4b* Locations involved__ | North, South, and Cold Storage
- @p5 __@p5b* Adjusting entries__ | Recurring, nonrecurring, topside, eliminations
- @p6 __@p6b* Oversight__ | Management, board, and audit committee
--- @cmp
# One close, __@ti5 two rulebooks__
table Requirement | Nonissuers (AICPA) | Issuers (PCAOB)
- @cm1 Close controls | Always evaluate __@cm1b* journal controls__ | Evaluate full __@cm1c* period-end process__
- @cm2 Substantive audit? | Still check __@cm2b design and use__ | Integrated audit also tests controls
- @cm3 Inquiry alone? | __@cm3b=yellow Never enough__ | __@cm3c=yellow Never enough__
```

Now compare what the two rulebooks require. [ai1] For a private nonissuer under [ti1] AICPA standards, the auditor must always identify controls over [ai1b] journal entries, including nonstandard entries for unusual events. [ai2] You evaluate [ai2b] design and verify [ai2c] implementation, [ai3] even when planning a 100% [ai3b] substantive audit with zero reliance on controls. [inq] Remember the golden rule of walkthroughs: inquiry alone [ti2] never proves implementation. [iq1] [iq1b] Inquiry asks how the control works, [iq2] [iq2b] inspection checks records like signed approvals, [iq3] and [iq3b] observation or reperformance watches or redoes the step. [iq4] Always pair inquiry with [iq4b] at least one other procedure. [pc1] For Polar Holdings, an issuer in an integrated audit, PCAOB standards require evaluating the entire period-end financial reporting process. [ti3] Part one covers [p1] [p1b] inputs, procedures, and outputs, [p2] the extent of [p2b] IT involvement, [p3] and who from management [p3b] participates. [pc2] [ti4] Part two covers [p4] the [p4b] locations involved, [p5] all types of [p5b] adjusting and consolidating entries, [p6] and [p6b] oversight by management, the board, and the audit committee. [cmp] Side by side, [ti5] both rulebooks lock down the close: [cm1] AICPA targets [cm1b] journal controls while PCAOB covers the full [cm1c] period-end process; [cm2] design and implementation apply even in [cm2b] a substantive audit; [cm3] and inquiry alone is [cm3b] [cm3c] never enough under either standard.

## Catching a close design flaw (walk)

```screen
# What good close controls __@ti1 look like__
doc Well-designed journal entry controls ;; Bear Partners LLP benchmark
- @gd1 Support | Underlying memo or contract attached
- @gd2 Segregation | __@gd2b* ERP blocks__ preparer from posting own entry
- @gd3 Approval | Independent reviewer checks support first
- @gd4 Tie-out | __@gd4b* Spreadsheet reconciled__ back to ledger
--- @flw
# What our walkthrough caught __@ti2=yellow at Cold Storage__
[left 38]
image no-review 1:1 w=480
[right]
big Design flaws found
list plain
- @fl1 Subsidiary controller can both // __@fl1b=yellow draft and post__ entries
- @fl2 Topside entries under $250,000 // need __@fl2b=yellow* no CFO review__
- @fl3 No tie-out checks spreadsheet // edits against __@fl3b the ledger__
--- @spl
# Split entries slide __@ti3=yellow under the $250,000 line__
stack max=600000
- @sp1 gray 200000 $200,000 ;; Entry 1
- @sp2 gray 200000 $200,000 ;; Entry 2
- @sp3 green 200000 $200,000 ;; __@sp3b=yellow Entry 3__
- (mark) @sp4 250000 Review threshold: $250,000
text @sp5 __@sp5b=yellow* $600,000__ posted with zero independent review
--- @chk
# Is Cold Storage's close control __@ti4=yellow effectively designed__?
fork
- @fk1 Are topside entries logged // in the __@fk1b close spreadsheet__? ;; All three entries appear on file | No > Missing audit trail
- @fk2 (no) Does a second person review // __@fk2b every manual entry__? ;; Same controller drafts and posts; under $250,000 skips CFO | @fk3 No > __@fk3b=yellow* Design fails: expand testing__
- (end) Control is effectively designed
--- @rel
# Broken close controls weaken __@ti5 data reliability__
[left 38]
image board 1:1 w=480
[right]
list plain
- @rl1 Close schedules are __@rl1b* client-produced data__
- @rl2 Weak close controls mean we // __@rl2b=yellow cannot rely on them__
- @rl3 Tell the audit committee and // __@rl3b* expand entry testing__
```

Walk a manual entry through Polar's close. [gd1] Good design [ti1] requires support attached to every entry, [gd2] an [gd2b] ERP block stopping preparers from posting their own work, [gd3] independent review before posting, [gd4] and a [gd4b] tie-out reconciling every spreadsheet back to the ledger. [flw] Now see what our walkthrough caught [ti2] at the Cold Storage subsidiary. [fl1] The subsidiary controller can both [fl1b] draft and post entries. [fl2] Topside adjustments under $250,000 need [fl2b] no CFO review. [fl3] And nobody ties spreadsheet edits back to [fl3b] the ledger. [spl] Look how easily someone beats that rule: [ti3] split the adjustment. [sp1] Post $200,000 once, [sp2] $200,000 twice, [sp3] and [sp3b] $200,000 a third time, every piece sitting below [sp4] the $250,000 line. [sp5] That pushes [sp5b] $600,000 straight into the statements with zero review. [chk] Walk down the fork: is Cold Storage's close control [ti4] effectively designed? [fk1] Are the entries logged in the [fk1b] close spreadsheet? Yes. [fk2] Does an independent second person review [fk2b] every manual entry? [fk3] No, [fk3b] design fails, and we must expand testing. [rel] That flaw damages [ti5] data reliability. [rl1] Consolidation schedules and disclosure tables are [rl1b] information produced by the entity. [rl2] Because close controls broke down, we [rl2b] cannot rely on them, [rl3] so we tell the audit committee and [rl3b] expand substantive journal entry testing.

## Eliminating an intercompany sale (elim)

```screen
# One sale __@ti1 inside Polar Holdings Inc.__
[left 38]
image handover 1:1 w=480
[right]
table North sells frozen goods to South | Amount
- @el1 Intercompany sale price | ((@el1b=black $1,200,000))
- @el2 North's cost | $900,000
- (total) @el3 Intercompany markup | ((@el3b $300,000))
text @el4 Half sits __@el4b* unsold in South's freezer__ on December 31
--- @je
# The consolidating entry __@ti2 removes both__
journal December 31, Year 2 (Consolidation)
- @j1 Dr Sales revenue | 1,200,000
- @j2 Cr Cost of goods sold | 1,050,000
- @j3 Cr Inventory (unrealized profit) | 150,000
text @j4 Half of the $300,000 markup equals __@j4b* $150,000 unrealized profit__
--- @rev
# If a spreadsheet link __@ti3=yellow drops the elimination__
bridge h=420 $
- @rv1 (start) Combined // revenue | ((@rv1b=black 28200000))
- @rv2 Eliminate // inside sale | -1200000
- @rv3 (total) Consolidated // revenue | ((@rv3b 27000000))
text @rv4 Skipping this entry overstates revenue by __@rv4b=yellow* $1,200,000__
--- @inc
# Consolidated profit drops __@ti4 to real earnings__
columns h=410 $ lines=1
- (legend) green Polar Holdings Inc. pretax income
- @ic1 gray Before elimination | ((@ic1b=black 3150000))
- @ic2 green After elimination | ((@ic2b 3000000))
text @ic3 Missing that $150,000 elimination inflates both __@ic3b* inventory and profit__
```

Consolidation spreadsheets also carry intercompany eliminations. Look at one sale [ti1] inside Polar Holdings. [el1] Subsidiary North sold [el1b] $1,200,000 of frozen food to Subsidiary South. [el2] North's original cost was $900,000, [el3] leaving a [el3b] $300,000 internal markup. [el4] On December 31, half of those goods still sit [el4b] unsold in South's freezer. [je] A consolidated group cannot earn profit by selling to itself, so the consolidating entry [ti2] removes both the sale and the unrealized profit. [j1] Debit sales revenue $1,200,000. [j2] Credit cost of goods sold $1,050,000. [j3] And credit inventory $150,000, [j4] because half of the $300,000 markup is [j4b] $150,000 of unrealized profit. [rev] See what happens if a broken spreadsheet link [ti3] drops that elimination. [rv1] Combined revenue starts at [rv1b] $28,200,000. [rv2] Eliminating the $1,200,000 internal sale brings [rv3] consolidated revenue down to [rv3b] $27,000,000. [rv4] Skipping it inflates revenue by [rv4b] $1,200,000. [inc] Profit takes a hit too. [ic1] Combined pretax income starts at [ic1b] $3,150,000, [ic2] then drops [ti4] to real earnings of [ic2b] $3,000,000. [ic3] Leave out that topside entry, and both [ic3b] ending inventory and profit stay overstated by $150,000.

## Nonroutine transactions bypass daily controls (nonr)

```screen
# Routine versus __@ti1 nonroutine transactions__
table Feature | Routine transactions | Nonroutine transactions
- @rt1 Frequency | Daily, high volume | __@rt1b* Rare__: unusual size or nature
- @rt2 Processing | Automated ERP cycles | __@rt2b* Manual journal entry__
- @rt3 Controls | Order-to-cash, three-way match | __@rt3b* Financial close review__
--- @two
# Two deals Polar Holdings Inc. __@ti2 rarely makes__
buckets h=200
- @nr1 ![warehouse] Warehouse sale
  - @nr1b First property sale in 10 years
  - @nr1c Recorded by __@nr1d* manual entry__
- @nr2 ![gavel] Patent settlement
  - @nr2b Paid __@nr2c $800,000__ to end lawsuit
  - @nr2d Outside every daily system
--- @wh
# One property sale adds __@ti3 $1,300,000 of gain__
[left 38]
image warehouse 1:1 w=480
[right]
stack max=4500000 Warehouse sold for $4,500,000
- @wh1 gray 3200000 $3,200,000 ;; Carrying value
- @wh2 green 1300000 __@wh2b* $1,300,000__ ;; Recorded gain
text @wh3 Unusual in __@wh3b* size or nature__, so it occurs rarely
--- @why
# Why nonroutine deals carry __@ti4 higher error risk__
cards h=200
- @wy1 ![boss] __@wy1b* Management choice__ ;; Picks the accounting
- @wy2 ![ledger] __@wy2b* Manual handling__ ;; Keyed by hand
- @wy3 ![law-books] __@wy3b* Complex rules__ ;; Tricky GAAP math
text @wy4 Hard to build __@wy4b routine controls__ over rare events
--- @skip
# Routine controls __@ti5=yellow never touch__ a warehouse sale
table Polar Holdings Inc. control | Catches warehouse gain error?
- @sk1 ERP three-way match | @sk1b __@sk1c=yellow No__: vendor bills only
- @sk2 ERP customer credit check | @sk2b __@sk2c=yellow No__: sales orders only
- @sk3 Monthly AR subledger tie-out | @sk3b __@sk3c=yellow No__: trade receivables only
- @sk4 CFO review of contract and entry | @sk4b __@sk4c* Yes__: close control
small AR: accounts receivable
--- @four
# Four questions for every __@ti6 nonroutine deal__
doc Auditing nonroutine transactions ;; Bear Partners LLP
- @fr1 __@fr1b* Identified__ | How does accounting learn it happened?
- @fr2 __@fr2b* Accounting__ | Who chooses the GAAP treatment?
- @fr3 __@fr3b* Prepared__ | How is the manual entry drafted?
- @fr4 __@fr4b* Reviewed__ | Who checks contract and entry first?
--- @ctl
# The control that protects __@ti7 a one-time deal__
[left 38]
image signing 1:1 w=480
[right]
big Independent pre-posting review
list plain
- @ct1 Controller drafts entry from // __@ct1b signed sale contract__
- @ct2 Qualified independent reviewer // checks __@ct2b* contract and entry__
- @ct3 Review happens __@ct3b* before posting__
- @ct4 Auditor inspects contract and // __@ct4b proof of review__
```

Now contrast routine transactions with [ti1] nonroutine transactions. [rt1] Routine sales and bills happen daily, while nonroutine deals are [rt1b] rare and unusual in size or nature. [rt2] Routine deals run inside the ERP, while nonroutine deals enter by [rt2b] manual journal entry. [rt3] And routine controls give way to [rt3b] financial close reviews. [two] Look at two deals Polar Holdings [ti2] rarely makes. [nr1] It sold a cold-storage warehouse, [nr1b] its first property sale in ten years, [nr1c] booked by [nr1d] manual entry. [nr2] It also paid [nr2b] [nr2c] $800,000 to settle a patent lawsuit, [nr2d] outside every daily system. [wh] Check the warehouse math: sold for $4,500,000 [wh1] against a $3,200,000 carrying value, [wh2] booking a [ti3] [wh2b] $1,300,000 gain. [wh3] Because it's unusual in [wh3b] size or nature, daily controls never see it. [why] Four traits give nonroutine deals [ti4] higher risk: [wy1] more [wy1b] management intervention in choosing the accounting, [wy2] more [wy2b] manual handling, [wy3] more [wy3b] complex calculations, [wy4] and difficulty building [wy4b] routine controls for rare events. [skip] Watch this classic exam trap: daily controls [ti5] never touch that warehouse sale. [sk1] The ERP three-way match? [sk1b] [sk1c] No, vendor bills only. [sk2] The customer credit check? [sk2b] [sk2c] No, sales orders only. [sk3] Monthly accounts receivable tie-outs? [sk3b] [sk3c] No, trade receivables only. [sk4] Only the CFO's review of the contract and entry [sk4b] [sk4c] directly addresses it. [four] For every [ti6] nonroutine deal, ask four questions: [fr1] how is it [fr1b] identified, [fr2] who picks the [fr2b] accounting, [fr3] how is the entry [fr3b] prepared, [fr4] and who [fr4b] reviews it? [ctl] The close control that protects [ti7] a one-time deal is clear: [ct1] draft the entry from the [ct1b] signed contract, [ct2] have an independent qualified reviewer inspect both [ct2b] contract and entry [ct3] [ct3b] before posting, [ct4] and as auditor, inspect both the contract and [ct4b] proof of review.

## The financial close on one screen (recap)

```screen
# Auditing the financial close
recap
- @r1 :layers: Always significant | Every account passes through __@z1* the close__
- @r2 :file-pen: Entry tiers | Risk jumps to __@z2* manual and topside__ entries
- @r3 :shield-check: Two rulebooks | AICPA __@z3* journal controls__; PCAOB period-end
- @r4 :eye: Beyond inquiry | Pair inquiry with __@z4* inspection or observation__
- @r5 :git-merge: Consolidations | Check sheets for __@z5* missing eliminations__
- @r6 :file-check: Nonroutine deals | Daily controls skip them: __@z6* review contract first__
```

Keep these six close rules sharp for exam day. [r1] Every account and disclosure passes through [z1] the financial close, making it significant in every audit. [r2] Risk climbs sharply from automated subledgers to [z2] manual and topside spreadsheet entries. [r3] Under AICPA rules evaluate [z3] journal entry controls even on a substantive audit, and under PCAOB rules evaluate the full period-end process. [r4] Never stop at inquiry: pair it with [z4] inspection or observation. [r5] Watch consolidation hand-offs for [z5] missing eliminations that inflate revenue and profit. [r6] And because daily controls skip nonroutine deals, test close controls that [z6] review both contract and entry before posting.

## Where to go next (outro)

Strong daily controls cannot protect financial statements that break during the final week of closing. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we step back and see how an auditor finds the risks in the first place, from inquiry and analytics to observation and the team brainstorm. [date] See you there.
