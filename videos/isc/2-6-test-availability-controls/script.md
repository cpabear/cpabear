---
number: 2.6
title: Test the availability controls
subtitle: A1.1 through A1.3 in a SOC 2 engagement, from capacity to proven restores
bear: flag
voice: Rob
spoken: shine
strip: A1.1-A1.3 | Capacity & BIA | Sites & power | Proven restores
links: Availability: the chapter, practice questions, and a simulation
---

## Proving a system stays up (hook)

```screen
# A written recovery plan is __@ti1=yellow not audit evidence__
[left 38]
image disaster-hot-site 1:1 w=460
[right]
big Availability in SOC 2
list plain
- @av Systems stay __@av1* available for operation and use__
- @add Adds __@add1* A1.1 through A1.3__ // on top of Common Criteria
- @gap Untested binders give __@gap1=yellow false comfort__ // until numbers and restores are tested
--- @three
# Three __@ti2 SOC 2__ availability questions
cards h=200
- @c1 ![siem-log-radar] __@c1a* A1.1 Capacity__ ;; Monitor demand and // add room in time
- @c2 ![data-center] __@c2a* A1.2 Infrastructure__ ;; Power, backups, and // alternate sites
- @c3 ![checklist] __@c3a* A1.3 Recovery tests__ ;; Prove backups restore // complete and on time
```

A company can hand you a thick disaster recovery binder and still lose a day of orders when a server crashes. [ti1] A written plan is not audit evidence. [av] In a SOC 2 engagement covering availability, the service auditor tests whether systems stay [av1] available for operation and use to meet service commitments. [add] That adds three criteria, [add1] {A1.1|A one point one} through {A1.3|A one point three}, on top of the Common Criteria. [gap] Untested binders only give [gap1] false comfort. [three] Follow a service auditor examining Panda Industries, a cloud billing and hosting provider, across three [ti2] SOC 2 availability questions. [c1] Under [c1a] {A1.1|A one point one}, does Panda monitor capacity and add room before systems fill up? [c2] Under [c2a] {A1.2|A one point two}, are power protections, backups, and alternate sites in place? [c3] And under [c3a] {A1.3|A one point three}, does Panda test recovery and prove backups actually restore? [title] In this video, we'll audit Panda Industries end to end: [cap] capacity math under A1.1, [bia] the business impact analysis, [sites] alternate sites and power under A1.2, [restore] concrete restore evidence under A1.3, and [findings] classifying every SOC 2 finding.

## Testing capacity monitoring under A1.1 (cap)

```screen
strip 1
# __@ti1 A1.1__ asks whether warning beats lead time
[left 38]
image alarm-watch 1:1 w=460
[right]
big Panda Industries (99.9% SLA)
list plain
- @a1 Alert fires at __@a1a 75% capacity__
- @a2 Peak usage grows __@a2a 5 points a day__
- @a3 Adding capacity takes __@a3a 7 days__
- @a4 Every alert fired on time: __@a4a=yellow sound design?__
--- @math
# __@ti2 Five days of warning__ misses a seven-day build
stack max=100 Panda Industries' processing capacity
- @u1 gray 75 75% ;; Already used at alert
- @u2 green 25 __@u2a 25% headroom__ ;; 5 days at 5 points/day
eq @eq1 __@eq1a 25 points__ ÷ __@eq1b 5 / day__ | @eq2 = ((@eq2a 5 days)) warning | @eq3 vs. __@eq3a=yellow* 7 days__ to add
note @fix Design deficiency for A1.1 ;; @fix2 Lowering alert to 60% gives 40 ÷ 5 = __@fix3* 8 days__
--- @opcap
strip done 1 @o3 Warning > lead time
# Once design fits, test __@ti3 alert follow-up__
[left 38]
image exhibits 1:1 w=460
[right]
table tight A1.1 capacity finding | Classification
- @o1 No capacity monitoring | __@o1a=yellow* Design deficiency__
- @o2 5-day alert, 7-day build | __@o2a=yellow* Design deficiency__
- @o3 8-day alert; __@o3a 2 of 25__ late | __@o3b* Operating deviation__
```

Start before anything fails, with [ti1] {A1.1|A one point one}: monitoring and managing processing capacity. [a1] Panda Industries promises 99.9% availability under its {SLA|S L A} and alerts operations at [a1a] 75% capacity. [a2] At peak, usage climbs [a2a] 5 percentage points a day, [a3] and adding capacity takes [a3a] 7 days. [a4] Every alert fired right on time. [a4a] Is the design suitable? [math] Check the timing. [u1] At the alert, 75% of capacity is already used, [u2] leaving [u2a] 25 points of headroom. [eq1] Divide [eq1a] 25 points by [eq1b] 5 points a day, [eq2] and the alert buys only [eq2a] [ti2] 5 days of warning. [eq3] Because adding servers takes [eq3a] 7 days, Panda runs out of room 2 days early even if engineers act instantly. Do not divide 75 or 100 by 5; only headroom above the threshold counts. [fix] That is a design deficiency for {A1.1|A one point one} despite zero operating misses. [fix2] Lowering the threshold to 60% gives 40 points of headroom, or [fix3] 8 days of warning, beating the 7-day build. [opcap] Once design leaves enough margin, including any response window before work starts, test [ti3] alert follow-up. [o1] No monitoring is a [o1a] design deficiency. [o2] Warning too late is a [o2a] design deficiency. [o3] Letting [o3a] 2 of 25 alerts sit unanswered for 4 days on an 8-day design is an [o3b] operating deviation, even if capacity never hit 100%.

## Checking the business impact analysis (bia)

```screen
strip 2
# Every recovery target starts in __@ti1 the BIA__
svg h=460
<g data-at="b1" data-fx="fade"><icon name="list-checks" x="150" y="24" size="72" /><text x="150" y="212" text-anchor="middle" font-weight="500">1. Functions</text><text x="150" y="256" text-anchor="middle" class="ax sm">Critical work</text><text x="150" y="292" text-anchor="middle" class="ax sm">and systems</text></g>
<g data-at="b2" data-fx="fade"><icon name="trending-up" x="470" y="24" size="72" class="green" /><text x="470" y="212" text-anchor="middle" font-weight="500">2. Impact</text><text x="470" y="256" text-anchor="middle" class="ax sm">Damage growth</text><text x="470" y="292" text-anchor="middle" class="ax sm">over time</text></g>
<g data-at="b3" data-fx="fade"><icon name="clock" x="790" y="24" size="72" class="green" /><text x="790" y="212" text-anchor="middle" font-weight="500">3. Objectives</text><text x="790" y="256" text-anchor="middle" class="ax sm">Set RTO,</text><text x="790" y="292" text-anchor="middle" class="ax sm">RPO, and MTD</text></g>
<g data-at="b4" data-fx="fade"><icon name="server" x="1110" y="24" size="72" /><text x="1110" y="212" text-anchor="middle" font-weight="500">4. Resources</text><text x="1110" y="256" text-anchor="middle" class="ax sm">Sites, people,</text><text x="1110" y="292" text-anchor="middle" class="ax sm">and backups</text></g>
<g data-at="b5" data-fx="fade"><icon name="arrow-up-narrow-wide" x="1430" y="24" size="72" /><text x="1430" y="212" text-anchor="middle" font-weight="500">5. Prioritize</text><text x="1430" y="256" text-anchor="middle" class="ax sm">Restore vital</text><text x="1430" y="292" text-anchor="middle" class="ax sm">work first</text></g>
<trail y="142" stops="b1 150, b2 470, b3 790, b4 1110, b5 1430" />
note @ord Order matters ;; @ord2 Measure __@ord3* impact over time__ before setting targets or picking tools
--- @impact
# Why __@ti2 disruption impact__ drives the targets
[left 38]
image hourglass 1:1 w=460
[right]
big Business impact analysis (BIA)
list plain
- @im1 Weigh financial, legal, operational, // and __@im1a reputational harm__ hour by hour
- @im2 __@im2a* RTO__: longest downtime // __@im2b* RPO__: largest data loss
- @im3 __@im3a* MTD__: outer limit where harm // turns __@im3b* severe or irreversible__
--- @table
strip done 2 @ok2 RTO <= MTD
# Spot the __@ti3=yellow broken row__ in Panda Industries' BIA
table tight System | RTO | RPO | MTD
- @t1 Payroll | 24 hr | 4 hr | 72 hr
- @t2 Accounts payable | 8 hr | 15 min | 48 hr
- @t3 __@t3a=yellow* General ledger__ | __@t3b=yellow 48 hr__ | 1 hr | __@t3c=yellow 24 hr__
- @t4 Fixed assets | 72 hr | __@t4a 168 hr__ | 240 hr
note @ok Two BIA checks ;; __@ok1* RTO cannot exceed MTD__ (fix GL); __@ok2 RPO > RTO is fine__
```

Recovery controls need a yardstick, and that comes from [ti1] the business impact analysis, or {BIA|B I A}. It moves in five steps. [b1] Identify critical functions and their systems. [b2] Assess how disruption impact grows over time. [b3] Set recovery targets: {RTO|R T O}, {RPO|R P O}, and {MTD|M T D}. [b4] Identify sites, backups, and staff needed to meet them. [b5] Prioritize recovery so vital work returns first. [ord] The exam tests that order: [ord2] measure [ord3] how impact grows over time before setting objectives or picking backup types and site vendors. [impact] [im1] That [ti2] impact check tracks financial, legal, operational, and [im1a] reputational harm hour by hour. [im2] It sets [im2a] {RTO|R T O}, longest acceptable downtime, and [im2b] {RPO|R P O}, largest acceptable data loss in time. [im3] Beyond them sits [im3a] {MTD|M T D}, where damage becomes [im3b] severe or irreversible. [table] Now audit Panda Industries' {BIA|B I A} for [ti3] the broken row. [t1] Payroll fits 24 hours inside 72: fine. [t2] Accounts payable fits 8 hours inside 48 with a 15-minute {RPO|R P O}: fine. [t3] Look at [t3a] the general ledger: its {RTO|R T O} is [t3b] 48 hours, longer than its [t3c] 24-hour {MTD|M T D}, so recovery would finish a full day after severe harm already hit. [t4] Fixed assets has a [t4a] 168-hour {RPO|R P O} above its 72-hour {RTO|R T O}. [ok] Keep both rules straight: [ok1] {RTO|R T O} can never exceed {MTD|M T D}, [ok2] while {RPO|R P O} can exceed {RTO|R T O} because data loss and downtime are separate clocks.

## Sites and protections under A1.2 (sites)

```screen
strip 3
# __@ti1 Alternate sites__ trade cost for speed
table tight Site type | What is ready | Time | Cost
- @s1 __@s1a* Hot site__ | Current systems & data | __@s1b* Min to hours__ | Highest
- @s2 __@s2a* Cloud recovery__ | Replicated, on demand | __@s2b* Min to hours__ | Storage first
- @s3 __@s3a Warm site__ | Hardware; load data | __@s3b Hours to days__ | Moderate
- @s4 __@s4a Cold site__ | Space, power, cooling | __@s4b=yellow Days to weeks__ | Lowest
--- @mismatch
# A warm site on an __@ti2=yellow 8-hour RTO__ fails A1.2
[left 38]
image cloud-shared-layers 4:3 w=480
[right]
doc Billing BIA & site ;; Panda Industries
- @m1 Recovery time (RTO) | __@m1a 8 hours__
- @m2 Max downtime (MTD) | 72 hours
- @m3 (hl@m3a) Warm site restore | __@m3a=yellow* ~48 hours__
note @m4 Beat RTO, not just MTD ;; Needs a __@m4a* hot site or cloud recovery__
--- @env
strip done 3 @e3 Site, power, backups
# __@ti3 A1.2__ also guards primary power and backups
cards h=195
- @e1 ![servers] __@e1a* Power pair__ ;; UPS bridges seconds; // generator runs hours
- @e2 ![fire-station] __@e2a Heat & fire__ ;; Redundant cooling, // smoke, clean-agent gas
- @e3 ![broken-pipe] __@e3a Water & backups__ ;; Leak sensors, raised // floors, offsite copies
```

Criterion {A1.2|A one point two} covers recovery sites, backups, and environmental protections. Start with [ti1] alternate processing sites. [s1] A [s1a] hot site holds current systems and live data, resuming in [s1b] minutes to hours at the highest cost. [s2] [s2a] Cloud-based recovery replicates virtual systems to a cloud provider and starts them on demand in [s2b] minutes to hours while paying mainly for storage until needed. [s3] A [s3a] warm site has hardware and links ready, but loading systems and data takes [s3b] hours to days. [s4] A [s4a] cold site supplies space, power, and cooling only, taking [s4b] days to weeks. [mismatch] Always test the site against the {BIA|B I A}. [m1] Panda's billing system has an [m1a] [ti2] 8-hour {RTO|R T O} [m2] and a 72-hour {MTD|M T D}. [m3] Its leased warm site takes [m3a] about 48 hours to load and restore. Finishing inside the 72-hour {MTD|M T D} does not save it: missing the 8-hour {RTO|R T O} is an {A1.2|A one point two} design deficiency. [m4] Panda needs a [m4a] hot site or cloud-based recovery, picking cloud for the lower ongoing cost. [env] Remember that [ti3] {A1.2|A one point two} also protects the primary facility. [e1] For power, a {UPS|U P S} and backup generator work as a [e1a] pair: batteries take over instantly to bridge the 30 seconds a generator needs to start, while the generator runs for hours or days if tested under load with fresh fuel. [e2] Add [e2a] redundant cooling, smoke detection, and clean-agent fire suppression. [e3] Finish with [e3a] water leak sensors, raised floors, and encrypted backups stored off site, ideally with an immutable copy against ransomware.

## Proving a restore actually works (restore)

```screen
strip 4
# Four levels of __@ti1 recovery testing__ under A1.3
svg h=470
<g data-at="l1" data-fx="fade"><icon name="messages-square" x="180" y="20" size="74" /><text x="180" y="208" text-anchor="middle" font-weight="500">Tabletop</text><text x="180" y="252" text-anchor="middle" class="ax sm">Walk through</text><text x="180" y="288" text-anchor="middle" class="ax sm">in a meeting</text></g>
<g data-at="l2" data-fx="fade"><icon name="clipboard-list" x="580" y="20" size="74" /><text x="580" y="208" text-anchor="middle" font-weight="500">Simulation</text><text x="580" y="252" text-anchor="middle" class="ax sm">Rehearse a</text><text x="580" y="288" text-anchor="middle" class="ax sm">staged event</text></g>
<g data-at="l3" data-fx="fade"><icon name="copy" x="980" y="20" size="74" class="green" /><text x="980" y="208" text-anchor="middle" font-weight="500">Parallel test</text><text x="980" y="252" text-anchor="middle" class="ax sm">Run recovery site</text><text x="980" y="288" text-anchor="middle" class="ax sm">beside production</text></g>
<g data-at="l4" data-fx="fade"><icon name="power" x="1380" y="20" size="74" /><text x="1380" y="208" text-anchor="middle" font-weight="500">Full interruption</text><text x="1380" y="252" text-anchor="middle" class="ax sm">Switch live</text><text x="1380" y="288" text-anchor="middle" class="ax sm">traffic over</text></g>
<trail y="136" stops="l1 180, l2 580, l3 980, l4 1380" />
<arrow x="40" y="370" width="1500" class="green" data-at="par" text="Parallel test proves current data works without halting production" />
--- @weak
# Why "__@ti2=yellow backup succeeded__" misses A1.3
[left 38]
image plan 1:1 w=460
[right]
list
- (x@w1) @w1 Outdated DRP binder ;; Old __@w1a=yellow tape steps__ after a cloud move
- (x@w2) @w2 Tabletop minutes ;; Checks roles, __@w2a=yellow starts no server__
- (x@w3) @w3 "Backup completed" log ;; Untested copies can be __@w3a=yellow corrupt__
- (v@w4) @w4 __@w4a* Actual restore record__ ;; Proves data returns intact and on time
--- @proof
# __@ti3 Concrete evidence__ that a restore worked
[left 38]
image watched-count 1:1 w=460
[right]
doc Quarterly restore test ;; Panda Industries
- @p1 Environment | Isolated recovery server
- @p2 Elapsed time | __@p2a* 3 h 15 min__ (4-hr RTO)
- @p3 Tie-out | __@p3a* 142,800 rows__ & checksums
- @p4 Sign-off | Issues fixed; __@p4a* director signed__
```

Now turn to [ti1] {A1.3|A one point three}: testing recovery procedures and proving backups restore completely. Tests climb four levels. [l1] A tabletop exercise talks through an outage in a meeting. [l2] A simulation rehearses a staged event without running live data at the recovery site. [l3] A parallel test brings up the recovery site with current data alongside production. [l4] A full interruption test switches real traffic over, which is most realistic yet risks a live outage. [par] When management wants proof the recovery site handles current data without stopping orders, pick a parallel test. [weak] Reject weak evidence under {A1.3|A one point three}. [w1] A written {DRP|D R P} binder fails if never updated after system changes, such as [w1a] tape restore steps left after a cloud move. [w2] Tabletop notes check who calls whom [w2a] without booting a server. [w3] Even a [ti2] "backup succeeded" email only shows a write finished; [w3a] an untested backup can be corrupt or unreadable. [w4] Only an [w4a] actual restore record proves restorability. [proof] Inspect four items of [ti3] concrete evidence in Panda's quarterly restore packet. [p1] Confirm it ran in an isolated recovery environment. [p2] Inspect system timestamps against the {RTO|R T O}: here [p2a] 3 hours 15 minutes against a 4-hour limit. [p3] Verify [p3a] 142,800 restored rows and checksums match production. [p4] Confirm issues were fixed and [p4a] the infrastructure director signed the test record.

## Classifying findings for the report (findings)

```screen
# Sort each __@ti1 SOC 2__ availability finding
table tight Panda Industries' finding | Criterion | Classification
- @f1 Weekly backup for __@f1a 24-hr RPO__ | A1.2 | __@f1b=yellow* Design deficiency__
- @f2 Backups in __@f2a primary building__ | A1.2 | __@f2b=yellow* Design deficiency__
- @f3 __@f3a 3 of 40__ nightly jobs failed | A1.2 | __@f3b* Operating deviation__
- @f4 __@f4a 1 of 4__ quarterly tests skipped | A1.3 | __@f4b* Operating deviation__
--- @small
# Why __@ti2=yellow one missed quarter__ fails the control
[left 38]
image missed-date 1:1 w=460
[right]
big Small samples cannot absorb a miss
list plain
- @sm1 Quarterly & monthly samples are tiny // (__@sm1a 2 of 4 quarters__ or __@sm1b 2 of 12 months__)
- @sm2 One miss = control __@sm2a=yellow* did not operate__
- @sm3 Extending __@sm3a=yellow cannot rescue__ a sample of 2; // look for another tested control in time
--- @rep
strip done 4 @r4 Verify & report
# Reporting an exception in __@ti3 Section IV__
[left 38]
image signs-report 1:1 w=460
[right]
doc Section IV test results ;; Facts only
- @r1 __@r1a Number tested__ (all 4 quarters)
- @r2 __@r2a Nature, timing, and cause__ from inquiry
- @r3 Never call it __@r3a=yellow minor__ or claim it is __@r3b=yellow fixed__
- @r4 Whether __@r4a* A1.3 was met__ sits only in opinion
```

Finish by sorting [ti1] SOC 2 availability findings between design and operation. [f1] Weekly backups against a [f1a] 24-hour {RPO|R P O} can lose seven days even when every job runs: an {A1.2|A one point two} [f1b] design deficiency. [f2] Keeping backups only inside the [f2a] primary building fails a site disaster even when jobs succeed: another {A1.2|A one point two} [f2b] design deficiency. [f3] By contrast, when [f3a] 3 of 40 sampled nightly backups failed and went un-rerun, a sound control slipped: an {A1.2|A one point two} [f3b] operating deviation. [f4] Skipping [f4a] 1 of 4 required quarterly restore tests is an {A1.3|A one point three} [f4b] operating deviation. [small] Watch the sample trap on [ti2] quarterly and monthly controls. [sm1] Because they run seldom, samples are tiny, often [sm1a] 2 of 4 quarters or [sm1b] 2 of 12 months. [sm2] One miss means the control [sm2a] did not operate effectively, even with no outage. [sm3] Extending the sample works on a daily sample of 25, [sm3a] not a sample of 2. The criterion stays met only if another described, separately tested control covered the risk in time, like a full failover drill that same quarter. [rep] When writing the exception into [ti3] {Section IV|Section four}, stick strictly to facts. [r1] State [r1a] how many quarters were tested, [r2] plus the [r2a] nature, timing, and cause from inquiry. [r3] Never call it [r3a] minor or say it is [r3b] fixed. [r4] Management puts remediation in other information; whether [r4a] {A1.3|A one point three} was met appears only in the opinion.

## Availability controls on one screen (recap)

```screen
# Availability controls in __@ti1 a SOC 2 engagement__
recap
- @r1 :gauge: A1.1 capacity | Warning period must __@r1a* beat build lead time__
- @r2 :clipboard-list: BIA targets | Impact over time first; __@r2a* RTO cannot exceed MTD__
- @r3 :building-2: A1.2 sites | Match site speed to __@r3a* RTO first, then cost__
- @r4 :zap: A1.2 primary | Pair __@r4a* UPS & generator__; keep backups offsite
- @r5 :database-backup: A1.3 restores | Inspect __@r5a* isolated restore, time, counts & checksums__
- @r6 :scale: Findings | Weak schedule/site = __@r6a* design__; miss = __@r6b* operation__
```

Here is the availability testing checklist in [ti1] a SOC 2 engagement. [r1] Under {A1.1|A one point one}, check capacity math: headroom warning must [r1a] beat lead time to add capacity. [r2] In the {BIA|B I A}, assess impact over time before picking tools, and verify [r2a] {RTO|R T O} never exceeds {MTD|M T D}. [r3] Under {A1.2|A one point two}, match the alternate site to [r3a] {RTO|R T O} first, then lowest cost. [r4] Guard the primary site with a [r4a] {UPS|U P S} and tested generator, cooling, fire suppression, and encrypted offsite backups. [r5] Under {A1.3|A one point three}, inspect an [r5a] isolated restore with elapsed time, row counts, checksums, and sign-off. [r6] And sort cleanly: weak schedules or sites are [r6a] design deficiencies; failed backups or skipped tests are [r6b] operating deviations.

## Where to go next (outro)

Availability is proven by capacity math and real restore logs, never by a binder on a shelf. [links] The full Availability chapter is free on cpabear.com, with practice questions and a simulation. [next] Next, we shift from keeping systems up to changing them safely: the four tests every update should pass before production. [date] See you there.
