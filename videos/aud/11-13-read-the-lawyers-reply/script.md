---
number: 11.13
title: Read the lawyer's reply
subtitle: Clear answers, careful phrases, and a lawyer who will not answer
bear: crystal-ball
voice: Rob
spoken: shine
strip: Clear replies | Careful words | Limits | Refusal
links: Litigation, Claims, and Assessments: the chapter, practice questions, and simulations
---

## Every word in a legal reply counts (hook)

```screen
# The lawyer answered, but __@ti1 what did they say__?
[left 40]
image lawyer-reply-scales 4:3 w=500
[right]
big Reading the reply letter
list plain
- @prm Primary corroboration for // __@b1* litigation and claims__
- @car Lawyers use __@b2* careful phrases__ // that sound better than they are
- @dec Your reading decides __@b3* accrual, // disclosure, or the opinion__
--- @who
# Meet __@ti2 Kodiak Pharma Corp.__
[left 38]
image five-audit-letters 4:3 w=480
[right]
big Kodiak Pharma Corp.
list plain
- @biz Makes __@biz2 specialty medicines__ // for regional hospitals
- @non Private nonissuer under // __@gaas* AICPA GAAS__
- @mat Year 2 audit, Dec 31 // Materiality: __@mat2* $400,000__
--- @five
# Five open claims from __@ti3 Summit Law LLP__
table tight Claim on Kodiak Pharma Corp.'s schedule | Claimed
- @m1 1. Distributor contract lawsuit | $1,500,000
- @m2 2. Packaging patent claim | $750,000
- @m3 3. Former supplier dispute | $300,000
- @m4 4. Employee overtime lawsuit | $900,000
- @m5 5. Lab-safety suit and regulatory inquiry | $2,400,000
```

When outside counsel answers your audit inquiry letter, the real audit work begins. [ti1] What did the lawyer actually say? [prm] That reply is your primary corroboration for [b1] litigation, claims, and assessments. [car] Yet lawyers write defensively, using [b2] careful phrases that sound reassuring while committing to almost nothing. [dec] Reading each sentence accurately decides [b3] accrual, disclosure, or your audit opinion. [who] We'll read five replies for [ti2] Kodiak Pharma Corp. [biz] It makes [biz2] specialty medicines for hospitals. [non] As a private nonissuer, Bear and Partners audits Year 2 under [gaas] AICPA Generally Accepted Auditing Standards, or GAAS. [mat] Year-end is December 31, Year 2, with materiality of [mat2] $400,000. [five] Outside counsel, [ti3] Summit Law LLP, replied on five matters: [m1] a $1,500,000 distributor suit, [m2] a $750,000 patent claim, [m3] a $300,000 supplier dispute, [m4] a $900,000 overtime suit, [m5] and a lab-safety suit plus a $2,400,000 regulatory inquiry. [title] In this video, we'll [grid] check loss contingency benchmarks, [clear] evaluate three clear replies, [vague] decode four careful phrases that never prove remote, [limits] separate normal limits from uncertainty, [refusal] handle refusal or resignation, and [extra] review issuer and gain rules.

## The ASC 450 benchmarks (grid)

```screen
# Every reply maps to __@ti1 ASC 450 contingencies__
table Likelihood under ASC 450 | Estimable? | Accounting
- @p1 __@p1b* Probable__ (likely) | Yes | __@p1c* Accrue__ and disclose
- @p2 __@p2b* Probable__ (likely) | No | __@p2c* Disclose__ only
- @p3 __@p3b* Reasonably possible__ | Either | __@p3c* Disclose__ nature and range
- @p4 __@p4b* Remote__ (slight) | Either | __@p4c* Generally none__
small ASC 450 = Accounting Standards Codification Topic 450 (Contingencies)
--- @best
# Probable range: __@ti2 best estimate first__
stack max=900000 Case 1: probable loss of $450,000 to $900,000
- @lo green 450000 $450,000 ;; Minimum
- @mid dark 150000 ((@midb $600,000)) ;; Best // estimate
- @hi gray 300000 $300,000 ;; Extra possible // loss
text @rule Accrue __@rule2* $600,000__ best estimate; disclose up to __@rule3 $300,000__ more
--- @min
# What if __@ti3 no amount is better__?
stack max=900000 Case 1: all amounts in $450,000 to $900,000 equally likely
- @mn1 green 450000 ((@mn1b $450,000)) ;; Accrue the minimum
- @mn2 (hatch) 450000 $450,000 ;; Disclose as possible additional loss
text @mn3 Never accrue the __@mn3b=yellow $1,500,000 claimed__ or the midpoint
--- @cause
# Watch __@ti4 when the cause arose__
timeline 0..12 pad=0
- @cy2 year gray 0..5.5 Year 2
- @cy3 year gray 5.5..12 Year 3
- @inj 2.2 w=240 __@inj2 Dec 12__ ;; Underlying event
- @ye 5.5 w=230 Dec 31 ;; Year-end
- @fil 8.4 w=260 __@fil2 Feb 10__ ;; Suit filed
- @iss 11.1 w=220 Issued
text @crule Cause arose in Year 2: __@crule2* accrue in Year 2__ even though filed in Year 3
```

First, anchor your yardstick under [ti1] Accounting Standards Codification Topic 450, or ASC 450. [p1] A [p1b] probable, estimable loss is [p1c] accrued and disclosed. [p2] A [p2b] probable loss you cannot estimate is [p2c] disclosed only. [p3] A [p3b] reasonably possible loss is [p3c] disclosed with its range, zero accrued. [p4] A [p4b] remote loss generally needs [p4c] no note. [best] On a probable range, check [ti2] best estimate first. [lo] Case 1 ranges from $450,000 to $900,000. [mid] Because Summit Law calls [midb] $600,000 the best estimate, [rule] Kodiak Pharma accrues [rule2] $600,000 [hi] and discloses up to [rule3] $300,000 more. [min] What if [ti3] no amount is better? [mn1] Accrue the minimum, [mn1b] $450,000, [mn2] and disclose up to $450,000 more. [mn3] Never accrue the [mn3b] $1,500,000 claimed or the midpoint. [cause] Also verify [ti4] when the underlying cause arose. [cy2] If an injury happened [inj] [inj2] December 12 of Year 2, [ye] before December 31, [cy3] and the suit is filed [fil] [fil2] February 10 before [iss] issuance, [crule] a probable estimable loss is [crule2] accrued in Year 2.

## Reading clear replies (clear)

```screen
strip 1
# Cases 1 and 2 give __@ti1 clear ASC 450 answers__
[left 56]
doc Summit Law LLP ;; Cases 1 and 2
- @c1 Case 1 (Distributor) | __@c1b* Probable__; best estimate __@c1c $600,000__
- @c2 Case 2 (Patent) | __@c2b* Reasonably possible__, // $300,000 to $750,000
[right]
list ticks
- @a1 Case 1: __@a1b* accrue $600,000__ // + disclose $300,000 more
- @a2 Case 2: __@a2b* disclose only__, // zero accrued
--- @set
# If Case 1 __@ti4 settles before issuance__, adjust it
timeline 0..12 pad=0
- @sy2 year gray 0..5.2 Year 2
- @sy3 year gray 5.2..12 Year 3
- @s1 5.2 w=270 Dec 31 ;; Accrued __@s1b $600,000__
- @s2 8.4 w=280 __@s2b Feb 18__ ;; Settles for __@s2c $720,000__
- @s3 11.2 w=220 Issued
text @s4 Recognized subsequent event: report __@s4b* $720,000__ at Dec 31, Year 2
--- @rem
# Case 3 shows __@ti2 clear remote wording__
[left 38]
image clear 4:5 w=420
[right]
big Acceptable phrases for remote
list plain
- @q1 "The plaintiff's case against // Kodiak Pharma Corp. __@q1b=line is without merit.__"
- @q2 "This action // __@q2b=line will not result in any liability.__"
text @ok Both give __@ok2* clear evidence__ to omit Case 3
--- @chk
# Why auditors test __@ti3 remote claims__ hard
[left 38]
image gavel 1:1 w=450
[right]
big Management loves the word remote
list plain
- @w1 Remote = __@w1b zero accrual__ // and __@w1c zero disclosure__
- @w2 Counsel's exact words must // __@w2b* clearly state remote__
- @w3 Never stretch polite wording into // __@w3b=yellow* a remote conclusion__
```

Step one: read the clear replies. [ti1] Cases 1 and 2 map directly to ASC 450. [c1] Case 1 is [c1b] probable with a [c1c] $600,000 best estimate, [a1] so Kodiak Pharma [a1b] accrues $600,000 and discloses up to $300,000 more. [c2] Case 2 is [c2b] reasonably possible from $300,000 to $750,000, [a2] so Kodiak Pharma [a2b] discloses it with zero accrued. [set] Watch what happens if Case 1 [ti4] settles before issuance: [sy2] [s1] at December 31 it accrued [s1b] $600,000, [sy3] then on [s2] [s2b] February 18 before [s3] statements issue, it settles for [s2c] $720,000. [s4] Because the suit existed at year-end, adjust the December 31 liability to [s4b] $720,000. [rem] On Case 3, management wants no note, so we need [ti2] clear remote wording. [q1] Summit Law writes the plaintiff's case [q1b] "is without merit," [q2] or "this action [q2b] will not result in any liability." [ok] Either gives [ok2] clear evidence to omit Case 3. [chk] We check [ti3] remote claims closely [w1] because remote means [w1b] zero accrual and [w1c] zero note. [w2] Only explicit words [w2b] support remote; [w3] never stretch polite phrases into [w3b] remote.

## Careful phrases that never mean remote (vague)

```screen
strip 2
strip done 1 @v0 3 clear replies checked
# Case 4 sounds hopeful, yet __@ti1=yellow says very little__
[left 56]
doc Summit Law LLP ;; Case 4 ($900,000 overtime suit)
- @d1 Management's view | Marked remote; omitted from notes
- @d2 (hl@d2b) Counsel's reply | "Kodiak Pharma Corp. will be able to assert // __@d2c=line meritorious defenses__."
[right]
list
- (v@m1) @m1 Defenses will not be // __@m1b dismissed at once__
- (x@m2) @m2 Does __@m2b=yellow* not say__ the company will win
--- @four
# Four exam phrases that __@ti2=yellow never prove remote__
table tight Phrase in counsel's reply | What it leaves open
- @f1 "__@f1b=line meritorious defenses__" | Real arguments, __@f1c=yellow* not a win__
- @f2 "__@f2b=line substantial chance of prevailing__" | Still admits uncertainty
- @f3 "__@f3b=line reasonable opportunity to succeed__" | Uncertain; __@f3c=yellow* not remote__
- @f4 "__@f4b=line settled for less than claimed__" | Hints company __@f4c=yellow* may pay__
--- @pair
# Compare __@ti3 clear vs. unclear__ phrases
buckets h=180
- @b1 ![clear] Supports remote
  - @b1a "__@b1b=line without merit__"
  - @b1c "__@b1d=line will not result in liability__"
- @b2 ![vague] Does NOT support remote
  - @b2a "__@b2b=yellow meritorious defenses__"
  - @b2c "__@b2d=yellow substantial chance of prevailing__"
  - @b2e "__@b2f=yellow settled for less__"
--- @clar
# When wording is unclear, __@ti4 ask to clarify__
[left 38]
image appeals-table 1:1 w=450
[right]
list numbers
- @s1 Do __@s1b=yellow* not accept remote__
- @s2 Send a __@s2b* follow-up letter__ or meet // (with management present)
- @s3 Document what counsel clarifies
- @s4 Still unclear? __@s4b* Inherent uncertainty__, // not a scope limit
--- @unas
# Why the reply does __@ti5 not list unasserted claims__
[left 38]
image locked-files 1:1 w=440
[right]
big Protecting attorney-client privilege
list
- (x@u1) @u1 We __@u1b=yellow never ask counsel__ to list // unasserted claims management omitted
- (v@u2) @u2 Naming them could __@u2b invite a lawsuit__
- (v@u3) @u3 Counsel confirms its duty to // __@u3b* advise Kodiak Pharma Corp.__ on disclosure
```

Step two: decode careful lawyer talk. [v0] Case 4 is the $900,000 overtime suit. [d1] Management called it remote and left it out. [d2] Summit Law writes [d2b] Kodiak Pharma can assert [d2c] "meritorious defenses." That sounds upbeat, yet [ti1] says very little. [m1] It only means defenses won't be [m1b] dismissed at once; [m2] it does [m2b] not say Kodiak Pharma will win. [four] Learn [ti2] four exam phrases that never prove remote: [f1] [f1b] "meritorious defenses" gives real arguments, [f1c] not a win; [f2] [f2b] "substantial chance of prevailing" admits real uncertainty; [f3] [f3b] "reasonable opportunity to succeed" is [f3c] not remote; [f4] and [f4b] "settled for less than claimed" hints the company [f4c] may pay something. [pair] Put [ti3] clear versus unclear side by side: [b1] [b1a] [b1b] "without merit" and [b1c] [b1d] "no liability" support remote; [b2] [b2a] [b2b] "meritorious defenses," [b2c] [b2d] "substantial chance," and [b2e] [b2f] "settled for less" never do. [clar] So what next? [ti4] Ask to clarify. [s1] Don't [s1b] accept remote. [s2] Send a [s2b] follow-up letter or meet with management present. [s3] Document the result. [s4] If still unclear, treat it as [s4b] inherent uncertainty, not a scope limit. [unas] Also know why the reply does [ti5] not list unlisted unasserted claims: [u1] we [u1b] never ask counsel to name them [u2] because disclosing them could breach privilege and [u2b] invite a claim. [u3] Counsel simply confirms its duty to [u3b] advise Kodiak Pharma whenever disclosure is required.

## Normal limits vs. inherent uncertainty (limits)

```screen
strip 3
strip done 2 @l0 Clarified Case 4
# Three reply limits that are __@ti1 completely normal__
cards h=190
- @k1 ![letter] __@k1b* Substantive // attention__ ;; Only matters // counsel handled
- @k2 ![height-bar] __@k2b* Agreed // threshold__ ;; Skip claims // under $50,000
- @k3 ![vague] __@k3b* Inherent // uncertainty__ ;; Too early to // predict outcome
text @none None of these three is __@none2* a scope limitation__
--- @unc
# Case 5A: __@ti2 too early to evaluate__
doc Summit Law LLP ;; Case 5A (new lab-safety suit, filed in November)
- @u1 Stage | Early discovery; key facts still unknown
- @u2 (hl@u2b) Counsel's reply | "Outcome is __@u2c=line too uncertain to evaluate__."
--- @st0
# Inherent uncertainty is __@st1b* not a scope limit__
stairs
- @st1 Did counsel // refuse to answer? | @st1n No > Not a scope limit
- @st2 Does the note // __@st2b disclose it__? | @st2n No > __@st2c=yellow* GAAP departure__
- @st3 (end) Unmodified opinion // (optional EOM)
--- @date
# Watch the __@ti3 effective date__ of the reply
timeline 0..12 pad=0
- @y2 year gray 0..3 Year 2
- @y3 year gray 3..12 Year 3
- @y2 3 w=240 Dec 31 ;; Year-end
- @ef 6 w=260 __@ef2=yellow Feb 2__ ;; Reply date
- @rp 10.5 w=260 __@rp2 March 24__ ;; Report date
- @gap span green 6..10.5 __@gap2* 7-week gap: obtain an update__
text @upd Reply must sit __@upd2* close to the report date__
--- @gapwhy
# Why management's letter __@ti4=yellow cannot fill the gap__
[left 38]
image signing 1:1 w=440
[right]
big Closing the Feb 2 to March 24 gap
list
- (x@g1) @g1 Do __@g1b=yellow not backdate__ the audit report // to February 2
- (x@g2) @g2 Management's rep letter __@g2b=yellow cannot replace__ // counsel's update
- (v@g3) @g3 Obtain a short __@g3b* updated letter__ // from Summit Law LLP near March 24
--- @tax
# What if __@ti5 no lawyer was consulted__?
[left 38]
image courthouse 1:1 w=430
[right]
big A disputed $400,000 state tax notice
list plain
- @tx1 Management fights the notice alone: // __@tx1b no lawyer invoice__ exists
- @tx2 Summit Law LLP's reply will // __@tx2b never mention it__
- @tx3 Caught by reading __@tx3b* correspondence // with tax authorities__ and minutes
```

Step three: tell normal limits apart from real trouble. [l0] [ti1] Three reply limits are completely normal: [k1] limiting to matters given [k1b] substantive attention, [k2] using an [k2b] agreed threshold like $50,000, [k3] and stating an [k3b] inherent uncertainty. [none] None is [none2] a scope limitation. [unc] On Case 5A, the new lab-safety suit, [u1] discovery just started. [u2] Summit Law replies openly that the outcome is [u2b] [u2c] "too uncertain to evaluate," [ti2] too early to call. [st0] Walk the stairs: [st1] did counsel refuse? [st1n] No, so inherent uncertainty is [st1b] not a scope limit. [st2] Does the note [st2b] disclose it? [st2n] If not, that's a [st2c] GAAP departure. [st3] If disclosed, the opinion stays unmodified, with an optional emphasis-of-matter paragraph. [date] Next, check [ti3] the effective date. [y2] Year-end is December 31, Year 2. [y3] The reply is effective [ef] [ef2] February 2, [rp] while our report is dated [rp2] March 24. [gap] That [gap2] seven-week gap needs an update [upd] [upd2] close to the report date. [gapwhy] Never cut corners to [ti4] bridge that gap: [g1] [g1b] don't backdate the report to February 2, [g2] and management's letter [g2b] cannot replace counsel's update; [g3] get a short [g3b] updated reply near March 24. [tax] And remember: what if [ti5] no lawyer was consulted on a $400,000 state tax notice? [tx1] With [tx1b] no legal bill [tx2] and no outside lawyer, counsel's reply [tx2b] won't mention it; [tx3] catch it by reading [tx3b] tax correspondence and board minutes.

## When someone refuses or resigns (refusal)

```screen
strip 4
strip done 3 @rf0 Update requested
# Case 5B: __@ti1=yellow refusal__ is a scope limitation
[left 40]
image scope-limitation-locked-door 4:3 w=480
[right]
big $2,400,000 regulatory inquiry
list plain
- @c1 Refusal cuts off our __@c1b* primary corroboration__
- @c2 Other procedures cannot supply the evidence
- @c3 Precludes an __@c3b=yellow* unmodified opinion__
--- @who
# Who refused decides __@ti2 your options__
table Who refused? | Opinion (no other evidence)
- @r1 __@r1b* Outside lawyer__ // refuses to furnish info | @r1c __@r1d=yellow* Qualified__ (material) or // __@r1e=yellow* disclaimer__ (pervasive)
- @r2 __@r2b* Management__ blocks // communicating with counsel | @r2c __@r2d=yellow* Qualified__, __@r2e=yellow* disclaimer__, // or __@r2f* withdraw__
--- @inh
# In-house counsel __@ti5 helps, yet never replaces__
[left 38]
image law-books 5:4 w=450
[right]
big Internal legal department
list
- (v@h1) @h1 Send a similar inquiry letter when // __@h1b in-house handles matters__
- (x@h2) @h2 __@h2b=yellow* Not independent__ of management
- (x@h3) @h3 __@h3b=yellow* Never replaces__ direct replies // from outside counsel
--- @mgr
# Management's letter __@ti3 supplements, never replaces__
[left 38]
image confirmation-refusal-stop 1:1 w=440
[right]
big Representation letter on litigation
list
- (v@n1) @n1 Confirms all known actual or // possible claims are __@n1b disclosed__
- (v@n2) @n2 __@n2b* Required in every audit__ // alongside counsel's reply
- (x@n3) @n3 __@n3b=yellow* Cannot substitute__ if outside // counsel refuses to answer
--- @res
# What if Kodiak Pharma Corp.'s lawyer __@ti4 resigns__?
[left 38]
image leaving 4:5 w=410
[right]
big Switching firms is a red flag
list plain
- @q1 __@q1b=yellow Not automatically__ a scope limitation
- @q2 Consider __@q2b* inquiring why__ the firm quit
- @q3 Counsel may quit if the client // __@q3b* ignored disclosure advice__
- @q4 Do __@q4b=yellow not accept__ "routine switch" alone
```

Step four: refusal and resignation. [rf0] On Case 5B, the $2,400,000 regulatory inquiry, [ti1] refusal to answer is a scope limitation. [c1] It cuts off our [c1b] primary corroboration, [c2] and with no alternative evidence, [c3] an [c3b] unmodified opinion is precluded. [who] Notice how [ti2] who refused shapes your options. [r1] If [r1b] outside counsel refuses, in writing or orally, [r1c] issue a [r1d] qualified opinion if material or a [r1e] disclaimer if pervasive. [r2] If [r2b] management refuses to send the letter or bars contact, that's a management-imposed limit: [r2c] [r2d] qualified, [r2e] disclaimer, or [r2f] withdraw when practicable. [inh] Watch two substitutes the exam loves to dangle. First, [ti5] in-house legal counsel: [h1] we do write to in-house counsel when they [h1b] manage cases, [h2] yet they are [h2b] not independent of management [h3] and [h3b] never replace outside counsel. [mgr] Second, management's representation letter [ti3] supplements, never replaces: [n1] it confirms all known claims are [n1b] disclosed [n2] and is [n2b] required in every audit, [n3] yet it [n3b] cannot substitute if outside counsel refuses. [res] Finally, what if Kodiak Pharma's prior law firm [ti4] resigned in November? [q1] That is [q1b] not automatically a scope limit. [q2] It signals us to [q2b] inquire why the firm left, [q3] because counsel may have to quit when a client [q3b] disregards accounting or disclosure advice. [q4] So [q4b] never stop at management's word that the switch was routine.

## Public companies, gains, and going concern (extra)

```screen
strip off
# What changes for __@ti1 a public company__?
table tight Topic | AICPA GAAS | PCAOB standards
- @p1 Who sends? | __@p1b* Auditor__ sends it | __@p1c* Management__ sends it
- @p2 Who receives? | Directly to auditor | Directly to auditor
- @p3 Controls | Risk assessment | __@p3b* Test legal controls__
- @p4 Report | Optional EOM | Common __@p4b* CAM__
small PCAOB = Public Company Accounting Oversight Board; CAM = Critical Audit Matter
--- @gn
# Flip the table: __@ti4 ASC 450 gain contingencies__
buckets h=180
- @gn1 ![gavel] Loss contingency
  - @gn1a Accrue when __@gn1b* probable__ // and estimable
- @gn2 ![lawyer-reply-scales] Gain contingency
  - @gn2a Even if winning under appeal, // __@gn2b=yellow* never record__ before realized
  - @gn2c Disclose carefully without // __@gn2d misleading optimism__
--- @gc
# When a lawsuit __@ti2 threatens going concern__
[left 38]
image report 1:1 w=440
[right]
big Keep the two questions separate
list plain
- @g1 Counsel answered, outcome uncertain: // __@g1b* not a scope limitation__
- @g2 Suit exceeds assets, no lifeline: // __@g2b* substantial doubt remains__
- @g3 Note is adequate: __@g3b* unmodified opinion__ // + separate __@g3c* going concern section__
--- @sum
# Four reply outcomes __@ti3 at a glance__
table Reply from counsel | Audit conclusion
- @o1 Clear probable / reasonably possible / remote | Check __@o1b* ASC 450 accrual and note__
- @o2 Careful phrase ("meritorious defenses") | __@o2b* Ask to clarify__; never accept remote
- @o3 Too early to tell (inherent uncertainty) | Check __@o3b* disclosure__ (not scope limit)
- @o4 Refusal by counsel or management | __@o4b=yellow* Scope limit__: qualified or disclaimer
```

Close with three quick exam connections. First, [ti1] what changes for an issuer under Public Company Accounting Oversight Board, or PCAOB, standards? [p1] Management always prepares the letter; under AICPA GAAS [p1b] the auditor sends it, while under PCAOB standards [p1c] management sends it at the auditor's request. [p2] Either way, counsel replies directly to the auditor. [p3] An issuer's integrated audit also [p3b] tests controls over legal matters, [p4] and a large judgmental reserve is often a [p4b] Critical Audit Matter, or CAM. [gn] Second, flip the table to [ti4] ASC 450 gain contingencies when Kodiak Pharma is suing. [gn1] A loss accrues once [gn1a] [gn1b] probable and estimable, [gn2] but a gain contingency [gn2a] is [gn2b] never recorded before realized, even after a favorable jury verdict under appeal; [gn2c] disclose it carefully without [gn2d] misleading optimism. [gc] Third, if a massive lawsuit [ti2] threatens going concern and counsel answered fully, [g1] uncertainty is [g1b] not a scope limit. [g2] When [g2b] substantial doubt remains [g3] with adequate notes, issue an [g3b] unmodified opinion plus a separate [g3c] going concern section. [sum] See [ti3] all four reply paths together: [o1] clear replies map to [o1b] ASC 450, [o2] careful words mean [o2b] clarify, [o3] early uncertainty checks [o3b] disclosure, [o4] and refusal is a [o4b] scope limitation.

## The whole thing on one screen (recap)

```screen
# Reading every line of the lawyer's reply
recap
- @r1 :scale: Clear ASC 450 | Probable accrues __@z1* best estimate__ (or minimum)
- @r2 :check-circle: Clear remote | Need __@z2* "without merit"__ or __@z2b* "no liability"__
- @r3 :message-circle-question-mark: Careful words | "Meritorious defenses" __@z3* never proves remote__
- @r4 :sliders-horizontal: Normal limits | Substantive attention, threshold, __@z4* uncertainty__
- @r5 :lock: Refusal | __@z5* Scope limitation__: qualified or disclaimer
- @r6 :calendar-check: Follow-up | Update stale dates; __@z6* ask why a lawyer quit__
```

Here is the whole playbook on one screen. [r1] Map clear replies to ASC 450, accruing a probable [z1] best estimate or minimum. [r2] Accept remote only on clear wording like [z2] "without merit" or [z2b] "no liability." [r3] Careful phrases like "meritorious defenses" [z3] never prove remote, so ask again. [r4] Limits for substantive attention, an agreed threshold, or [z4] inherent uncertainty are normal. [r5] Refusal by counsel or management is a [z5] scope limitation causing a qualified opinion or disclaimer. [r6] And update stale replies, [z6] ask why a lawyer resigned, and never let management's letter replace outside counsel.

## Where to go next (outro)

Read the lawyer's reply like an auditor, not an optimist: separate clear conclusions from polite hedges, and normal limits from real refusals. [links] The full chapter is free on cpabear.com, along with practice questions and simulations. [next] In the next video, we move past December 31 to subsequent events and decide which developments adjust the numbers, which go only in the notes, and which stay out. [date] See you there.
