---
number: 11.10
title: The nine description criteria
subtitle: DC1 through DC9, mapped across one system
bear: books
voice: Rob
spoken: shine
strip: DC1-DC3 Scope | DC4 Incidents | DC5-DC7 Controls | DC8-DC9 Gaps & changes
links: The System Description: the chapter, practice questions, and a simulation
---

## Why the description has nine rules (hook)

```screen
# Every SOC 2 report stands on __@ti1 management's description__
[left 38]
image report 1:1 w=460
[right]
big AICPA Description Criteria (DC 200)
list plain
- @who __@who1* Management__ prepares it; // the __@who2 service auditor__ evaluates it
- @why Sets scope for testing // and gets __@why2* its own opinion__
- @wrd SOC 2 wording: __@wrd2=line in accordance__ // with the description criteria
- @s1 Compare SOC 1: __@s1a "fairly presented"__
--- @disq
# Three claims that __@ti2 fail DC 200__ on sight
[left 38]
image audit 1:1 w=460
[right]
big Instant description misstatements
list
- (x@q1) @q1 __@q1a=yellow* Components that do not exist__ ;; Empty leased site in Denver is a plan
- (x@q2) @q2 __@q2a=yellow* Controls nobody performs__ ;; Describe only what is implemented
- (x@q3) @q3 __@q3a=yellow* Advertising claims__ ;; "Most secure" cannot be tested
```

Every SOC 2 report includes a long narrative written by the service organization, not the auditor: the system description. [who] [ti1] [who1] Management prepares it as the responsible party, while [who2] the service auditor evaluates it, never drafts it, to protect independence. [why] The description informs readers, sets scope for control testing, and receives [why2] its own opinion. [wrd] Under the AICPA Description Criteria, DC 200, a SOC 2 opinion says whether the description is presented [wrd2] in accordance with the description criteria. [s1] Compare SOC 1, which says [s1a] fairly presented. [disq] Three errors [ti2] fail DC 200 on sight. [q1] Implying [q1a] IT components exist when they do not: an empty leased site in Denver is a plan, not a standby site. [q2] Listing [q2a] controls nobody performs. [q3] Or making [q3a] advertising claims nobody can objectively test, like "most secure in the industry." [title] In this video, we'll walk DC1 through DC9 on Bear Co.'s payroll system: [dc12] services and commitments, [dc3] five components and boundaries, [dc4] incidents, [dc56] controls and user controls, [dc7] vendors and cloud layers, [dc8] not-relevant traps, and [dc9] Type 2 changes.

## Services and principal commitments (dc12)

```screen
strip 1
# __@ti1 DC1 and DC2__: services and commitments
[left 38]
image contract 1:1 w=460
[right]
big Bear Co.'s SOC 2 payroll
list plain
- @d1 __@d1a* DC1 Services__: payroll, // direct deposit, & portal
- @pr Privacy: state __@pr2 processor // or controller__ role
- @d2 __@d2a* DC2__: state __@d2b principal // promises__ right here
- @ref Contract links __@ref2=yellow* fail DC2__
--- @prin
# __@ti2 Principal promises__ vs. one-off deals
buckets h=185
- @b1 ![clear] __@b1a Required under DC2__
  - __@b1b 99.9% monthly uptime__ // for all 640 clients
  - __@b1c 72-hour breach notice__ // in every standard contract
  - Legal retention requirements
- @b2 ![vague] __@b2a Not required under DC2__
  - One custom clause keeping // __@b2b=yellow one client's data in Canada__
  - "See subscription agreement // __@b2c=yellow on request"__
```

Let's walk DC1 through DC9 on Bear Co., running payroll for 640 small businesses in a SOC 2 Type 2 examination covering security and availability. [ti1] [d1] [d1a] DC1 identifies the services in scope: payroll calculation, direct deposit files, and the client portal. [pr] When privacy is in scope, DC1 also states whether the entity acts as a [pr2] processor, controller, or both. [d2] [d2a] DC2 states the [d2b] principal service commitments and system requirements, including legal ones. [ref] Commitments must sit in the description itself: referring readers to customer agreements [ref2] fails DC2. [prin] What counts as [ti2] principal? [b1] [b1a] Promises helping a broad range of users understand the service. Bear's standard agreement promises [b1b] 99.9% monthly uptime and [b1c] 72-hour breach notice to all 640 clients, so both belong in DC2. [b2] [b2a] One negotiated clause keeping [b2b] one client's data in Canada is not principal, so DC2 does not require it. [b2c] And hiding standard promises behind a contract link fails.

## Five components and system boundaries (dc3)

```screen
# __@ti1 DC3__: five components build the system
table Component | What belongs here at Bear Co.
- @c1 __@c1a Infrastructure__ | Servers, storage, networks, cloud hosts
- @c2 __@c2a Software__ | Payroll app, operating systems, databases
- @c3 __@c3a People__ | Developers, operators, security, support
- @c4 __@c4a Procedures__ | Change management, access, incident response
- @c5 __@c5a Data__ | Uploads, databases, and __@c5b* payroll register outputs__
--- @bnd
# Drawing __@ti2 the boundary line__ at Bear Co.
[left 38]
image soc-trust-boundary 1:1 w=480
[right]
big Inside vs. outside the system
list
- (v@in1) @in1 __@in1a* Inside__: portal, app, DB, // __@in1b Kingfisher Industries' servers__
- (v@in2) @in2 __@in2a* Inside__: SIEM, scanner, support inbox, // __@in2b HR exit notice__ to IT
- (x@out1) @out1 __@out1a Outside (silent)__: time clocks, // bank's work, office cleaning
--- @trp
# Two __@ti3 DC3 boundary traps__
cards h=205
- @t1 ![policy-office] __@t1a* Say when it is outside__ ;; Billing and separate // onboarding migration: __@t1b state clearly // they are out__
- @t2 ![siem-log-radar] __@t2a* Whole data lifecycle__ ;; With confidentiality or privacy // in scope, __@t2b backups and deletion // scripts__ stay inside
```

[ti1] DC3 defines the system through five components and its boundaries. [c1] [c1a] Infrastructure covers physical and virtual resources. [c2] [c2a] Software covers the payroll app, operating systems, and databases. [c3] [c3a] People are governance, operations, security, and support staff. [c4] [c4a] Procedures are automated and manual steps. [c5] [c5a] Data covers inputs, databases, and [c5b] outputs like payroll registers. [bnd] Those five components draw [ti2] the boundary line. Ask one question: is it needed to provide the service or meet Bear's commitments? [in1] [in1a] Inside sit the portal, app, databases, and [in1b] Kingfisher Industries' servers, even when Kingfisher is carved out: carving out affects testing, not the system boundary. [in2] [in2a] Also inside are tools running controls like the SIEM and vulnerability scanner, the client support inbox, and [in2b] the HR exit notice to IT, even though the rest of HR sits outside. [out1] [out1a] Employers' time clocks, the bank's processing after delivery, and office cleaning sit outside, and office cleaning needs no mention. [trp] Watch two [ti3] DC3 traps. [t1] For nearby functions users might assume are covered, like billing or separate onboarding migration, [t1a] [t1b] state clearly they are outside. [t2] And when confidentiality or privacy is in scope, [t2a] boundaries cover the whole lifecycle, so [t2b] backups and deletion scripts stay inside.

## System incidents under DC4 (dc4)

```screen
strip done 1 @ev1 Five components set
strip 2
# __@ti1 DC4__: routine event or reportable incident?
fork
- @ev1 Did the event need management action // to prevent or reduce disruption? | @ev1n No > __@ev1r Routine event__ ;; Blocked scan or phish: out
- @ev2 Did it stem from a __@ev2a failed control__, // or a __@ev2b significant commitment failure__? | @ev2n No > __@ev2r Handled event__ ;; Planned maintenance: out
- @inc (end) __@inc2* Disclose under DC4__ (__@outg2 outages & breaches__, not SOC 1)
--- @disc
strip done 2 @nodis Four DC4 facts
# What __@ti2 a DC4 disclosure__ puts in and leaves out
[left 56]
doc Bear Co. DC4 Disclosure
- @f1 __@f1a Nature__ | Untested change downed portal
- @f2 __@f2a Timing__ | Aug 14, 02:00-16:00 (14 hrs)
- @f3 __@f3a Extent__ | Broke 99.9% uptime (45 min max)
- @f4 __@f4a Disposition__ | Rolled back; gate fixed; credited
[right]
note @out No exploit maps ;; Omit __@out2=yellow* versions or flaws__
note @nodis Never cures controls ;; __@nodis2=yellow* Modified opinion__ still possible
```

Next is [ti1] DC4, system incidents. [ev1] A blocked port scan or quarantined phishing email needs no intervention and breaks no promise: [ev1n] [ev1r] a routine event, not disclosed. [ev2] Announced maintenance excluded from the uptime promise stays out too. [ev2n] [ev2r] DC4 triggers when an incident either [ev2a] resulted from a control not suitably designed or operating effectively, or [ev2b] caused a significant failure to meet a commitment. [inc] [inc2] Disclose it under DC4, which covers [outg2] availability outages as well as breaches, unlike minimum SOC 1 criteria: a 14-hour outage after an untested change shatters 99.9% monthly uptime, which allows only about 45 minutes. [disc] Every [ti2] DC4 disclosure states four facts: [f1] [f1a] nature, [f2] [f2a] timing, [f3] [f3a] extent or effect, and [f4] [f4a] disposition. [out] Leave out technical roadmaps like [out2] software versions or the exact flaw exploited. [nodis] And remember the trap: disclosing an outage makes the description right under DC4, but never cures the broken control, so a [nodis2] modified opinion on controls can still follow.

## Controls and user controls (dc56)

```screen
strip 3
# __@ti1 DC5__: write controls an auditor can test
[left 38]
image checklist 1:1 w=460
[right]
big Implemented controls only
list
- (v@g1) @g1 __@g1a* Four specifics__: who, what, how, when
- (v@g2) @g2 "Each quarter, the security manager // disables accounts not on HR's list"
- (x@b1) @b1 "__@b1a=yellow* Periodically__ reviewed by // __@b1b=yellow appropriate personnel__"
- (x@b2) @b2 "Committed to __@b2a=yellow industry best practices__"
--- @cuec
# __@ti2 DC6__: controls Bear Co. assumes users run
[left 38]
image zero-trust-keycard 1:1 w=460
[right]
big Complementary User Entity Controls (CUECs)
list plain
- @u1 Must be __@u1a* complete, accurate, and relevant__ // to meet commitments together
- @u2 Example: employers __@u2a disable logins__ // when their own payroll clerk leaves
- @u3 Not CUECs: __@u3a=yellow* paying invoices on time__ // or controls at __@u3b=yellow a vendor (CSOCs)__
```

Now look at the controls. [ti1] DC5 maps applicable Trust Services Criteria to Bear Co.'s controls; when the description points to the controls table in Section {IV|four}, those controls are part of the description. [g1] List only implemented controls, stating [g1a] who performs it, what it applies to, how it works, and when. [g2] "Each quarter, the security manager disables accounts not on HR's staff list" is specific and testable. [b1] Vague lines like [b1a] periodically or [b1b] appropriate personnel, [b2] or statements of intent like [b2a] industry best practices, fail DC5. [cuec] Next is [ti2] DC6, complementary user entity controls, or {CUECs|C U E C's}: controls Bear's design assumes customers perform alongside Bear's controls. [u1] DC6 requires them to be [u1a] complete, accurate, and relevant. [u2] Bear cannot know when a client's clerk quits, so [u2a] employers disabling departed users' portal logins is a classic {CUEC|C U E C}. [u3] Exclude two non-{CUECs|C U E C's}: [u3a] paying invoices on time is a billing duty, not a control, and vendor controls belong in DC7 as [u3b] {CSOCs|C S O C's}.

## Subservice organizations and the cloud (dc7)

```screen
# __@ti1 DC7__: carve-out vs. inclusive for vendors
table Item | Carve-out | Inclusive
- @m1 Services | Stated | Stated
- @m2 Controls | __@m2a* CSOCs assumed__ (untested) | __@m2b Detailed controls__ (tested)
- @m3 __@m3a* Monitoring__ | __@m3b Required__ (review SOC) | __@m3c Required__
note @mon Monitoring checks __@mon2* deviations and CUECs__ ;; Filing unread or citing a contract clause is not monitoring
--- @cld
strip done 3 @c2 Cloud line moves
# On public cloud, __@ti2 shared responsibility__ splits DC5 and DC7
[left 40]
image cloud-shared-layers 4:3 w=480
[right]
big @c2 IaaS vs. PaaS (carved-out)
list plain
- @ia __@ia1* IaaS__: data centers & hypervisors // are __@ia2 DC7 CSOCs__
- @ia3 OS patching & firewalls // are __@ia4 Bear Co.'s DC5__
- @pa __@pa1* PaaS__: OS & DB patching // shifts to __@pa2 DC7 CSOCs__
- @stay Data access & keys __@stay2 stay DC5__
```

When a vendor's services and controls are necessary to meet Bear's commitments, [ti1] DC7 applies regardless of contract size: a $40,000 backup vendor counts while a $2 million ad agency does not. [m1] Both methods state Kingfisher Industries' services. [m2] Carve-out lists criteria intended to be met and [m2a] assumed {CSOCs|C S O C's}, untested. Inclusive separately identifies [m2b] Kingfisher's components and controls, and tests them. [m3] Crucially, Bear's [m3a] own monitoring is [m3b] [m3c] required under both methods. [mon] Filing a vendor's SOC 2 report unread or citing a contract clause is not monitoring: Bear must [mon2] evaluate deviations, follow up, and confirm Bear performs Kingfisher's {CUECs|C U E C's}, or run site visits when no SOC report exists. [cld] [c2] On public cloud, [ti2] shared responsibility sets DC5 versus DC7. [ia] Under [ia1] {IaaS|I A A S}, infrastructure as a service, the host's data centers and hypervisors are [ia2] DC7 {CSOCs|C S O C's}, [ia3] while Bear's operating system patching and virtual firewalls sit in [ia4] DC5. [pa] Shift to [pa1] {PaaS|P A A S}, platform as a service, and operating system and database patching cross over into [pa2] DC7 {CSOCs|C S O C's}, [stay] while data access and customer-managed keys [stay2] stay in DC5.

## Criteria not relevant vs. not met (dc8)

```screen
strip 4
# __@ti1 DC8__: when a criterion truly does not apply
[left 38]
image three-folders 1:1 w=460
[right]
big Identify it, and explain why
list plain
- @ok1 Valid test: __@ok1a* activity is not part // of the system__
- @ok2 Example: employers obtain consent: // __@ok2a P2.1 not relevant__ to Bear Co.
- @pof Unaddressed __@pof2 points of focus__ // never make a criterion irrelevant
--- @bad
# Three __@ti2 invalid excuses__ under DC8
table Tempting excuse in draft | Why DC8 rejects it
- @x1 "A __@x1a carved-out vendor__ does it" | Relevant; met via __@x1b* DC7 CSOCs__
- @x2 "Our __@x2a written policy forbids__ it" | Relevant; need __@x2b* controls__ to enforce it
- @x3 "We __@x3a=yellow* have no control__ for it" (A1.3) | __@x3b=yellow* Not met__ (deficiency), not irrelevant
```

[ti1] DC8 identifies any applicable criterion not relevant to the system and states why. [ok1] One valid test decides it: [ok1a] the activity or risk simply is not part of the system. [ok2] If employers collect employee data and obtain consent before uploading, Bear can mark [ok2a] P2.1 not relevant with that reason. [pof] Remember [pof2] points of focus are guidance only, so skipping one never requires DC8. [bad] Guard against [ti2] three invalid DC8 excuses. [x1] Saying a [x1a] carved-out vendor performs it: outsourcing stays relevant through [x1b] DC7 {CSOCs|C S O C's}. [x2] Saying [x2a] written policy forbids it: Bear still needs [x2b] controls preventing or detecting the banned act. [x3] And claiming A1.3 on recovery testing is not relevant because [x3a] Bear never tests backups: if Bear holds backups, A1.3 is relevant and missing tests mean it is [x3b] not met, a design deficiency. Calling a missing control not relevant misstates the description, and refusing to include an applicable criterion leads to a disclaimer or withdrawal.

## Type 2 changes and auditor checks (dc9)

```screen
# __@ti1 DC9__: Type 2 describes before and after
timeline 0..12 pad=0
- @yr year gray 0..12 Year 2
- @t1 2.4 w=220 __@t1a Jan 1__ ;; Change board
- @t2 7.2 w=280 __@t2a=yellow Aug 1__ ;; Pipeline launches
- @t3 11.4 w=220 __@t3a Dec 31__ ;; Period ends
- @s1 span gray 2.4..7.2 210 changes (old DC5)
- @s2 span green 7.2..11.4 290 changes (new DC5)
note @t1r Type 1 reports have __@t1r2=yellow* no DC9__ ;; Type 1 speaks as of one single date
--- @cor
strip done 4 @chk Checked outside logs
# How the auditor checks __@ti2 DC4, DC7, and DC9__
[left 38]
image filing-cabinet 1:1 w=460
[right]
big @chk Records beyond management's logs
list plain
- @r1 __@r1a* Service credit schedule__: missed uptime (DC4)
- @r2 __@r2a* Board and IT minutes__: vendors & shifts (DC7, DC9)
- @r3 __@r3a* AP vendor file__: unlisted providers (DC7)
- @r4 __@r4a* Rolled-forward draft__ from last year: // __@r4b=yellow high omission risk__
```

[ti1] DC9 applies only to Type 2 reports, which cover a full period. [yr] Suppose in Year 2, [t1] [t1a] Bear's change board approved 210 changes from January through July, [s1] [t2] then on [t2a] August 1 Bear switched to an automated pipeline for 290 changes [s2] [t3] through [t3a] December 31. Describing only the pipeline fails both DC5 and DC9: Bear must describe both controls under DC5, and under DC9 give the August 1 date plus how approval worked before and after. DC9 also covers major shifts in personnel, architecture, organization, or laws. [t1r] Type 1 speaks as of one date, so it has [t1r2] no DC9. [cor] Finally, how does the auditor corroborate [ti2] DC4, DC7, and DC9? Management's own logs can omit events, so [chk] inspect independent records. [r1] [r1a] Service credit schedules expose missed uptime for DC4. [r2] [r2a] Board and IT steering minutes reveal reorganizations and new platforms for DC7 and DC9. [r3] [r3a] Accounts payable vendor files catch unlisted subservice organizations for DC7. [r4] And a [r4a] rolled-forward draft from last year with new dates signals [r4b] high omission risk.

## DC1 through DC9 on one screen (recap)

```screen
# The nine SOC 2 description criteria (DC 200)
recap
- @r1 :file-text: DC1 & DC2 | Name services; state __@z1* principal promises__
- @r2 :layers: DC3 Boundaries | Five components; state __@z2* nearby exclusions__
- @r3 :triangle-alert: DC4 Incidents | Four facts; disclosure __@z3* never cures__
- @r4 :list-checks: DC5 & DC6 | Testable __@z4* controls__ & complete __@z5* CUECs__
- @r5 :server: DC7 Vendors | Carve-out or inclusive; __@z6* monitor__ both
- @r6 :history: DC8 & DC9 | Never hide __@z7* not met__; Type 2 __@z8 before & after__
```

Here are all nine criteria on one screen. [r1] DC1 names services, and DC2 states [z1] principal commitments directly in the description. [r2] DC3 maps five components and boundaries, stating [z2] nearby exclusions clearly and covering the whole lifecycle when confidentiality or privacy applies. [r3] DC4 reports incidents with nature, timing, extent, and disposition, minus exploit details, remembering disclosure [z3] never cures a failed control. [r4] DC5 writes testable [z4] implemented controls, and DC6 lists complete [z5] {CUECs|C U E C's}. [r5] DC7 presents vendors by carve-out or inclusive method, splits cloud layers accurately, and requires [z6] monitoring both ways. [r6] DC8 never disguises [z7] not met as not relevant, and DC9 gives Type 2 [z8] before-and-after changes checked against service credits, minutes, and vendor files.

## Where to go next (outro)

Knowing DC1 through DC9 turns a vague draft into a testable boundary for the entire SOC 2 report. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation on this topic. [next] In the next video, we cover everything required before fieldwork starts and before signing: preconditions, assertions, readiness assessments, materiality, and written representations. [date] See you there.
