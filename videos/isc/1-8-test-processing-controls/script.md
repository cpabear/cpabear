---
number: 1.8
title: Test the controls // over processing
subtitle: PI1.1 through PI1.5 in a SOC 2 engagement, from input to output
bear: scale
voice: Rob
spoken: shine
strip: PI1.1-PI1.5 | Input & processing | Output & storage | Evaluate evidence
links: Enterprise and Accounting Information Systems: the chapter, practice questions, and a simulation
---

## What processing integrity tests (hook)

```screen
# Processing must meet __@ti1 five promises__
[left 38]
image pay-stubs 1:1 w=460
[right]
big Processing integrity
list plain
- @five __@f1* Complete__, __@f2* valid__, __@f3* accurate__, // __@f4* timely__, and __@f5* authorized__
- @cat One of five Trust Services // categories in __@cat1 SOC 2__
- @miss Miss one: __@miss1=yellow wrong paychecks__, // dropped claims, or late books
--- @scope
# In SOC 2, processing integrity __@ti2 adds five criteria__
[left 38]
image soc-trust-boundary 1:1 w=460
[right]
big Kingfisher Industries
list plain
- @eng __@eng1 SOC 2 Type 2__ exam on // payroll and claims processing
- @add Tests __@add1* Common Criteria__ // plus __@add2* PI1.1 through PI1.5__
- @not __@not1=yellow Not__ instead of Common Criteria; // __@not2=yellow not__ out-of-scope categories
```

Keeping hackers out is only half a service organization's job: its system also has to process every transaction right. Processing integrity means [five] system processing is [ti1] [f1] complete, [f2] valid, [f3] accurate, [f4] timely, and [f5] authorized to meet the entity's objectives. [cat] It is one of five Trust Services categories in a [cat1] SOC 2 engagement. [miss] Miss any one, and clients get [miss1] wrong paychecks, dropped claims, or late books. [scope] Follow a service auditor performing a [eng] [eng1] SOC 2 Type 2 exam on Kingfisher Industries, a payroll and claims processor. [add] On the exam, remember what criteria apply: [ti2] processing integrity adds [add2] {PI1.1|P I one point one} through {PI1.5|P I one point five} on top of the [add1] Common Criteria required in every SOC 2 report. [not] They [not1] never replace Common Criteria, and you [not2] never pull in other categories left out of scope. [title] In this video, we'll trace [map] all five criteria along the data path, test [inputs] inputs and processing, inspect [outputs] outputs and storage, sort [findings] four findings into design and operation, and review [evidence] persuasive audit evidence.

## Five criteria along the data path (map)

```screen
strip 1
# __@ti1 PI1.1 through PI1.5__ follow the data flow
svg h=480
<g data-at="p1" data-fx="fade"><icon name="file-text" x="150" y="30" size="74" class="green" /><text x="150" y="222" text-anchor="middle" font-weight="500">PI1.1</text><text x="150" y="266" text-anchor="middle" class="ax sm">Define &amp;</text><text x="150" y="302" text-anchor="middle" class="ax sm">communicate</text></g>
<g data-at="p2" data-fx="fade"><icon name="log-in" x="470" y="30" size="74" /><text x="470" y="222" text-anchor="middle" font-weight="500">PI1.2</text><text x="470" y="266" text-anchor="middle" class="ax sm">Complete,</text><text x="470" y="302" text-anchor="middle" class="ax sm">accurate inputs</text></g>
<g data-at="p3" data-fx="fade"><icon name="cpu" x="790" y="30" size="74" /><text x="790" y="222" text-anchor="middle" font-weight="500">PI1.3</text><text x="790" y="266" text-anchor="middle" class="ax sm">Intended</text><text x="790" y="302" text-anchor="middle" class="ax sm">processing</text></g>
<g data-at="p4" data-fx="fade"><icon name="send" x="1110" y="30" size="74" /><text x="1110" y="222" text-anchor="middle" font-weight="500">PI1.4</text><text x="1110" y="266" text-anchor="middle" class="ax sm">Accurate,</text><text x="1110" y="302" text-anchor="middle" class="ax sm">timely output</text></g>
<g data-at="p5" data-fx="fade"><icon name="database" x="1430" y="30" size="74" /><text x="1430" y="222" text-anchor="middle" font-weight="500">PI1.5</text><text x="1430" y="266" text-anchor="middle" class="ax sm">Complete,</text><text x="1430" y="302" text-anchor="middle" class="ax sm">accurate storage</text></g>
<trail y="150" stops="p1 150, p2 470, p3 790, p4 1110, p5 1430" />
note @flow SOC 2 maps each control to its step ;; @flow2 From upfront specs to __@flow3* stored records__
--- @spec
strip done 1 @t2 Specs first
# __@ti2 PI1.1__ starts before data arrives
[left 38]
image form 1:1 w=460
[right]
doc Client guide ;; Kingfisher Industries
- @s1 File layout & field definitions
- @s2 Pay-cycle submission deadlines
- @s3 Payroll register specifications
note @t1 Trap: __@t1a=yellow not PI1.2 or PI1.4__ ;; @t2 Defines rules up front, not live checks
```

The five criteria are easy to remember because [ti1] {PI1.1|P I one point one} through {PI1.5|P I one point five} trace the exact flow of data. [p1] {PI1.1|P I one point one} requires defining and communicating data definitions and service specifications. [p2] {PI1.2|P I one point two} covers controls making inputs complete and accurate. [p3] {PI1.3|P I one point three} ensures processing produces the intended results. [p4] {PI1.4|P I one point four} covers delivering output completely, accurately, and on time. [p5] And {PI1.5|P I one point five} protects inputs, items in processing, and outputs in storage. [flow] In a SOC 2 engagement, the auditor maps every control to where it acts, [flow2] from client specs to [flow3] stored records. [spec] Watch the classic exam trap on [ti2] {PI1.1|P I one point one}. Kingfisher gives every client a guide listing [s1] required file layouts and field definitions, [s2] pay-cycle deadlines, [s3] and the format of returned payroll registers. Candidates often pick input or output controls because the guide mentions files and registers. [t1] That is [t1a] not {PI1.2|P I one point two} or {PI1.4|P I one point four}. [t2] Defining and publishing specifications before data arrives belongs squarely to {PI1.1|P I one point one}.

## Testing inputs and processing (inputs)

```screen
strip 2
# __@ti1 PI1.2__ checks every record coming in
[left 38]
image cicd-release-gate 4:3 w=480
[right]
big Input controls tested
list plain
- @ed __@ed1 Edit checks__: validity, range, // completeness, check digit, duplicate
- @bt __@bt1 Batch totals__: counts, dollars, // and __@bt2* hash totals__ before and after
- @eq __@eq1* Error queues__: rejected records // corrected, __@eq2=yellow never left sitting__
--- @proc
# __@ti2 PI1.3__ guards every handoff in processing
bridge h=340 min=2250
- @r1 (start) Time intake // closes | ((@r1a 2,400))
- @r2 green Dropped // between runs | -12
- @r3 (total) Pay calc // opens | ((@r3a 2,388))
text @seq __@seq1* Run-to-run totals__ catch the drop; __@seq2* sequence checks__ flag gaps and duplicates
--- @weak
strip done 2 @w4 Check the limit
# __@ti3=yellow Zero exceptions__ can still hide bad design
[left 38]
image watched-count 1:1 w=460
[right]
doc Hourly rate check ;; Kingfisher Industries
- @w1 Normal rates | $15 to $90
- @w2 (hl@w2a) System limit | __@w2a=yellow* $5,000 / hr__
- @w3 Mistyped $65 as | __@w3a=yellow $650__ (accepted)
note @w4 Design deficiency ;; Blocks over $5,000, __@w4a* misses typos__
```

Once live files arrive, test [ti1] {PI1.2|P I one point two}, input controls. [ed] Start with automated [ed1] edit checks: validity checks against master files, range checks, completeness checks, check digits for transposed IDs, and duplicate checks. [bt] Next verify [bt1] batch totals comparing record counts, dollar totals, and [bt2] hash totals, like summed employee numbers, before and after loading. [eq] Always inspect the [eq1] error queue too: if rejected records sit [eq2] unreviewed, valid client transactions with fixable typos disappear and completeness fails. [proc] Inside [ti2] {PI1.3|P I one point three}, processing controls guard every handoff between runs. [r1] Suppose Kingfisher's time intake closes with [r1a] 2,400 time cards, [r2] 12 drop in transfer, [r3] and pay calculation opens with [r3a] 2,388 cards. [seq] A batch total stops at entry, so only a [seq1] run-to-run total catches the drop and halts posting. Pair it with [seq2] sequence checks on prenumbered checks or invoices, verifying someone investigates every gap and duplicate. [weak] Now spot a subtle {PI1.2|P I one point two} trap at Kingfisher. [w1] Clients pay between $15 and $90 an hour. [w2] The range check rejects rates above [w2a] $5,000 an hour, [w3] so a clerk mistyping $65 as [w3a] $650 slips right through. Every rate over $5,000 was blocked, leaving [ti3] zero operating exceptions. [w4] Yet it is a design deficiency: even working perfectly, a $5,000 ceiling [w4a] misses likely payroll typos.

## Output controls and storage (outputs)

```screen
strip 3
# __@ti1 PI1.4__ ties out output before release
[left 38]
image checklist 1:1 w=460
[right]
big Before sending the bank file
list numbers
- @o1 __@o1a* Reconcile totals__ ;; Bank file count & dollars match register
- @o2 __@o2a* Scan reasonableness__ ;; Catches a bad rate carried all way through
- @o3 __@o3a* Work exceptions__ ;; Follow up every item on error reports
--- @dist
# Complete output vs. __@ti2 who sees it__
buckets h=155
- @d1 ![report] Completeness & accuracy
  - @d2 Tie counts & dollars to // the __@d2a* payroll register__
  - @d3 Follow up __@d3a exception reports__
  - @d4 Meet client __@d4a deadlines__
- @p1 ![locked-files] Authorized distribution
  - @p2 Deliver via __@p2a secure portal__, // never shared printers
  - @p3 Keep __@p3a distribution lists__ // and __@p3b output logs__
  - @p4 Encryption = private, __@p4a=yellow* not accurate__
--- @store
strip done 3 @st3 Tie out & store
# __@ti3 PI1.5__ protects data in storage
[left 38]
image privacy-shredder-vault 1:1 w=460
[right]
big Stored completely and accurately
list plain
- @st1 Covers __@st1a inputs__, __@st1b items in processing__, // and __@st1c finished outputs__
- @st2 Restrict direct table edits so records // __@st2a* cannot change silently__
- @st3 Keep for the __@st3a retention period__, // then __@st3b* shred or securely delete__
```

Output is where processing reaches clients and banks under [ti1] {PI1.4|P I one point four}. Before Kingfisher sends a direct deposit file to a client's bank, three controls check it. [o1] First, [o1a] reconcile record counts and dollar totals to the payroll register so no payment is missing or altered. [o2] Second, [o2a] scan for reasonableness: remember that $650 rate, where every total ties out cleanly yet an absurd amount still hides inside. [o3] Third, [o3a] work exception reports, following up every listed error. [dist] Exam questions love splitting [ti2] these two halves of output controls. [d1] On the left is completeness and accuracy: [d2] agreeing counts and totals to the [d2a] payroll register, [d3] resolving [d3a] exception reports, and [d4] hitting [d4a] deadlines. [p1] On the right is authorized distribution: [p2] posting payroll registers to an [p2a] access-controlled portal instead of a shared office printer, [p3] maintaining [p3a] distribution lists and [p3b] output logs. [p4] Encrypting a bank file keeps it confidential, [p4a] not accurate: you can encrypt a file missing 20 employees. [store] Finally, [ti3] {PI1.5|P I one point five} guards stored data. [st1] It spans [st1a] inputs waiting to run, [st1b] items mid-processing, and [st1c] completed outputs. [st2] Auditors verify direct database access is restricted and logged so stored records [st2a] cannot change silently outside the app. [st3] Once output is no longer needed, keep it through its [st3a] retention period, then [st3b] shred or securely delete it.

## Sorting findings: design vs. operation (findings)

```screen
strip 4
# SOC 2 findings: ask __@ti1 two questions__ in order
fork branch=680
- @q1 Worked perfectly every time, // would it __@q1a* meet the criterion__? | @q1b No > __@q1c=yellow* Design deficiency__ ;; Missing, weak, slow, or partial
- @q2 Did it __@q2a* operate as described__ // for every sampled item? | @q2b No > __@q2c=yellow* Operating deviation__ ;; Skipped, late, off, unauthorized
- @q3 (end) Worked as designed (neither)
--- @four
# Four findings at __@ti2 Kingfisher Industries__
table tight What the service auditor found | Classification
- @k1 Portal claims posted with __@k1a no received-vs-posted count__ | __@k1b=yellow* Design deficiency__
- @k2 Rate limit at __@k2a $5,000__ accepts $650 typos | __@k2b=yellow* Design deficiency__
- @k3 Supervisor skipped review on __@k3a 3 of 40 batches__ | __@k3b* Operating deviation__
- @k4 Edit check off __@k4a 2 days__; 4 exceptions __@k4b uninvestigated__ | __@k4c* Operating deviation__
--- @noharm
# "__@ti3=yellow No harm occurred__" never excuses a finding
[left 38]
image no-review 1:1 w=460
[right]
big Good fortune is not a control
list plain
- @n1 Missing portal count check = __@n1a design deficiency__, // even with __@n1b zero claims lost__
- @n2 Skipped batch reviews = __@n2a operating deviations__, // even if __@n2b every dollar was right__
- @n3 No sign-off or log counts as a __@n3a* deviation__
```

Now evaluate SOC 2 test results using [ti1] two questions, always in order. [q1] First, suitability of design: worked perfectly every time, would the control [q1a] meet the criterion? [q1b] If no, it is a [q1c] design deficiency: missing, too weak, too slow, or covering only part of the population. [q2] Second, operating effectiveness: did a sound control actually [q2a] operate as described? [q2b] If it was skipped, late, switched off, or done without authority, it is an [q2c] operating deviation. [q3] Only two yeses mean it worked as designed. And always check the cause, because a flaw built into the process moves apparent deviations back to design. [four] Apply that test to four findings at [ti2] Kingfisher Industries. [k1] Claims entered through the client portal post with [k1a] no comparison of counts received and posted. No control detects a dropped claim, so that is a [k1b] design deficiency under {PI1.2|P I one point two} and {PI1.3|P I one point three}. [k2] The [k2a] $5,000 hourly rate limit accepting $650 typos is also a [k2b] design deficiency. [k3] A supervisor releasing [k3a] 3 of 40 batches without reviewing batch totals is an [k3b] operating deviation. [k4] Turning an edit check off for [k4a] two days against policy, or signing an exception report with [k4b] four items uninvestigated, are both [k4c] operating deviations. [noharm] Never accept the excuse that [ti3] "no harm occurred." [n1] The missing portal count is a [n1a] design deficiency even with [n1b] zero lost claims. [n2] Skipped reviews are [n2a] operating deviations even when [n2b] every dollar turned out right. [n3] And a control with no sign-off or record counts as a [n3a] deviation, because unrecorded work cannot be verified.

## Gathering persuasive evidence (evidence)

```screen
# __@ti1 Inquiry alone__ is never enough
cards h=195
- @e1 ![review-talk] __@e1a Inquiry__ ;; Ask how the control works // (starting point only)
- @e2 ![exhibits] __@e2a Inspection__ ;; Check configs, signed logs, // and error queue tickets
- @e3 ![siem-log-radar] __@e3a Reperformance__ ;; Re-run a rejected file // or tie a batch yourself
--- @auto
# Testing __@ti2 automated__ vs. __@ti3 manual__ controls
buckets h=175
- @a1 ![sql-table-join] Automated controls
  - @a2 Edit checks, run totals, // __@a2a sequence checks__
  - @a3 Test __@a3a* once per condition__ // (valid, gap, duplicate)
  - @a4 Needs effective // __@a4a* IT change controls__
- @m1 ![audit] Manual controls
  - @m2 Batch total reviews, // __@m2a exception follow-up__
  - @m3 Test a __@m3a* sample across period__ // (typically 25 if daily)
  - @m4 Check __@m4a nature and cause__ // of every deviation
--- @rep
strip done 4 @t2b Evidence to opinion
# How a __@ti4 design deficiency__ hits a SOC 2 report
[left 38]
image signs-report 1:1 w=460
[right]
table tight Report | Design deficiency effect
- @t1 __@t1a Type 1__ ;; One date | Qualifies __@t1b design__ only // (no operating tests)
- @t2 __@t2a Type 2__ ;; A period | Qualifies __@t2b* design & operation__ // for that criterion
note @t3 Why both in Type 2 ;; A flawed design __@t3a* cannot operate effectively__ // to meet the criterion
```

What evidence supports those conclusions? [e1] Start with [ti1] [e1a] inquiry, asking staff how each control works, but always corroborate it. [e2] Pair inquiry with [e2a] inspection and observation of system configs, signed tie-outs, and error queue tickets. [e3] Add [e3a] reperformance by submitting a deliberate bad file to watch the check reject it, or re-tying a bank file yourself. [auto] Sample size then depends on whether the control is [ti2] automated or [ti3] manual. [a1] For automated controls, [a2] like edit checks, run-to-run totals, or [a2a] sequence checks, [a3] test [a3a] once per condition handled, such as a valid file, a gap, and a duplicate. [a4] That works only if [a4a] general IT controls over program changes operated effectively all period. [m1] For manual controls, [m2] like batch reviews and [m2a] exception follow-up, [m3] pull a [m3a] sample across the period, typically 25 items for a daily control, [m4] and investigate the [m4a] nature and cause of every deviation. [rep] Finally, watch how a [ti4] design deficiency lands in a SOC 2 report. [t1] A [t1a] Type 1 report covers design as of one date, so it qualifies [t1b] design only. [t2] A [t2a] Type 2 report covers a period, so a design deficiency qualifies [t2b] both design and operating effectiveness for that criterion. [t3] A control that could not meet the criterion when run perfectly [t3a] cannot have operated effectively to meet it.

## Processing controls on one screen (recap)

```screen
# Processing integrity in __@ti1 a SOC 2 engagement__
recap
- @r1 :layers: Scope | Common Criteria plus __@r1a* PI1.1 through PI1.5__
- @r2 :file-text: PI1.1 specs | File layouts & deadlines __@r2a* before data arrives__
- @r3 :filter: PI1.2 & PI1.3 | Edit checks, __@r3a* run-to-run totals, sequence checks__
- @r4 :send: PI1.4 & PI1.5 | Tie out __@r4a* counts and totals__, protect storage
- @r5 :git-fork: Classify | Fails if perfect = __@r5a* design__; skipped = __@r5b* operation__
- @r6 :clipboard-check: Evidence | Corroborate inquiry; __@r6a* verify IT change controls__
```

Here is the whole workflow for testing processing integrity in [ti1] a SOC 2 engagement. [r1] It adds [r1a] {PI1.1|P I one point one} through {PI1.5|P I one point five} on top of the Common Criteria. [r2] {PI1.1|P I one point one} defines and communicates specifications [r2a] before live files arrive. [r3] {PI1.2|P I one point two} and {PI1.3|P I one point three} test inputs and processing through edit checks, error queues, [r3a] run-to-run totals, and sequence checks. [r4] {PI1.4|P I one point four} and {PI1.5|P I one point five} reconcile [r4a] output counts and totals, restrict distribution, and protect stored data. [r5] Classify findings in order: fails when performed perfectly is [r5a] design; skipped or switched off is [r5b] operation. [r6] And corroborate every answer, verifying [r6a] IT change controls whenever you rely on testing an automated check once.

## Where to go next (outro)

Follow every transaction from client specifications to the reconciled bank file, and never confuse zero exceptions with a sound design. [links] The full Enterprise and Accounting Information Systems chapter is free on cpabear.com, with practice questions and a simulation. [next] Next, we shift from accurate processing to keeping systems up and running: availability, recovery objectives, and proving a restore actually works. [date] See you there.
