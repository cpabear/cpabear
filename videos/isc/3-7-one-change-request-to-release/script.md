---
number: 3.7
title: Follow one change // from request to release
subtitle: Every step, every control total, and the audit evidence left behind
bear: checklist
voice: Rob
spoken: shine
strip: Request | Build & test | Release | Convert
links: Change Management: the chapter, practice questions, and a simulation
---

## Following one change end to end (hook)

```screen
# A walkthrough traces __@ti1 one change__ from start to finish
[left 38]
image conveyor 1:1 w=470
[right]
big Change management
list plain
- @what Every update must be __@b1* authorized, tested, and documented__
- @seg Kept __@b2* segregated__ and __@b3* reversible__
- @all Applies to code, __@b4 infrastructure, data, and procedures__
--- @griz
# Our running case: __@ti2 Grizzly Inc.'s billing discount__
[left 38]
image plan 1:1 w=470
[right]
big Grizzly Inc.
list plain
- @req Request: __@d2 2% early-payment discount__
- @d10 Paid on day 10: __@yes gets the discount__
- @d11 Paid on day 11: __@no=yellow no discount__
- @gl Posts to the __@gla sales discounts account__
```

A change management walkthrough picks [ti1] one real production change and follows it from its first ticket to live monitoring. [what] At every stop, the auditor checks whether the change stayed [b1] authorized, tested, and documented, [seg] [b2] segregated, and [b3] reversible. [all] Remember, those rules apply to [b4] hardware, firewall rules, configurations, and data, not just program code. At Bear Co., changing a firewall rule protecting accounting servers without a ticket broke change management even though no code changed. [griz] Now let's follow one billing change at [ti2] Grizzly Inc. [req] The billing manager asks IT to add a [d2] 2% early-payment discount. [d10] Invoices paid within 10 days [yes] get the discount. [d11] Paid on day 11, [no] they don't. [gl] Every discount posts straight to [gla] sales discounts. [title] In this video, we'll trace this change through [request] ticket and pre-deploy approval, [testing] environments and testing, [release] separate release and monitoring, and [evidence] the exact audit evidence left behind. Then we'll cover [convert] data conversion control totals and [review] the post-implementation review.

## Ticket, risk assessment, and approval (request)

```screen
strip 1
# __@ti1 Write the acceptance rules__ before anyone codes
[left 38]
image checklist 1:1 w=460
[right]
big Ticket in Jira or ServiceNow
list numbers
- @r1 Reason & risk ;; Scope and __@r1b affected modules__
- @r2 __@r2+0.2* Acceptance criteria__ ;; Day 10 yes, day 11 no, // __@r2b agreed up front__
- @r3 Rollback plan ;; Steps to __@r3b reverse a failure__
- @r4 Pre-deploy approval ;; Owner or __@r4b Change Advisory Board__
--- @date
strip done 1 @b6 Before deploy
# Approval must come __@ti2=yellow before deployment__
timeline 0..10 pad=0
- @t1 1.5 w=260 __@t1b May 10__ ;; Ticket opened & tested
- @t2 5 w=280 __@t2b May 14__ ;; Deployed to production
- @t3 8.5 w=290 __@t3b=yellow May 18__ ;; Approved 4 days late
- @sp span gray 5..8.5 Live without authorization
text @br Bear Co.: __@b6=yellow* 6 of 25__ non-emergency changes __@b6b approved late__ = __@ex* 6 authorization exceptions__
```

Step one starts in a ticketing tool such as Jira or ServiceNow. [r1] The billing manager opens a formal request stating the business reason, the risk, and [r1b] which modules the discount affects. [r2] Before anyone writes a single line of code, she writes the [ti1] acceptance criteria into the ticket: day 10 gets 2%, day 11 gets zero, and the entry hits sales discounts. [r2b] Criteria agreed up front keep testing honest, because criteria written afterward tend to describe whatever got built. [r3] The ticket also documents a rollback procedure so operations knows how to [r3b] reverse a failed release. [r4] Then the business owner, or a [r4b] change advisory board for higher-risk changes, authorizes the work. [date] Watch the timing trap: approval must come [ti2] before deployment. [t1] If a change is tested on [t1b] May 10, [t2] pushed live on [t2b] May 14, [t3] and signed off on [t3b] May 18, [sp] unapproved code ran live for four days. [br] At Bear Co., all 25 sampled changes passed staging tests, yet [b6] 6 non-emergency changes were [b6b] approved two to five days late. Signing afterward only acknowledges a change; unless handled under the emergency policy, those are [ex] 6 authorization exceptions.

## Building and testing across environments (testing)

```screen
strip 2
# Keep environments apart, and __@ti1 mask test data__
[left 42]
image laptops 1:1 w=440
[right]
svg h=380 w=860
<trail y="110" stops="e1 140, e2 430, e3 720" />
<icon name="terminal" x="140" y="16" size="64" data-at="e1" />
<icon name="flask-conical" x="430" y="16" size="64" class="green" data-at="e2" />
<icon name="server" x="720" y="16" size="64" data-at="e3" />
<text x="140" y="176" text-anchor="middle" class="sm" font-weight="500" data-at="e1">Development</text>
<text x="140" y="218" text-anchor="middle" class="ax sm" data-at="e1">Developers</text>
<text x="430" y="176" text-anchor="middle" class="sm" font-weight="500" data-at="e2">Staging / QA</text>
<text x="430" y="218" text-anchor="middle" class="ax sm" data-at="e2">Masked data</text>
<text x="720" y="176" text-anchor="middle" class="sm" font-weight="500" data-at="e3">Production</text>
<text x="720" y="218" text-anchor="middle" class="ax sm" data-at="e3">No dev access</text>
<text x="430" y="318" text-anchor="middle" class="sm" data-at="msk" hl="msk+0.3">Polar Inc.: mask SSNs and bank numbers</text>
--- @qa
# Testing widens in scope, and __@ti2 version control__ tracks code
[left 38]
image robot-test 1:1 w=450
[right]
list numbers
- @q1 Unit test ;; Dev checks __@q1b one module__
- @q2 Integration & system ;; QA checks __@q2b connected specs__
- @q3 __@q3+0.2* Regression test__ ;; Reruns library for __@q3b old features__
- @q4 Version control (Git) ;; Diffs lines; __@q4b restores old code__
--- @uat
strip done 2 @u4 Business signs
# __@ti3 User acceptance testing (UAT)__ belongs to the business
[left 38]
image signing 1:1 w=460
[right]
big @u0 Who tests against the criteria?
list
- (v@u1) @u1 Grizzly Inc. billing staff run __@u1b day-10 and day-11 cases__
- (v@u2) @u2 Billing manager __@u4* signs off UAT__ in the ticket
- (x@u3) @u3 Polar Inc. trap: IT manager signed payroll UAT // __@u3b=yellow* IT cannot grade its own work__
```

Next, Grizzly's change travels across three separate environments. [e1] Developers build the logic in development. [e2] Testing runs in staging, also called test or {QA|Q A}, mirroring production. [e3] Production is live, with developers locked out. [msk] Watch the data privacy trap at Polar Inc.: its database administrator copied live payroll records, complete with Social Security and bank account numbers, into staging for realism. Logging queries or restricting access doesn't fix that. Never copy live production data into test environments unless you [ti1] mask or anonymize sensitive fields first. [qa] Inside staging, testing widens step by step. [q1] The developer runs unit tests on [q1b] the discount module alone. [q2] The {QA|Q A} team runs integration tests confirming the discount passes cleanly into receivables and the general ledger, plus system tests against [q2b] full specifications. [q3] Regression testing pulls earlier cases from the test library so [q3b] existing features like invoice numbering and credit memos don't break. [q4] Meanwhile, [ti2] version control such as Git keeps every source-code version so developers can compare two releases line by line and [q4b] restore the earlier code if a billing bug hits production, as Panda Industries needed when a release broke its discounts. [uat] Finally comes [ti3] user acceptance testing, or {UAT|U A T}. [u0] Who owns it? [u1] Grizzly's billing staff test the [u1b] day-10 and day-11 cases, [u2] and the billing manager [u4] signs off {UAT|U A T} in the ticket. [u3] At Polar Inc., an IT project manager ran and signed payroll {UAT|U A T}. That fails immediately: [u3b] IT cannot grade its own work. Only the business owner confirms business needs are met.

## Separate release and live monitoring (release)

```screen
strip 3
# __@ti1 Someone else__ promotes the tested code
[left 42]
image cicd-release-gate 3:2 w=490
[right]
list
- (v@p1) @p1 __@p1+0.2* Independent release manager__ // or locked CI/CD pipeline
- (v@p2) @p2 Developers have __@p2b=yellow* no production access__
- (v@p3) @p3 Rollback plan ready for // __@p3b fast reversal__
- (x@p4) @p4 Kodiak Corp. trap: programmer // copied __@p4b=yellow his own approved code__
--- @mon
strip done 3 @m4 Ticket closed
# __@ti2 Watch live behavior__, then close the trail
[left 38]
image siem-log-radar 1:1 w=450
[right]
list numbers
- @m1 Deploy live ;; System writes __@m1b deployment log__
- @m2 Monitor logs ;; Watch __@m2b error queues & jobs__
- @m3 Verify postings ;; Confirm __@m3b live GL entries__
- @m4 Close ticket ;; Full trail __@m4b* ready for audit__
```

Now Grizzly's change is ready for production. [p1] An [ti1] independent release manager, or a locked {CI/CD|C I C D} pipeline with enforced peer review and automated test gates, promotes the tested code from staging to production. [p2] The developer who wrote the discount logic stays out of production, with [p2b] no direct update rights. [p3] Operations holds the rollback plan ready for [p3b] fast reversal if live billing fails. [p4] Watch Kodiak Corp.'s segregation flaw: changes were approved and tested in staging, yet once the IT manager signed off, the programmer [p4b] copied his own code into production. Even with good tickets and tests, letting the author deploy breaks segregation of duties, because nothing stops untested code next time. [mon] Release isn't the finish line. [m1] Pushing live writes an automatic [m1b] deployment log. [m2] Operations [ti2] monitors live behavior across [m2b] error queues and batch posting jobs. [m3] Billing confirms the first live discounts post to the [m3b] right general ledger accounts. [m4] Only then does the team close the ticket, leaving a [m4b] complete audit trail.

## What a walkthrough proves, and misses (evidence)

```screen
strip 3
# __@ti1 Exact audit evidence__ at every step
table tight Walkthrough step | Evidence the auditor inspects
- @e1 1. Request & risk | Ticket with reason, __@e1b rollback, and criteria__
- @e2 2. Authorization | Owner or CAB sign-off __@e2b* before deploy__
- @e3 3. Dev & testing | Git diff, QA logs, and __@e3b* business UAT sign-off__
- @e4 4. Release & access | Deploy log, deployer ID, __@e4b* prod access list__
- @e5 5. Monitoring | Live alerts, logs, and __@e5b ticket closure__
--- @lim
# One clean walkthrough __@ti2=yellow proves less than you think__
[left 38]
image audit 1:1 w=450
[right]
big @po Polar Inc.: 1 clean change
list tight
- (v@l1) @l1 Proves controls are __@l1b* implemented__
- (x@l2) @l2 Not all year: needs a __@l2b period sample__
- (x@l3) @l3 Not completeness: trace __@l3b* production log__
- (x@l4) @l4 Not who could deploy: inspect __@l4b access list__
```

Here is the [ti1] exact audit evidence you inspect at every stop. [e1] In the ticket: business justification, [e1b] rollback plan, and pre-agreed criteria. [e2] For authorization: owner or {CAB|C A B} approval timestamped [e2b] before deployment. [e3] For testing: the Git diff, {QA|Q A} logs, and [e3b] business owner {UAT|U A T} sign-off. [e4] For release: the server's deployment log, deployer user ID, and [e4b] production access list. [e5] For closure: [e5b] post-deploy monitoring records compared against written policy. Any departure between what happened and what the policy requires is a deviation. [lim] Now know the classic walkthrough trap. [po] At Polar Inc., an auditor picks one payroll change from tickets, traces it to monitoring, and every step agrees with policy. [l1] That proves only that Polar's controls are [l1b] implemented as documented. Three conclusions go [ti2] too far. [l2] One change doesn't prove year-long operating effectiveness; that requires a [l2b] sample across the period. [l3] Picking from tickets cannot prove nothing bypassed ticketing; finding un-ticketed changes means tracing backward from the [l3b] production deployment log. [l4] And seeing the release manager deploy this one change shows who did it, not who could; confirming developers stay out requires inspecting the [l4b] production access list.

## Data conversion controls before go-live (convert)

```screen
strip 4
# Moving data into a new system needs __@ti1 its own controls__
[left 38]
image handover 3:2 w=460
[right]
list numbers
- @c1 __@c1+0.2 Clean old data__ ;; Drop duplicates and // __@c1b obsolete records__
- @c2 __@c2+0.2* Check three totals__ ;; Record count, dollar, // and __@c2b hash total__
- @c3 __@c3+0.2 Owner sign-off__ ;; Reconcile trial balance // and __@c3b subledgers__
- @c4 __@c4+0.2 Keep old read-only__ ;; Verify records __@c4b later__
--- @bear
# Bear Co.: counts and dollars match, __@ti2=yellow hash total fails__
table Bear Co., open receivables | Old system | New system | Match?
- @b1 Number of open invoices | ((@b1a 4,800)) | 4,800 | Yes
- @b2 Dollar total | ((@b2a $2,150,000)) | $2,150,000 | Yes
- @b3 __@b3h* Hash total__ (customer IDs) | 18,420,900 | 18,419,750 | __@b3n=yellow* Differs__
text @b4 Same count and dollars, yet __@b4b=yellow* wrong customer numbers__: hold sign-off
--- @panda
strip done 4 @p4 $45,000 off
# Panda Industries: __@ti3=yellow only the dollar total differs__
[left 50]
table Open AP | Old | New
- @p1 Invoices | 1,250 | 1,250
- @p2 Dollars | ((@p2a=black $3,480,000)) | ((@p2b $3,435,000))
- @p3 Vendor hash | 9,876,540 | 9,876,540
[right]
bridge h=330 $ min=3400000
- @p2 (start) Old AP | 3480000
- @p4 green Altered // amounts | -45000
- @p5 (total) New AP | 3435000
text @p6 40 past-due invoices? __@p6b=yellow Distractor__
```

Now scale up from one code change to replacing an entire system. Moving master files, like customers, vendors, and employees, plus open balances into a new system needs [ti1] four data conversion controls. [c1] First, clean old data before moving it, removing duplicates, fixing known errors, and dropping [c1b] obsolete records so old problems don't carry over. [c2] Second, compare three control totals from the old system against the new system: record count, dollar total, and [c2b] hash total. [c3] Third, have business owners reconcile the old closing trial balance and [c3b] subledger totals to the new opening balances, compare parallel-run outputs before retiring the old system, and formally sign off. [c4] Fourth, keep the old database read-only so anyone can verify converted records [c4b] later. [bear] See what each total diagnoses at Bear Co. moving open receivables. [b1] Both systems hold [b1a] 4,800 invoices, ruling out dropped or duplicated records. [b2] Both total [b2a] $2,150,000, so no amount changed. [b3] Only the [b3h] hash total of customer numbers, a sum meaningless on its own, [ti2] [b3n] differs. [b4] That proves some invoices landed under the [b4b] wrong customer numbers, so Bear holds go-live sign-off until every mismatch is fixed. [panda] Now try Panda Industries moving open {AP|A P}. [p1] Counts agree at 1,250 invoices. [p3] Vendor hash totals agree at 9,876,540, confirming every invoice reached the right vendor. [p2] Only dollars [ti3] differ, falling from [p2a] $3,480,000 to [p2b] $3,435,000, [p4] $45,000 off, [p5] proving invoice amounts were altered during the move. [p6] And knowing 40 invoices are more than 90 days past due is a pure [p6b] exam distractor.

## The post-implementation review (review)

```screen
strip off
# Go-live is not the end: __@ti1 post-implementation review__
[left 38]
image review-talk 1:1 w=460
[right]
big @kd Kodiak Corp., 6 months after go-live
list numbers
- @v1 __@v1+0.2* Business case__ ;; Actual costs & benefits // vs. __@v1b approved plan__
- @v2 __@v2+0.2* Live controls__ ;; Do approval rules // __@v2b work as designed__?
- @v3 __@v3+0.2* Lessons learned__ ;; Improvements for // the __@v3b next project__
--- @diff
# Do not mix up __@ti2 four change reviews__
cards h=160
- @d1 ![signing] __@d1+0.2 UAT__ ;; Before go-live: // meets user needs
- @d2 ![handover] __@d2+0.2 Parallel run__ ;; Old & new live // side by side
- @d3 ![robot-test] __@d3+0.2 Regression__ ;; Retests old code // after changes
- @d4 ![report] __@d4+0.2* Post-impl. review__ ;; Months later: // __@d4b value & controls__
```

Conversion work doesn't end on go-live day. A few months later, organizations hold a [ti1] post-implementation review. [kd] Take Kodiak Corp.: six months after its new purchasing system went live, a team from internal audit and purchasing checks three things. [v1] First, do actual costs and benefits match the [v1b] approved business case? [v2] Second, do the approval controls configured in the system actually [v2b] operate as designed? [v3] Third, what lessons from this rollout should shape Kodiak's [v3b] next system project? [diff] Keep these [ti2] four exam labels straight. [d1] {UAT|U A T} happens before go-live to confirm business requirements. [d2] A parallel run operates old and new systems side by side before retiring the old one. [d3] Regression testing reruns earlier cases after a code change. [d4] Only the post-implementation review looks back months after go-live at [d4b] business-case value, live controls, and lessons learned.

## Everything on one screen (recap)

```screen
# One change, and one conversion, in order
recap
- @r1 :clipboard-list: Request & criteria | @r1b Write __@z1* acceptance criteria__ and rollback up front
- @r2 :calendar: Authorization | @r2b Approved __@z2* before deployment__; late sign-off fails
- @r3 :user-check: Testing & UAT | @r3b Mask staging data; __@z3* business owner__ signs UAT
- @r4 :rocket: Separate release | @r4b Independent deployer; __@z4=yellow* no dev access__ to prod
- @r5 :search: Walkthrough limit | @r5b Proves __@z5* implementation__ only, not full year or bypasses
- @r6 :table-2: Data conversion | @r6b Clean, match __@z6* count, dollars, hash__, then review later
```

Here it is on one screen. [r1] Start with a ticket capturing risk, rollback steps, and [r1b] [z1] pre-agreed acceptance criteria before coding starts. [r2] Confirm authorization was [r2b] [z2] dated before deployment; approving a normal change late is an exception. [r3] Keep environments apart, mask production data copied to staging, and ensure the [r3b] [z3] business owner signs {UAT|U A T}, never IT. [r4] Use an independent deployer so developers keep [r4b] [z4] zero direct production access, then monitor live behavior. [r5] Remember one clean walkthrough proves [r5b] [z5] implementation only; full-year reliance takes a sample, and completeness starts from the production log. [r6] And for data conversions, clean first, agree [r6b] [z6] counts, dollars, and hash totals, keep old data read-only, and hold a post-implementation review months later.

## Where to go next (outro)

Every solid change leaves an unbroken trail from ticket to live monitoring and beyond. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on change management. [next] In the next unit, we move from systems to data, starting with data warehouses and why analytical tables form a star. [date] See you there.
