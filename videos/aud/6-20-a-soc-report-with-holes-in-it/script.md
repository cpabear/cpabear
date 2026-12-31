---
number: 6.20
title: A SOC report // with holes in it
subtitle: Gaps, deviations, customer controls, and carved-out providers
bear: laptop
voice: Rob
spoken: shine
strip: Gap | Deviations | CUECs | Subservice
links: SOC Reports: the chapter, practice questions, and a simulation
---

## Clean on page one, holes inside (hook)

```screen
# An unmodified SOC 1 report is __@ti1 not the finish line__
[left 38]
image report 1:1 w=490
[right]
big @so System and Organization Controls
list plain
- @s1 A __@s1b SOC 1 Type 2__ report // tests a provider's controls over time
- @s2 Even with a clean opinion, // __@s2b=yellow* four holes__ can block reliance
--- @four
# Four holes to look for in __@ti2 every SOC 1 report__
cards h=210
- @f1 ![soc-report-gap-bridge] __@f1b* Gap period__ ;; Report ends before // your client's year-end
- @f2 ![torn-report] __@f2b* Deviations__ ;; Failed tests inside // a clean opinion
- @f3 ![keys] __@f3b* CUECs__ ;; Controls left to // your client
- @f4 ![soc-trust-boundary] __@f4b* Subservice__ ;; A provider's // own provider
small @f3 CUECs: complementary user entity controls
--- @who
# Meet __@ti3 Panda Retail Corp.__ in Year 2
[left 38]
image pay-stubs 1:1 w=480
[right]
big Year-end: December 31, Year 2
list plain
- @w1 Outsources __@w1b $18 million__ of payroll // to Polar Payroll Co.
- @w2 Polar Payroll Co. hosts its servers // at __@w2b Kodiak Data Corp.__
- @w3 Private company: __@w3b AICPA__ rules (GAAS)
```

Getting an unmodified [s1] [s1b] SOC 1 Type 2 report from a client's payroll provider feels like [ti1] the finish line. [so] SOC stands for System and Organization Controls, and a Type 2 report tests whether controls worked over a period. [s2] Yet even a clean opinion can hide [s2b] four holes that block you from relying on it as planned. [four] Look for all four in [ti2] every SOC 1 report: [f1] a [f1b] gap period after the report ends, [f2] test [f2b] deviations inside a clean opinion, [f3] [f3b] complementary user entity controls, or {CUECs|C U E Cs}, left to the customer, [f4] and a carved-out [f4b] subservice organization, meaning a provider's provider. [who] We will diagnose all four at [ti3] Panda Retail Corp. in Year 2. [w1] It outsources [w1b] $18 million of payroll to Polar Payroll Co., [w2] which hosts its servers at [w2b] Kodiak Data Corp. [w3] Because Panda Retail Corp. is private, we follow [w3b] AICPA auditing standards, or GAAS. [title] In this video, we'll check [setup] who wrote the report, then work through [gap] the gap period and bridge letters, [dev] deviations inside a clean opinion, [cuec] controls left to the customer, [sub] subservice organizations, [report] and what happens to our opinion.

## First check before reading the holes (setup)

```screen
# Check __@ti1 the service auditor__ before relying on anything
[left 38]
image audit 1:1 w=480
[right]
list numbers
- @c1 __@c1b* Competence__ ;; Qualified to examine payroll controls
- @c2 __@c2b* Independence__ ;; Independent of __@c2c* Polar Payroll Co.__
- @c3 __@c3b* Standards__ ;; Issued under proper attestation rules
--- @trap0
# Independent of __@ti2 which company__?
buckets h=210
- @t1 ![pay-stubs] Polar Payroll Co.
  - @t1a The __@t1b* service organization__
  - @t1c Independence here __@t1d* is required__
- @t2 ![office] Panda Retail Corp.
  - @t2a The user entity
  - @t2b Service auditor needs // __@t2c=yellow no tie__ to Panda Retail Corp.
--- @wp
# Evaluate __@ti3 the report itself__
[left 38]
image report 1:1 w=460
[right]
list
- (v@w1) @w1 Same SOC 1 report goes to // __@w1b all customers__ and their auditors
- (x@w2) @w2 User auditor does __@w2b=yellow* not__ need // the service auditor's working papers
```

Before chasing any hole, confirm you can trust [ti1] the service auditor who wrote the report. [c1] Check the firm's [c1b] competence, [c2] its [c2b] independence from [c2c] Polar Payroll Co., [c3] and the adequacy of the [c3b] standards behind the report. [trap0] Watch a classic exam trap: independent of [ti2] which company? [t1] The service auditor examines [t1a] [t1b] the service organization, Polar Payroll Co., so independence from Polar Payroll Co. [t1c] [t1d] is required. [t2] It does not audit [t2a] Panda Retail Corp., [t2b] and needs [t2c] no relationship with Panda at all. [wp] Remember one more detail: [w1] the same SOC 1 report goes to [w1b] all of Polar's customers and their auditors. [w2] You evaluate [ti3] the report itself and do [w2b] not need access to the service auditor's working papers.

## Hole 1: the gap period and bridge letters (gap)

```screen
strip 1
strip done 1 @g0 6-month gap
# Half of Year 2 sits in __@ti1=yellow the gap period__
[left 40]
image soc-report-gap-bridge 1:1 w=500
[right]
big @g0 Panda Retail Corp., Year 2
list plain
- @g1 SOC 1 Type 2 covers July 1, Year 1 // through __@g1b June 30, Year 2__
- @g2 Leaves a __@g2b=yellow* 6-month gap__ // (July through December)
- @g3 __@g3b $9 million__ covered; // __@g3c=yellow $9 million__ untested
--- @tl
# Timeline of __@ti2 the 6-month gap__
timeline 0..18 pad=0
- @t0 year gray 0..6 Year 1
- @t1 year gray 6..18 Year 2
- @t2 0 w=260 July 1 ;; Report starts
- @t3 6 w=260 Jan 1 ;; Year 2 starts
- @t4 12 w=290 __@t4b June 30__ ;; Report ends
- @t5 18 w=260 Dec 31 ;; Year-end
- @t6 span green 0..12 SOC 1 Type 2 report
- @t7 span gray row=2 12..18 __@t7b=yellow* 6-month gap ($9M)__
--- @stk
# Half of Year 2 payroll sits __@ti6=yellow untested__
stack max=18 Panda Retail Corp., Year 2 payroll ($18 million)
- @k1 green 9 $9 million ;; Jan to Jun: covered
- @k2 gray 9 __@k2b=yellow* $9 million__ ;; Jul to Dec: gap period
text @k3 A 6-month gap leaves __@k3b=yellow* 50%__ of payroll outside the report
--- @br
# A bridge letter is __@ti3=yellow inquiry evidence only__
doc Bridge letter ;; Polar Payroll Co., July 1 to December 31, Year 2
- @b1 Changes to controls | None reported
- @b2 Known deficiencies | None reported
- @b3 Signed by | __@b3b=yellow* Polar Payroll Co.'s management__
- @b4 Examined by a CPA? | __@b4b=yellow* No: carries no opinion__
--- @len
# A bridge letter alone is __@ti4=yellow NOT enough__ for a long gap
table Gap situation | What our audit team needs
- @l1 __@l1b Short gap__ (1 to 3 months) // and modest reliance | Bridge letter plus client monitoring // of provider reports
- @l2 __@l2b=yellow* Long gap__ (6 months) // or heavy reliance | Bridge letter is __@l2c=yellow* not enough__: // test client controls or do substantive work
text @l3 Four factors: __@l3b gap length, risk, planned reliance,__ // and __@l3c user controls__
--- @act1
# How we close the __@ti5 6-month gap__
[left 38]
image compensating-control-bridge 1:1 w=480
[right]
list numbers
- @a1 Read the __@a1b bridge letter__ // for any reported system changes
- @a2 Test Panda Retail Corp.'s // __@a2b* monthly payroll reconciliations__ // for July through December
- @a3 Or obtain the __@a3b next SOC 1 report__ // or expand substantive payroll tests
```

Now open Hole 1: [g0] the gap period. [g1] Polar Payroll Co.'s SOC 1 Type 2 report covers July 1, Year 1 through [g1b] June 30, Year 2. [g2] That leaves [ti1] [g2b] a six-month gap from July through December, Year 2. [g3] Half of Panda's payroll, [g3b] $9 million, sits inside the report, and [g3c] $9 million does not. [tl] Look at [ti2] the timeline. [t0] [t2] The report starts July 1 of Year 1, [t1] [t3] overlaps the first half of Year 2, [t4] and stops on [t4b] June 30. [t6] The green bar is tested. [t7] [t7b] The last six months through [t5] December 31 are not. [stk] Put the dollars on a bar: [k1] $9 million is covered, [k2] and [k2b] $9 million sits [ti6] untested, [k3] leaving [k3b] 50% of Year 2 payroll outside the report. [br] Polar Payroll Co. sends a bridge letter, also called a gap letter. [b1] It states there were no significant changes [b2] and no known deficiencies since June 30. [b3] Look at who signed it: [b3b] Polar Payroll Co.'s own management. [b4] Did any CPA examine it? [b4b] No. It carries no opinion and does not extend the service auditor's opinion. We treat it as [ti3] inquiry evidence only. [len] So [l3] four factors set our extra work: [l3b] gap length, risk, planned reliance, and [l3c] user controls. [l1] For a [l1b] short gap of one to three months with modest reliance, a bridge letter plus user monitoring may be enough. [l2] For a [l2b] six-month gap or heavy reliance, a bridge letter alone is [ti4] [l2c] never enough. [act1] To close [ti5] this six-month gap, [a1] we read the [a1b] bridge letter, [a2] test Panda's own [a2b] monthly payroll register reconciliations for July through December, [a3] or obtain the [a3b] next SOC 1 report if issued in time, or run more substantive payroll testing.

## Hole 2: deviations inside a clean opinion (dev)

```screen
strip 2
strip done 2 @d1 3 of 40 failed
# A clean opinion can still hold __@ti1=yellow failed tests__
doc SOC 1 Type 2 report ;; Section 4: Pay-rate change approvals
- @d1 Service auditor's opinion | __@d1b Unmodified__
- @d2 Rate changes sampled | 40
- @d3 Lacked second approval | __@d3b=yellow* 3 deviations__
- @d4 When they happened | __@d4b=yellow* All 3 in May__ (reviewer on leave)
--- @nar
# Why the opinion stays clean while __@ti2 we pull back__
table | Service auditor | Us (user auditor)
- @n1 Question | Was the __@n1b control objective__ achieved? | Can we rely on __@n1c* this specific control__?
- @n2 Answer | __@n2b Yes__, overall | __@n2c=yellow* Not for May__
text @n3 Always evaluate the __@n3b* nature and cause__ of every deviation
--- @dtp
# Three exam traps on __@ti3 SOC deviations__
list
- (x@x1) @x1 Rely anyway because the // opinion is __@x1b=yellow unmodified__
- (x@x2) @x2 Ask the service auditor // to __@x2b=yellow modify its opinion__
- (x@x3) @x3 Treat 3 deviations as // __@x3b=yellow* automatic dollar misstatements__
--- @act2
# What our audit team does __@ti5 instead__
[left 38]
image checklist 1:1 w=470
[right]
list
- (v@x4) @x4 __@x4b* Reduce planned reliance__ // on that provider control
- (v@x5) @x5 Test __@x5b* Panda Retail Corp.'s own__ // pay-rate review control
- (v@x6) @x6 Or run __@x6b* substantive tests__ // on May pay rates
--- @frd
# One more required question for __@ti4 client management__
[left 38]
image explains-books 1:1 w=490
[right]
big Ask Panda Retail Corp.'s management
list plain
- @q1 Did Polar Payroll Co. report // any __@q1b=yellow fraud__?
- @q2 Any __@q2b=yellow noncompliance__ // with laws or regulations?
- @q3 Any __@q3b=yellow* uncorrected misstatements__ // affecting our client?
```

Now turn to Hole 2: [d1] the opinion is [d1b] unmodified, yet section 4 holds [ti1] failed tests. [d2] Polar Payroll Co.'s service auditor tested 40 pay-rate changes [d3] and found [d3b] 3 deviations lacking required second approval. [d4] Worse, [d4b] all 3 happened in May while the reviewer was on leave. [nar] How can the report stay clean while [ti2] we pull back? [n1] The service auditor asks whether the broad [n1b] control objective was achieved across Polar's system, and says [n2] [n2b] yes overall. We ask a narrower question: can we rely on [n1c] this specific control for Panda's payroll accuracy? [n2c] Not for May. [n3] That is why we read past the opinion and evaluate the [n3b] nature and cause of every deviation: a month-long gap is far worse than an isolated slip. [dtp] Avoid [ti3] three exam traps. [x1] Never rely blindly just because the opinion is [x1b] unmodified. [x2] Never ask the service auditor to [x2b] modify its opinion; respond in our own audit. [x3] And never call deviations [x3b] automatic dollar misstatements; they are control failures that raise risk. [act2] Here is what our team does [ti5] instead: [x4] [x4b] reduce planned reliance on that provider control, [x5] test [x5b] Panda's own pay-rate review control, [x6] or run [x6b] substantive tests on May pay rates. [frd] Also ask [ti4] Panda Retail Corp.'s management whether Polar Payroll Co. reported [q1] any [q1b] fraud, [q2] [q2b] noncompliance with laws, [q3] or [q3b] uncorrected misstatements affecting Panda's financial statements.

## Hole 3: controls left to the customer (cuec)

```screen
strip 3
strip done 3 @u1 CUECs
# Control objectives rest on __@ti1 both companies__
[left 38]
image team 16:9 w=520
[right]
big @u1 Complementary user entity // controls (CUECs)
list plain
- @u2 Controls Polar Payroll Co. assumes // __@u2b* every customer performs__
- @u3 Listed in Polar Payroll Co.'s // __@u3b system description__
- @u4 Service auditor __@u4b=yellow* never tests them__
--- @lis
# Panda Retail Corp. skipped __@ti2=yellow one CUEC__
table CUEC listed in the SOC 1 report | At Panda Retail Corp.
- @c1 Approve hires and pay rates before sending | __@c1y Yes__
- @c2 Reconcile each payroll register before funding | __@c2y Yes__
- @c3 Remove portal logins within 24 hours of exit | __@c3n=yellow* Stopped in March__
--- @eff
# What happens when a __@ti3=yellow CUEC is missing__?
[left 38]
image keys 1:1 w=470
[right]
list
- (v@e1) @e1 Polar Payroll Co.'s SOC 1 // stays __@e1b unmodified__
- (x@e2) @e2 Control objective is __@e2b=yellow* not achieved__ // for Panda Retail Corp.
- (!) @e3 We __@e3b=yellow* cannot rely__ on related controls // as planned
--- @own
# Who owns CUECs, and __@ti4 who tests them__?
buckets h=210
- @o1 ![boss] Panda Retail Corp.
  - @o1a Designs and operates // __@o1b* every CUEC__
  - @o1c Monitors the provider's output
- @o2 ![audit] User auditor (us)
  - @o2a Must __@o2b* test CUECs__ to rely // on related controls
  - @o2c If missing: test portal logs // and __@o2d* expand substantive work__
```

Hole 3 sits at our own client. [u1] Service organizations design their controls assuming [u2] [u2b] every customer performs complementary user entity controls, or {CUECs|C U E Cs}, so [ti1] control objectives rest on both sides. [u3] Polar Payroll Co.'s management lists these {CUECs|C U E Cs} in its [u3b] system description, [u4] and the service auditor [u4b] never tests them. [lis] Look at the three {CUECs|C U E Cs} listed in Polar's report. [c1] Approve hires and pay rates before sending: Panda says [c1y] yes. [c2] Reconcile each register before funding: [c2y] yes. [c3] Remove portal logins within 24 hours when staff leave: Panda [ti2] [c3n] stopped doing that in March, leaving three former clerks with active logins. [eff] What happens when a [ti3] {CUEC|C U E C} is missing? [e1] Polar's SOC 1 report stays [e1b] unmodified, because it covers Polar's controls for all customers. [e2] Yet the related control objective is [e2b] not achieved for Panda Retail Corp., [e3] so we [e3b] cannot rely on related controls as planned. [own] Keep responsibilities clear on who owns {CUECs|C U E Cs} and [ti4] who tests them: [o1] [o1a] Panda's management designs and operates [o1b] every {CUEC|C U E C} [o1c] and monitors the provider; [o2] [o2a] we must [o2b] test {CUECs|C U E Cs} whenever we plan to rely on related provider controls. [o2c] When one fails, we inspect portal logs and [o2d] expand substantive payroll work.

## Hole 4: a provider's provider (sub)

```screen
strip 4
strip done 4 @sb0 Carve-out
# Polar Payroll Co. uses __@ti1 a subservice organization__
[left 38]
image soc-trust-boundary 1:1 w=490
[right]
big @sb0 Kodiak Data Corp.
list plain
- @sb1 Hosts Polar Payroll Co.'s // __@sb1b payroll servers and data__
- @sb2 Polar Payroll Co.'s management must // __@sb2b* identify it__ in the description
- @sb3 SOC 1 report uses __@sb3b inclusive__ // or __@sb3c* carve-out__ method
--- @inc
# Inclusive method: __@ti2 one report covers both__
svg h=340 w=1480
<g data-at="in1"><rect x="0" y="20" width="980" height="230" rx="12" fill="var(--tint)" /><text x="245" y="112" text-anchor="middle" font-weight="500">Polar Payroll Co.</text><text x="245" y="164" text-anchor="middle" class="ax sm">Service organization</text><text x="735" y="112" text-anchor="middle" font-weight="500">Kodiak Data Corp.</text><text x="735" y="164" text-anchor="middle" class="ax sm" hl="in2*">Controls included</text></g>
<text data-at="in3" x="0" y="314" class="ax">Both sets of controls are described and tested by Polar Payroll Co.'s service auditor</text>
--- @crv
# Carve-out method: __@ti4=yellow controls are left out__
svg h=340 w=1480
<g data-at="co1"><rect x="0" y="20" width="460" height="230" rx="12" fill="var(--tint)" /><text x="230" y="112" text-anchor="middle" font-weight="500">Polar Payroll Co.</text><text x="230" y="164" text-anchor="middle" class="ax sm">Controls tested</text></g>
<g data-at="co2"><rect x="520" y="20" width="460" height="230" rx="12" fill="var(--track)" /><text x="750" y="112" text-anchor="middle" font-weight="500">Kodiak Data Corp.</text><text x="750" y="164" text-anchor="middle" class="ax sm" hl="co2b=yellow*">Controls excluded</text></g>
<text data-at="co3" x="0" y="314" hl="co4*">Description still lists CSOCs: controls assumed at Kodiak Data Corp.</text>
--- @get
# Under carve-out, where do we get __@ti3 evidence__?
[left 38]
image data-center 1:1 w=480
[right]
list
- (x@g1) @g1 Not from Polar Payroll Co.'s // report or __@g1b=yellow inquiry alone__
- (x@g2) @g2 Not from testing // Panda Retail Corp.'s __@g2b=yellow CUECs__
- (v@g3) @g3 Obtain __@g3b* Kodiak Data Corp.'s // own SOC 1 report__ or test there
small @g3 CSOCs: complementary subservice organization controls
```

Hole 4 goes one layer deeper: [sb0] a provider's provider. [sb1] Polar Payroll Co. hosts its [sb1b] payroll servers and data at Kodiak Data Corp., making Kodiak [ti1] a subservice organization. [sb2] Polar Payroll Co.'s management, not its service auditor, is responsible for [sb2b] identifying Kodiak in the system description. [sb3] A SOC 1 report handles a subservice organization using either the [sb3b] inclusive or [sb3c] carve-out method. [inc] Under the inclusive method, [ti2] one report covers both companies: [in1] Kodiak Data Corp.'s relevant controls are [in2] included inside the green boundary, [in3] described and tested by Polar's service auditor. [crv] Under the carve-out method, [co1] Polar describes Kodiak's services, [co2] yet Kodiak's controls are [ti4] [co2b] excluded from the description and tests. [co3] Instead, Polar's description lists [co4] complementary subservice organization controls, or {CSOCs|C S O Cs}, that Polar assumes Kodiak performs. [get] Polar uses carve-out, and Kodiak's access controls matter to our audit. Where do we get [ti3] evidence? [g1] Not from Polar's report or [g1b] asking Polar's management alone. [g2] Not from testing Panda's [g2b] {CUECs|C U E Cs}, which cover Panda, not the data center. [g3] We obtain [g3b] Kodiak Data Corp.'s own SOC 1 Type 2 report, or perform other procedures on those controls.

## Effect on our auditor's report (report)

```screen
strip off
# Clean opinion: __@ti1=yellow never name__ the service auditor
[left 38]
image letter 1:1 w=480
[right]
list
- (v@r1) @r1 Enough evidence from other tests? // Issue __@r1b* an unmodified opinion__
- (x@r2) @r2 __@r2b=yellow* No reference__ to the service auditor // in an unmodified report
- (!) @r3 Never divide responsibility // (unlike a __@r3b group audit__)
--- @exc
# Only two times you __@ti5 mention__ the service auditor
cards h=220
- @e1 ![gavel] __@e1b* Required by law__ ;; Law or regulation // mandates a reference
- @e2 ![torn-report] __@e2b* Modified opinion__ ;; Helps explain why; // state responsibility stays ours
--- @lim
# What if a hole __@ti2=yellow cannot be closed__?
[left 38]
image scope-limitation-locked-door 1:1 w=480
[right]
big @l0 Scope limitation
table Possible effect on statements | Nonissuer (AICPA GAAS)
- @l1 Material, not pervasive | __@l1b* Qualified opinion__
- @l2 Material and pervasive | __@l2b* Disclaimer__ (or withdraw)
--- @iss
# Watch the extra rule for __@ti3 public companies__
fork
- @p1 Can we get evidence // without the SOC 1? | @p1y Yes > __@p1b Unmodified__ (no reference)
- @p2 Is it an issuer's // integrated audit (PCAOB)? ;; Scope limitation on __@p2b=yellow ICFR__ | @p2n No > Qualified or disclaimer (GAAS)
- (end) @p3 __@p3b* Disclaimer on ICFR__ (or withdraw)
--- @icfr
# PCAOB allows __@ti4=yellow no qualified__ ICFR opinion
[left 38]
image pcaob-board 1:1 w=470
[right]
big @ic0 Internal control over financial reporting (ICFR)
list plain
- @ic1 Scope limit on significant // outsourced controls blocks __@ic1b an ICFR opinion__
- @ic2 Under PCAOB rules: // __@ic2b* disclaim on ICFR__ or withdraw
- @ic3 Qualified opinion on ICFR // is __@ic3b=yellow* never permitted__
```

Now bring all four holes to our auditor's report. [r1] Suppose we close every hole using Panda Retail Corp.'s own controls and substantive payroll tests. We express [r1b] an unmodified opinion. [r2] Do we mention Polar Payroll Co.'s service auditor? [ti1] [r2b] No reference in an unmodified report. [r3] A user auditor never divides responsibility with a service auditor; do not confuse this with a referred-to auditor in a [r3b] group audit. [exc] There are only two times you [ti5] mention the service auditor: [e1] when [e1b] law or regulation requires it, [e2] or to explain [e2b] a modified opinion, while stating our responsibility is not diminished. [lim] What if a major hole [ti2] cannot be closed and no client records can test payroll substantively? [l0] That is a scope limitation. [l1] Under AICPA GAAS for Panda Retail Corp., material but not pervasive means a [l1b] qualified opinion. [l2] Material and pervasive means a [l2b] disclaimer of opinion, or withdrawing where practicable. [iss] Now trace [ti3] public companies under PCAOB standards. [p1] If other evidence works, [p1y] [p1b] unmodified with no reference. [p2] If a scope limitation hits an issuer's integrated audit of [p2b] ICFR, [p2n] private companies stay under GAAS, [p3] while an issuer's auditor issues a [p3b] disclaimer on ICFR or withdraws. [icfr] Remember that sharp PCAOB rule on [ic0] internal control over financial reporting, or ICFR: [ic1] when a scope limitation blocks [ic1b] an ICFR opinion on significant outsourced controls, [ic2] [ic2b] disclaim on ICFR or withdraw. [ic3] A qualified ICFR opinion is [ti4] [ic3b] never permitted.

## All four holes on one screen (recap)

```screen
strip off
# Recap: __@ti1 four holes in a SOC 1 report__
recap
- @z1 :calendar-clock: Gap period | Bridge letter is __@z1b* inquiry only__; test long gaps
- @z2 :triangle-alert: Deviations | __@z2b* Read past__ a clean opinion; evaluate cause
- @z3 :user-check: CUECs | Client runs them; we __@z3b* test them__ to rely
- @z4 :layers: Subservice | Carve-out lists __@z4b* CSOCs__; get its SOC 1
- @z5 :file-x: Our report | __@z5b* No reference__ when clean; scope limit __@z5c* modifies__
```

Let's review [ti1] all four holes on one screen. [z1] For a gap period, remember a bridge letter is signed by provider management and is [z1b] inquiry only; a long gap demands extra testing. [z2] For deviations, [z2b] read past an unmodified opinion, evaluate their cause, and cut reliance where a control failed. [z3] For {CUECs|C U E Cs}, the client runs them and we must [z3b] test them before relying on related provider controls. [z4] For a subservice organization, the carve-out method excludes its controls and lists [z4b] {CSOCs|C S O Cs}, so obtain its own SOC 1 report or other evidence. [z5] And in our report, make [z5b] no reference to the service auditor in a clean opinion; only an unclosed hole [z5c] modifies the opinion as a scope limitation.

## Where to go next (outro)

A clean cover page never replaces reading what a SOC 1 report leaves out. [links] The full SOC Reports chapter, practice questions, and simulation are free on cpabear.com. [next] In the next video, we start the audit evidence unit and ask a question every audit turns on: which evidence would you trust? [date] See you there.
