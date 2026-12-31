---
number: 3.6
title: Patches, emergencies, // and small IT teams
subtitle: Keeping control when the normal change process cannot run
bear: lantern
voice: Rob
spoken: shine
strip: Unpatchable | Emergency | Standard | Small IT
links: Change Management: the chapter, practice questions, and a simulation
---

## When the normal change process cannot run (hook)

```screen
# Normal change rules __@ti1 hit real-world limits__
[left 38]
image shield 1:1 w=480
[right]
big Exception paths
list plain
- @what Every system change should be // __@b1* authorized, tested, and segregated__
- @but Sometimes the normal process // __@b2=yellow cannot run__
- @rule Controls do not vanish: // they __@b3* change shape__
--- @three
# __@ti2 Three situations__ the exam tests
cards h=190
- @s1 ![old-computer] __@s1+0.2 Unpatchable gear__ ;; Vendor stopped support, // or patch breaks app
- @s2 ![disaster-hot-site] __@s2+0.2 Live emergencies__ ;; Outage or exploit // that cannot wait
- @s3 ![team] __@s3+0.2 Small IT teams__ ;; One or two staff // cannot split duties
```

A strong change management process makes every update [what] [b1] authorized, tested, documented, segregated, and reversible. [but] Yet in real companies, normal rules [ti1] hit real-world limits and [b2] cannot always run. A vendor stops sending security updates, a server fails during month-end close, or IT is just one person. [rule] Controls don't vanish. They [b3] change shape so risk stays managed. [three] The exam tests [ti2] three of these situations over and over. [s1] First, systems that cannot be patched. [s2] Second, live emergencies that cannot wait for committee review. [s3] Third, small IT teams that cannot separate coding from deployment. [title] In this video, we'll trace [patches] why patching stalls, [unpatchable] how to contain unpatchable systems, [emergency] what makes an emergency policy hold up, [paths] where standard changes fit, and [smallit] how a small IT team compensates.

## The patch cycle, and where it stalls (patches)

```screen
strip 1
# Patching is not done __@ti1 until you validate__
[left 38]
image conveyor 1:1 w=460
[right]
list numbers
- @p1 __@p1+0.2 Monitor & prioritize__ ;; Severity and system value
- @p2 __@p2+0.2 Test & schedule__ ;; Non-production first
- @p3 __@p3+0.2 Deploy to live__ ;; Approved window
- @p4 __@p4+0.2* Validate & document__ ;; Confirm every install
--- @griz
# Grizzly Inc. deployed the patch, and __@ti2=yellow missed 6 servers__
svg h=430
<many name="server" count="40" across="10" x="0" y="10" size="56" step="76" green="5 12 19 24 31 38" data-at="miss" />
<text x="840" y="70" font-weight="500" data-at="all">40 production servers</text>
<text x="840" y="140" class="sm" data-at="miss" hl="miss+0.3">6 failed to install</text>
<text x="840" y="210" class="ax sm" data-at="wks">Exposed for three weeks</text>
<text x="840" y="300" class="sm" data-at="fix" hl="fix+0.3">Fix: post-deploy scan</text>
<text x="840" y="360" class="ax sm" data-at="fix2">Confirm patch level on every server</text>
```

Start with normal patch management, where change control meets security. [p1] IT monitors vendor advisories and prioritizes each patch by vulnerability severity and system importance. [p2] Staff test the patch outside production and schedule a low-disruption window. [p3] Then they deploy it. [p4] Here is the step teams skip most often: [ti1] validating the installation and documenting what was patched, where, and with what result. [griz] Look at Grizzly. Its team ranked a critical patch, tested it in staging, pushed it to [all] 40 production servers, and closed the ticket. [miss] Three weeks later, a scan found it [ti2] failed to install on 6 servers. [wks] Six live machines stayed exposed for three weeks because nobody checked. [fix] A post-deploy scan or patching-tool report checking [fix2] every server catches those six failures right away, before anyone closes the ticket.

## When a patch cannot be applied (unpatchable)

```screen
strip 1
# __@ti1 Three reasons__ a patch cannot finish
cards h=190
- @r1 ![old-computer] __@r1+0.2 End of support__ ;; Vendor no longer // sends updates
- @r2 ![servers] __@r2+0.2 App breaks__ ;; Patch stops a // vital program
- @r3 ![factory-machine] __@r3+0.2 Certified gear__ ;; Locked medical or // factory unit
text @bad Doing nothing, an __@bad2=yellow unofficial web fix__, or a __@bad3=yellow year-long shutdown__ are all wrong
--- @exc
# The accepted answer: __@ti2 a documented exception__
[left 38]
image signing 1:1 w=460
[right]
list numbers
- @e1 Record the flaw ;; Why __@e1b no patch applies__
- @e2 Owner approves ;; __@e2b* Business owner__ accepts risk
- @e3 Set a clock ;; __@e3b* Expiry date__ + replacement plan
- @e4 Review at expiry ;; Never let it __@e4b=yellow live forever__
--- @comp
strip done 1 @done2 Exception
# __@ti3 Five controls__ shrink Grizzly Inc.'s exposure
[left 38]
image firewall-shield-wall 1:1 w=460
[right]
list tight
- (v@c1) @c1 __@c1+0.2* Network segment__: inventory server only
- (v@c2) @c2 __@c2+0.2 Firewall block__: close vulnerable ports
- (v@c3) @c3 __@c3+0.2 Limit access__: fewest users and hosts
- (v@c4) @c4 __@c4+0.2* Virtual patch__: intrusion prevention rule
- (v@c5) @c5 __@c5+0.2 Closer monitoring__: until __@done2 6-month swap__
```

Sometimes a careful team simply cannot apply a patch. [ti1] Three common reasons show up on the exam. [r1] The vendor ended support, so no patch will ever come. [r2] Testing shows the patch breaks a critical business app. [r3] Or a medical device or factory controller is certified only in its current setup. [bad] Staying quiet leaves a known flaw exposed. Installing an [bad2] unofficial fix from an independent website risks malware or crashes, and a [bad3] year-long production shutdown is out of proportion when you can contain the risk. [exc] The accepted response is [ti2] a documented, time-limited exception. [e1] IT records the flaw, [e1b] why no patch applies, and the residual risk. [e2] The [e2b] business owner formally accepts that risk. [e3] The exception sets an [e3b] expiration date plus a concrete upgrade or replacement plan, [e4] and management reviews it at expiry so it never [e4b] lives forever. [comp] Meanwhile, [ti3] five compensating controls shrink the exposure. Take Grizzly's unsupported warehouse scanners. [c1] Grizzly isolates them on a separate network segment reaching only the inventory server, [c2] blocks the vulnerable service at the firewall, [c3] limits who can reach them, [c4] adds an intrusion prevention rule, called a virtual patch, to block attacks on the flaw, [c5] and monitors them closely under a [done2] six-month exception while buying replacements. Polar uses the exact same isolation and time-limited exception for a packaging-line computer facing a one-year replacement.

## Emergency changes without a back door (emergency)

```screen
strip 2
# Emergencies need speed, __@ti1=yellow not a back door__
[left 38]
image disaster-hot-site 1:1 w=460
[right]
list numbers
- @m1 Clear criteria ;; Named manager __@m1b approves by phone__
- @m2 Break-glass ID ;; __@m2b* Temporary, logged__ account
- @m3 Next-day catch-up ;; Test and __@m3b* formally approve__
- @m4 Genuine check ;; Review if __@m4b truly urgent__
--- @bk
# __@ti2 Temporary access__ beats standing developer rights
[left 38]
image zero-trust-keycard 1:1 w=460
[right]
big @g2 Grizzly Inc.'s design gap
list
- (v@g2a) Clear criteria, phone approval, next-day review
- (x@g2c) @g2c Devs keep __@g2d=yellow* permanent update access__
- (v@g2f) @g2f Fix: swap for a __@g2g* break-glass account__
--- @pan
strip done 2 @pan4 25% red flag
# Panda Industries: __@ti3 good policy, failed operation__
stack max=120 Panda Industries, Year 1 production changes
- @pan1 gray 90 90 normal changes ;; 75%
- @pan2 green 30 __@pan4 30 emergencies (25%)__ ;; High share signals bypass
list plain
- @pan3 __@pan3b=yellow 8 of 30__ had no after-the-fact approval
- @pan5 Break-glass log showed work with __@pan5b=yellow no ticket at all__
- @pan6 Finding: __@pan6b* operating deviations__ (__@pan6c policy design was sound__)
```

Now turn to emergencies: a live outage during month-end close, or an active exploit. [m1] Emergency policies deliver speed [ti1] without opening a back door. First, define what qualifies and which on-call manager [m1b] authorizes a fix by phone. [m2] Second, grant fix access only through a [m2b] temporary, logged emergency account, called a firefighter or break-glass account. [m3] Third, document, test, and [m3b] formally approve every emergency change by the next business day. [m4] Fourth, review whether it was [m4b] genuinely urgent. [bk] Spot the design trap at [g2] Grizzly. [g2a] Its policy had criteria, phone approval, and next-day review, [g2c] yet developers kept [g2d] permanent update access to production. That standing access breaks segregation every day, emergency or not. [g2f] Replacing it with [ti2] temporary, logged [g2g] break-glass access closes the back door. [pan] Now compare design with operation at Panda Industries. [pan1] Out of 120 changes in Year 1, [pan2] 30 were logged as emergencies, [pan4] a 25% rate that signals staff are skipping normal review. [pan3] [pan3b] Eight of the 30 lacked after-the-fact approval, [pan5] and the emergency log showed logins with [pan5b] no ticket at all. [pan6] Because the [pan6c] written policy was complete yet ignored, those are [ti3] [pan6b] operating deviations. To test operation, sample the emergency list for next-day testing and approval, and tie the break-glass log to tickets; reading the policy tests design, and sampling normal changes picks the wrong population.

## Standard, normal, and emergency paths (paths)

```screen
strip 3
# Match the review __@ti1 to the risk__
cards h=185
- @k1 ![catalog] __@k1+0.2* Standard__ ;; __@k1a Approved catalog__, // __@k1b low risk, routine__
- @k2 ![board] __@k2+0.2 Normal__ ;; Full review, plus CAB // for higher risk
- @k3 ![overtime] __@k3+0.2 Emergency__ ;; Phone auth, break-glass, // next-day approval
text @cab A __@cab2 Change Advisory Board (CAB)__ weighs risk across IT, security, and business
--- @kod
strip done 3 @kod4 1 exception
# Kodiak Corp.'s 5 "standard" changes: __@ti2 check the catalog__
table Change logged as standard | In approved catalog? | Audit result
- @c1 __@c1b Add virtual server storage__ (4 changes) | __@c1a Yes, written steps__ | @c1r __@c1r+0.2 Pass (4 of 5)__
- @c2 Raise payment approval limit (1 change) | __@c2n=yellow No, alters a control__ | @c2r __@kod4=yellow* 1 exception__
text @cat Always inspect approval of __@cat2 the catalog itself__, then check each ticket against it
```

Emergency changes sit beside two other paths that [ti1] match review to risk. [k1] A standard change is [k1b] low-risk, routine, follows written steps, and has a known outcome, like adding disk storage or updating anti-malware signatures. Management approves each type once in a [k1a] pre-authorized catalog, so individual instances need no separate approval, though they still get logged and follow written steps. [k2] A normal change follows the full review cycle, and higher-risk changes go to a [cab] [cab2] change advisory board, or {CAB|C A B}, spanning IT, security, and business teams. [k3] An emergency change takes the expedited path with next-day catch-up. [kod] Watch the standard-change trap at Kodiak Corp. Its approved catalog covers adding storage, updating signatures, and replacing failed disks. An auditor inspects five "standard" changes with no individual approval. [c1] Four [c1b] added storage using the [c1a] written procedure. [c1r] All four pass. [c2] The fifth raised the dollar threshold for a second payment approval. [c2n] Altering a payment control is never in the catalog, [c2r] so it's [kod4] one exception: an unapproved normal change. [cat] Always verify approval of [cat2] the catalog itself, then [ti2] check each change against it.

## Small IT teams and compensating controls (smallit)

```screen
strip 4
# Small IT teams __@ti1 cannot split every duty__
[left 38]
image team 3:2 w=460
[right]
big @sm Bear Co.: 2 IT staff write & deploy
list
- (x@bad1) @bad1 Peer review inside IT ;; __@bad1b=yellow Not independent__
- (x@bad2) @bad2 Annual signed statement ;; __@bad2b=yellow Assertion, not evidence__
- (x@bad3) @bad3 Year-end auditor sample ;; __@bad3b=yellow Not Bear Co.'s control__
--- @three3
# The __@ti2 three-part__ detective control outside IT
[left 38]
image siem-log-radar 1:1 w=460
[right]
big @kd Kodiak Corp.: 1 IT admin
list numbers
- @t1 __@t1+0.2* System-generated log__ ;; Code, settings, accounts; // __@t1b tamper-resistant__
- @t2 __@t2+0.2* Independent monthly review__ ;; Sent to controller // to __@t2b match approvals__
- @t3 __@t3+0.2 Follow-up & sign-off__ ;; Question mismatches; // __@t3b sign and file log__
--- @trap
strip done 4 @tr5 Source decides
# Polar Inc.'s fatal trap: __@ti3=yellow who built the list?__
buckets h=190
- @tr1 ![siem-log-radar] Kodiak Corp. (works)
  - System emails __@tr1a its own change log__
  - Controller ties every row to approval
  - __@tr1b* Catches unapproved changes__
- @tr2 ![audit] Polar Inc. (fails)
  - IT admin types __@tr2b=yellow* his own spreadsheet__
  - Controller ties __@tr2c every listed row__
  - __@tr5=yellow Omitted changes__ stay __@tr5b=yellow invisible__
```

What if a company is too small for segregation of duties? [sm] Bear Co. has just two IT staff who both write changes and deploy them, and Bear cannot hire a third. [ti1] Three common answers fail on the exam. [bad1] Peer review inside IT fails because both staff can deploy unseen, so it's [bad1b] not independent. [bad2] An annual compliance statement is an [bad2b] assertion, not evidence. [bad3] And year-end auditor ticket sampling [bad3b] isn't Bear's own control, plus tickets miss bypasses. [three3] Instead, use a [ti2] three-part detective control outside IT. [kd] At Kodiak Corp., which has one IT administrator, [t1] the system itself logs every program, parameter, and account change in a [t1b] tamper-resistant log IT cannot silently edit. [t2] Each month, the system emails that log straight to the controller, who [t2b] ties every entry to an approved request. [t3] The controller investigates any unmatched line and [t3b] signs and files the log. [trap] Now spot Polar Inc.'s fatal trap. Polar's sole IT administrator [tr2] types changes into [tr2b] his own monthly spreadsheet. The controller matches [tr2c] every listed row, and an auditor reperforming the review finds 100% approved. Yet the control fails completely. Monthly timing is fine, and verifying authorization takes authority, not programming skills. [tr5] It fails because [ti3] the person being checked built the list, so unauthorized changes are simply omitted and [tr5b] stay invisible. [tr1] Only a system-generated log [tr1a] sent straight from the server [tr1b] covers the full population.

## Choosing the right response (decide)

```screen
strip off
# Match each limit __@ti1 to its exact safeguard__
fork branch=740
- @f1 Can the patch apply safely? | @f1n No > __@f1r* Time-limited exception + isolation__
- @f2 Can the live failure wait? | @f2n No > __@f2r* Break-glass ID + next-day approval__
- @f3 Enough IT staff to split duties? | @f3n No > __@f3r* Independent review of system log__
- @f4 (end) Run the full normal change process
--- @soc
# Under __@ti2 SOC 2__ (__@cc1 CC8.1__), inspect this evidence
[left 38]
image soc-trust-boundary 1:1 w=460
[right]
table Exception path | Audit evidence to inspect
- @a1 Unpatchable gear | __@a1b* Owner sign-off__, expiry, // firewall & segment rules
- @a2 Emergency change | __@a2b* Break-glass log__ tied // to next-day approvals
- @a3 Small IT team | __@a3b* Tamper-resistant log__ // signed by controller
```

Put all three exception paths on one map so you can [ti1] pick the right safeguard fast. [f1] Can the security patch be applied safely? [f1n] If not, approve a [f1r] time-limited exception with network isolation, blocked ports, a virtual patch, and closer monitoring. [f2] Can a live production failure wait? [f2n] If not, use phone authorization, a [f2r] temporary logged break-glass account, and next-business-day testing and approval. [f3] Are there enough IT staff to segregate duties? [f3n] If not, run an [f3r] independent monthly review of a system-generated change log outside IT. [f4] Otherwise, run the full normal change process. [soc] Tie all three to [ti2] SOC 2 common criterion [cc1] {CC8.1|C C eight point one}, which covers authorizing, testing, documenting, and implementing changes across infrastructure, data, software, and procedures. Even on an exception path, auditors inspect hard proof: [a1] [a1b] owner sign-offs, expiry dates, and firewall rules for unpatchable gear, [a2] [a2b] break-glass logs tied to next-day approvals for emergencies, [a3] and [a3b] system-generated logs signed monthly by the controller for small IT teams.

## Everything on one screen (recap)

```screen
# Patches, emergencies, and small teams, in order
recap
- @r1 :scan-search: Patch validation | @r1b Always __@z1* confirm install__ on every server
- @r2 :shield-alert: Unpatchable gear | @r2b __@z2* Time-limited exception__, isolation, virtual patch
- @r3 :key-round: Emergency access | @r3b __@z3* Temporary break-glass ID__, never standing rights
- @r4 :clipboard-check: Emergency review | @r4b Next-day __@z4* test & approval__; watch high rates
- @r5 :book-open: Standard catalog | @r5b Pre-authorized low risk; __@z5=yellow* never controls__
- @r6 :radar: Small IT teams | @r6b Controller ties __@z6* system-generated log__ monthly
```

Here it is on one screen. [r1] Patching isn't done at deployment: [r1b] [z1] validate every server so failed installs don't linger. [r2] When a patch cannot apply, [r2b] use a [z2] time-limited exception signed by the business owner, backed by segmentation and virtual patching. [r3] For emergencies, [r3b] issue a [z3] temporary, logged break-glass account, never standing developer access. [r4] Complete [r4b] [z4] next-day testing and approval, and flag a high emergency share as a bypass signal. [r5] Standard changes must match the approved catalog [r5b] and [z5] never alter controls. [r6] And in small IT teams, [r6b] an independent reviewer reconciles a [z6] system-generated log, never a self-made spreadsheet, every month.

## Where to go next (outro)

When the normal change process cannot run, controls move rather than disappear. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on change management. [next] In the next video, we follow one production change from its first ticket to live monitoring, plus the control totals that guard a data conversion. [date] See you there.
