---
number: 2.13
title: What the PCAOB adds
subtitle: Tax services, approval in advance, and integrity
bear: pie
voice: Rob
spoken: shine
links: SEC, PCAOB, and Other Independence Rules: the chapter, practice questions, and a simulation
---

## Beyond the SEC's nine bans (hook)

```screen
# For public audits, the __@ti1* PCAOB__ adds rules
[left 38]
image pcaob-board 1:1 w=480
[right]
big @pc PCAOB
text @pc2 Public Company Accounting // Oversight Board
list plain
- @p1 Registered firms auditing // __@p1b* issuers__ and __@p1c* broker-dealers__
- @p2 Stacks on top of AICPA // and SEC rules
--- @tr
# Three PCAOB areas tested __@ti2 hardest__
cards h=220
- @c1 ![tax-shelter] __@c1b* Tax services__ ;; Aggressive deals and // executive returns
- @c2 ![letter-desk] __@c2b* Advance approval__ ;; Written disclosures // before work starts
- @c3 ![scale] __@c3b* EI 1000__ ;; Integrity, omissions, // and __@c3c QC 1000__
```

When a firm audits a public company, the SEC bans nine nonaudit services, and [ti1] the PCAOB adds strict rules of its own. [pc] The PCAOB, [pc2] the Public Company Accounting Oversight Board, [p1] oversees registered firms auditing [p1b] public issuers and SEC-registered [p1c] broker-dealers. [p2] Its rules stack on top of AICPA and SEC rules. [tr] On the exam, PCAOB rules show up in [ti2] three areas. [c1] First, limits on [c1b] tax services, shelters, and executive returns. [c2] Second, [c2b] advance approval and written independence letters to the audit committee. [c3] Third, [c3b] {EI|E I} 1000 on integrity and objectivity, paired with [c3c] QC 1000. [title] In this video, we review [grizzly] Grizzly Tech's tax requests, test [shelters] shelters and contingent fees, check [oversight clock] executive returns and the 180-day promotion rule, compare [approval] tax and internal control preapproval, and finish with [integrity] {EI|E I} 1000 and QC 1000.

## Five requests from Grizzly Tech (grizzly)

```screen
# Meet __@ti1 Grizzly Tech Corp.__
[left 38]
image office 1:1 w=480
[right]
big @gz Grizzly Tech Corp.
list plain
- @is A __@is+0.2 public__ sensor maker (an issuer)
- @au Audited by __@au+0.4 Bear Partners LLP__
- @rg A __@rg+0.3 PCAOB-registered__ firm
--- @sx0
# __@ti1b SOX Section 201__ bans nine services
[left 38]
image law-books 1:1 w=480
[right]
big @sx Sarbanes-Oxley Act (SOX)
list plain
- @s1 Bars bookkeeping, valuations, // and __@s1b internal audit outsourcing__
- @s2 Audit committee approval // __@s2b=yellow cannot rescue__ banned work
--- @tx
# Tax work is __@ti2 not banned__, but restricted
[left 38]
image tax-return 1:1 w=480
[right]
list
- (v@t1) @t1 Corporate __@t1b tax compliance__ // and tax planning are allowed
- (v@t2) @t2 Audit committee must // __@t2b* preapprove__ them first
- (x@t3) @t3 PCAOB bars __@t3b=yellow* three traps__ // even with preapproval
--- @rq
# Grizzly Tech Corp. asks for __@ti3 four tax jobs__
table Proposed tax work | Fee or terms
- @r1 Corporate income tax return | __@r1b $120,000__ fixed fee
- @r2 Research tax credit claim | __@r2b=yellow 15% of tax saved__
- @r3 IRS listed tax shelter | __@r3b=yellow Flat advisory fee__
- @r4 Firm-designed tax structure | __@r4b More likely than not__
```

Here is our public client. [gz] [ti1] Grizzly Tech Corp. is [is] an issuer making industrial sensors, [au] audited by Bear Partners LLP, [rg] a PCAOB-registered firm. [sx0] Start with the baseline: [ti1b] SOX Section 201, [sx] under the Sarbanes-Oxley Act, [s1] bans nine nonaudit services, including bookkeeping, valuations, and [s1b] internal audit outsourcing. [s2] Even audit committee approval [s2b] cannot rescue those. [tx] [ti2] Tax work is not on that banned list. [t1] Corporate [t1b] tax compliance and planning are allowed [t2] once the audit committee [t2b] preapproves them. [t3] Yet PCAOB rules still block [t3b] three major tax traps. [rq] In Year 2, Grizzly Tech proposes [ti3] four tax jobs. [r1] The corporate return for a [r1b] $120,000 fixed fee. [r2] A research tax credit claim for [r2b] 15% of tax saved. [r3] An IRS listed shelter for a [r3b] flat fee. [r4] And a firm-recommended structure that is [r4b] more likely than not to be allowed.

## Aggressive tax deals and fees (shelters)

```screen
# Trap 1: __@ti1=yellow* contingent fees__ are always barred
[left 38]
image coins 1:1 w=480
[right]
big @cf Research tax credit: 15% of tax saved
list plain
- @cf1 Fee rises when // __@cf1b the client saves more tax__
- @cf2 SEC and PCAOB __@cf2b=yellow* prohibit__ // contingent fees for audit clients
- @cf3 Audit committee approval // __@cf3b=yellow cannot cure__ it
--- @sh
# Trap 2: __@ti2=yellow* confidential__ and __@ti2b=yellow* listed__ deals
[left 38]
image tax-shelter 1:1 w=480
[right]
big @sh0 PCAOB bars marketing, planning, // or opining in favor of
list
- (x@sh1) @sh1 __@sh1b=yellow Confidential__ transactions ;; Must be kept __@sh1c secret__ under fee terms
- (x@sh2) @sh2 __@sh2b=yellow Listed__ transactions ;; Flagged by the IRS as __@sh2c tax avoidance__
--- @ag
# What about a __@ti3 firm-recommended__ tax deal?
fork
- @f1 Did the firm __@f1b initially recommend__ it? | @f1n No > Not this ban
- @f2 Is __@f2b tax avoidance__ a significant purpose? | @f2n No > Not this ban
- @f3 Is it at least __@f3b* more likely than not__? | @f3n No > __@f3c=yellow* Impairs independence__
- @f4 (end) __@f4b* Allowed__, with preapproval
--- @sc
# Scorecard for __@ti4 Grizzly Tech Corp.__
table Proposed tax work | PCAOB ruling
- @s1 Corporate return ($120,000 fixed) | __@s1b* Allowed__ with preapproval
- @s2 Research credit (15% of savings) | __@s2b=yellow* Prohibited__ (contingent fee)
- @s3 IRS listed shelter | __@s3b=yellow* Prohibited__ (aggressive)
- @s4 Firm-designed deal (more likely than not) | __@s4b* Allowed__ with preapproval
```

First trap: [ti1] contingent fees. [cf] Taking 15% of the research credit means [cf1] our fee rises whenever [cf1b] the client saves more tax. [cf2] SEC and PCAOB rules [cf2b] prohibit contingent fees for audit clients, [cf3] and preapproval [cf3b] cannot cure it. [sh] Second trap: aggressive shelters. [sh0] PCAOB rules bar a firm from marketing, planning, or opining in favor of two deals. [sh1] [ti2] [sh1b] Confidential transactions kept [sh1c] secret under confidentiality terms. [sh2] And [ti2b] [sh2b] listed transactions flagged by the IRS as [sh2c] tax avoidance. That eliminates the flat-fee shelter. [ag] Now test the fourth deal, a [ti3] firm-recommended transaction that is neither confidential nor listed. [f1] Did our firm [f1b] initially recommend it? [f1n] Yes. [f2] Is [f2b] tax avoidance a significant purpose? [f2n] Yes. [f3] Then ask: is the tax treatment at least [f3b] more likely than not to be allowed? [f3n] If not, it is an aggressive tax position and [f3c] impairs independence. [f4] Because ours clears that bar, it is [f4b] allowed once preapproved. [sc] Check the PCAOB scorecard for [ti4] Grizzly Tech. [s1] Fixed-fee corporate return: [s1b] allowed. [s2] Contingent-fee credit: [s2b] prohibited. [s3] Listed shelter: [s3b] prohibited. [s4] Firm-designed deal at more-likely-than-not: [s4b] allowed with preapproval.

## Personal tax returns for executives (oversight)

```screen
# Trap 3: personal returns for __@ti1* oversight roles__
[left 38]
image boss 1:1 w=480
[right]
big @ov Financial reporting oversight role
list plain
- @o1 Anyone influencing the statements: // __@o1b CEO, CFO, controller__
- @o2 Covers their __@o2b* immediate family__ // (spouse, spousal equivalent, dependents)
- @o3 PCAOB bars personal tax work // __@o3b=yellow* even if preapproved__
--- @dir
# Exception 1: someone who is __@ti2* only a director__
[left 38]
image board 1:1 w=480
[right]
list
- (v@d1) @d1 Serves __@d1b only on the board__ // of Grizzly Tech Corp.
- (v@d2) @d2 Holds __@d2b no officer or management__ role
- (v@d3) @d3 Personal tax return is __@d3b* allowed__ // under PCAOB rules
--- @aff
# Exception 2: an __@ti3 immaterial__ or __@ti3b other-auditor__ affiliate
[left 38]
image office 1:1 w=480
[right]
big @af Oversight role is only at an affiliate
list
- (v@a1) @a1 Affiliate statements are // __@a1b* not material__ to the group, OR
- (v@a2) @a2 Another firm __@a2b* audits__ // that affiliate
--- @who
# Test __@ti4 four people__ at Grizzly Tech Corp.
table Individual requesting a personal return | PCAOB ruling
- @w1 Controller's spouse | __@w1b=yellow* Prohibited__ (immediate family)
- @w2 Outside board director | __@w2b* Allowed__ (director exception)
- @w3 Subsidiary CFO (audited by another firm) | __@w3b* Allowed__ (affiliate exception)
- @w4 Plant manager (no reporting influence) | __@w4b* Allowed__ (not an oversight role)
```

Third trap: personal tax work for [ti1] financial reporting oversight roles. [ov] That covers anyone who influences the financial statements, [o1] like the [o1b] CEO, CFO, or controller. [o2] The PCAOB ban also covers their [o2b] immediate family: spouses, spousal equivalents, and dependents. [o3] Personal tax work for them impairs independence [o3b] even if preapproved. [dir] Know two sharp exceptions. First, someone who is [ti2] only a director. [d1] If she sits [d1b] only on Grizzly Tech's board [d2] with [d2b] no management role, [d3] her personal return is [d3b] allowed under PCAOB rules. [aff] Second, [af] an oversight role only at an affiliate. Personal tax work is allowed if [a1] the affiliate is [ti3] [a1b] not material to the group, [a2] or if [ti3b] another firm [a2b] audits that affiliate. [who] Test [ti4] four people at Grizzly Tech. [w1] Controller's spouse? [w1b] Prohibited as immediate family. [w2] Outside director? [w2b] Allowed under the director exception. [w3] CFO of a subsidiary audited by another firm? [w3b] Allowed under the affiliate exception. [w4] Plant manager? [w4b] Allowed, until a promotion changes her role.

## The 180-day promotion exception (clock)

```screen
# What if the plant manager __@ti1 becomes controller__?
[left 38]
image signing 1:1 w=480
[right]
big @pr A promotion changes the role
list plain
- @p1 Before March 1: plant manager // (personal return __@p1b allowed__)
- @p2 On March 1: promoted to // __@p2b* controller__ (oversight role)
- @p3 PCAOB gives a narrow __@p3b* 180-day__ // transition exception
--- @tl
# Follow the __@ti2* 180-day clock__ in Year 2
timeline 0..260 pad=0
- @t1 14 w=220 __@t1b Jan 15__ ;; Signed
- @t2 40 ^ w=260 __@t2b Feb 10__ ;; In process
- @t3 59 w=240 __@t3b March 1__ ;; Controller
- @t4 239 w=220 __@t4b* Aug 28__ ;; Last day
- @t5 span gray 14..59 We start
- @t6 span green 59..239 __@t6b* 180 days__ to finish
--- @ip
# Two tests to use the __@ti3 180-day__ rule
stairs
- @q1 Was the return // in process first? | @q1n No > Impairs independence
- @q2 Finished within // 180 days? | @q2n No > Impairs independence
- @q3 (end) Allowed for // that return only
- @q4 (note) Signed and begun
--- @mt
# Compare __@ti4 three timing traps__
table Return for controller hired March 1 | PCAOB ruling
- @m1 Signed Jan 15, begun Feb 10, done July 10 | __@m1b* Allowed__
- @m2 Talked Feb, signed March 15, done July 10 | __@m2b=yellow* Prohibited__ (not in process)
- @m3 Signed Jan 15, begun Feb 10, done Oct 5 | __@m3b=yellow* Prohibited__ (past Aug 28)
--- @nx
# What about __@ti5=yellow next year's return__?
[left 38]
image missed-date 1:1 w=480
[right]
big @n0 One-time exception only
list
- (x@n1) @n1 Covers __@n1b only__ the return already in process
- (x@n2) @n2 __@n2b=yellow* No new tax work__ while in the oversight role
- (x@n3) @n3 Same ban applies to __@n3b immediate family__
```

What if that plant manager [ti1] becomes controller? [pr] A hire or promotion turns an allowed client into a restricted one. [p1] Before March 1, her return was [p1b] allowed. [p2] On March 1, she becomes [p2b] controller. [p3] So work underway does not stop overnight, the PCAOB allows a [p3b] 180-day transition exception. [tl] Put [ti2] the 180-day clock on a timeline in Year 2. [t1] On [t1b] January 15, the letter is signed. [t2] On [t2b] February 10, work begins. [t5] We are already started before the move. [t3] On [t3b] March 1, she becomes controller. [t6] We get [t6b] 180 days to finish, [t4] ending [t4b] August 28. [ip] Pass two tests to use the [ti3] 180-day rule. [q1] First, was it in process before the promotion? [q1n] If not, independence is impaired. [q4] In process means letter signed and substantive work begun, not mere fee talks. [q2] Second, is it finished within 180 days? [q2n] Missing that deadline impairs independence. [q3] Pass both, and you finish that return only. [mt] Compare [ti4] three timing traps for a March 1 hire. [m1] Signed January 15, started February 10, done July 10: [m1b] allowed. [m2] Talked in February, signed March 15: [m2b] prohibited, not in process. [m3] Started in February, finished October 5: [m3b] prohibited, past August 28. [nx] And what about [ti5] next year's return? [n0] Never. [n1] The exception covers [n1b] only the return already in process. [n2] You take [n2b] no new tax work while she holds the role, [n3] or for her [n3b] immediate family.

## What the audit committee must see (approval)

```screen
# Before tax work starts: __@ti1 three PCAOB steps__
svg h=420
<trail y="290" stops="a1 260, a2 790, a3 1320" />
<g data-at="a1"><picture name="letter-desk" x="260" y="230" width="230" height="210" /><text x="260" y="362" text-anchor="middle" hl="a1b*">1. Write scope &amp; fees</text></g>
<g data-at="a2"><picture name="board" x="790" y="230" width="230" height="210" /><text x="790" y="362" text-anchor="middle" hl="a2b*">2. Discuss effects</text></g>
<g data-at="a3"><picture name="notes" x="1320" y="230" width="230" height="210" /><text x="1320" y="362" text-anchor="middle" hl="a3b*">3. Document it</text></g>
text @a4 Only then may the audit committee __@a4b* preapprove__ the tax service
--- @dc
# Inside the __@ti2 written tax disclosure__
[left 38]
image letter 1:1 w=480
[right]
doc Preapproval package ;; Grizzly Tech Corp.
- @d1 Scope | __@d1b Corporate tax return__
- @d2 Fee structure | __@d2b* $120,000 fixed fee__
- @d3 Other terms | __@d3b Any fee or referral__ terms
text @d4 Must reach the committee __@d4b* before__ preapproval
--- @ic
# Compare __@ti3 tax services__ vs. __@ti3b ICFR__ services
table PCAOB preapproval requirement | Tax services | ICFR nonaudit services
- @i1 Written description of scope | __@i1b Yes__ | __@i1c Yes__
- @i2 Written fee structure | __@i2b* Yes__ | __@i2c=yellow* Not required__
- @i3 Discuss independence effects | __@i3b Yes__ | __@i3c Yes__
- @i4 Document the discussion | __@i4b Yes__ | __@i4c Yes__
small @i1 ICFR: internal control over financial reporting
--- @an
# PCAOB __@ti4 yearly independence__ letters
cards h=230
- @n1 ![handshake] __@n1b* Before accepting__ ;; Initial audit: list // independence __@n1c relationships__
- @n2 ![calendar] __@n2b* At least annually__ ;; Update list and // __@n2c discuss effects__
- @n3 ![report] __@n3b* Annual affirmation__ ;; Confirm in writing // that firm is independent
--- @dl
# Who may __@ti5 preapprove__ services?
buckets h=190
- @l1 ![board] Allowed to preapprove
  - @l1a The full __@l1b audit committee__
  - @l1c One or more __@l1d* committee members__
- @l2 ![boss] Never allowed
  - @l2a __@l2b=yellow* Management__ (CEO or CFO)
  - @l2c Even with a __@l2c2 later report__ to the board
text @l2d Narrow de minimis exception: up to __@l2e* 5%__ of total fees, if __@l2f promptly approved__
```

Now look at approval in advance. [ti1] Before an audit committee preapproves a tax service, the firm takes three PCAOB steps. [a1] First, describe the [a1b] scope and fee structure in writing. [a2] Second, [a2b] discuss how it could affect independence. [a3] Third, [a3b] document that discussion. [a4] Only then may the committee [a4b] preapprove the work. [dc] Look inside [ti2] the written tax package for Grizzly Tech. [d1] Scope: [d1b] corporate tax return. [d2] Fee structure: [d2b] $120,000 fixed. [d3] Plus [d3b] any side fee or referral terms. [d4] All of it arrives [d4b] before preapproval. [ic] Catch the exam contrast between [ti3] tax services and nonaudit services for [ti3b] ICFR, internal control over financial reporting. [i1] Written scope: [i1b] yes for tax, [i1c] yes for ICFR. [i2] Written fee structure? [i2b] Yes for tax, [i2c] not required for ICFR. [i3] Independence discussion: [i3b] yes and [i3c] yes. [i4] Document it: [i4b] yes and [i4c] yes. [an] PCAOB rules also mandate [ti4] yearly independence letters. [n1] [n1b] Before accepting an initial audit, list every [n1c] relationship with the issuer or oversight personnel that could affect independence. [n2] [n2b] At least annually after that, update the list, [n2c] discuss the effects, and document the talk. [n3] And add a written [n3b] annual affirmation of independence. [dl] Finally, who may [ti5] preapprove services? [l1] Either [l1a] the full [l1b] audit committee [l1c] or one or more [l1d] committee members who report back. [l2] Never [l2a] [l2b] management, [l2c] even if management promises a [l2c2] later report. [l2d] Only a narrow de minimis exception up to [l2e] 5% of total fees excuses unrecognized nonaudit work, if [l2f] promptly approved before audit completion.

## PCAOB integrity under EI 1000 (integrity)

```screen
# Who does PCAOB __@ti1* EI 1000__ bind?
[left 38]
image team 1:1 w=480
[right]
big @e0 EI 1000: Integrity and Objectivity
list
- (v@e1) @e1 Every __@e1b* registered public accounting firm__
- (v@e2) @e2 Every __@e2b* associated person__ ;; Partners, officers, // employees on PCAOB work
- (v@e3) @e3 Applies __@e3b* even if not an AICPA member__
--- @bn
# What __@ti2* EI 1000__ explicitly prohibits
cards h=240
- @b1 ![workpaper-review-notes] __@b1b=yellow* Misrepresenting facts__ ;; Knowingly or __@b1c=yellow* recklessly__, // including __@b1d=yellow* material omissions__
- @b2 ![boss] __@b2b=yellow* Subordinating judgment__ ;; To client management // or __@b2c* someone inside the firm__
text @b3 Must also remain free of __@b3b conflicts of interest__
--- @om
# A silent omission still __@ti3=yellow breaks EI 1000__
[left 38]
image contract 1:1 w=480
[right]
doc Audit committee slides ;; Grizzly Tech Corp.
- @m1 Topic | Year 2 audit findings
- @m2 Omitted | __@m2b=yellow $600,000 revenue dispute__
- @m3 Motive | Avoid delaying the filing
text @m4 Recklessly leaving out a __@m4b* material fact__ // violates EI 1000 without an outright lie
--- @hn
# What does __@ti4 not__ violate EI 1000?
[left 38]
image scale 1:1 w=480
[right]
big @h0 Honest professional judgment
list
- (v@h1) @h1 Reasonable differences on // __@h1b complex estimates__
- (v@h2) @h2 Raising or debating // __@h2b audit adjustments__
text @h3 Backed by __@h3b sufficient appropriate evidence__
--- @qc
# Paired with firm-level __@ti5* QC 1000__
[left 38]
image second-partner-review 1:1 w=480
[right]
big @q0 A Firm's System of Quality Control
list plain
- @q1 Registered firms build __@q1b quality objectives__, // policies, and procedures
- @q2 Designed to support __@q2b* ethics__ // and __@q2c* independence__ compliance
```

Finally, the PCAOB has its own ethics standard on integrity and objectivity: [ti1] {EI|E I} 1000. [e0] Who must follow {EI|E I} 1000? [e1] Every [e1b] registered public accounting firm, [e2] and every [e2b] associated person: partners, officers, and employees on issuer or broker-dealer engagements. [e3] It applies [e3b] even if an individual is not an AICPA member. [bn] Look at what [ti2] {EI|E I} 1000 explicitly prohibits. [b1] First, [b1b] misrepresenting facts knowingly or [b1c] recklessly, which expressly includes [b1d] material omissions. [b2] Second, [b2b] subordinating judgment to client management or to [b2c] someone inside the firm. [b3] Everyone must stay free of [b3b] conflicts of interest. [om] See how silence [ti3] breaks {EI|E I} 1000 at Grizzly Tech. [m1] A senior manager builds the Year 2 audit committee slides. [m2] She omits a [m2b] $600,000 revenue disagreement [m3] to avoid delaying the filing, without checking if anyone else reported it. [m4] Recklessly omitting a [m4b] material fact violates {EI|E I} 1000 with no outright lie. [hn] Keep clear what does [ti4] not break {EI|E I} 1000. [h0] Honest professional judgment is never a violation: [h1] reasonable differences on [h1b] complex estimates, [h2] or debating [h2b] audit adjustments with management, [h3] when backed by [h3b] evidence. [qc] And remember how {EI|E I} 1000 pairs with [ti5] QC 1000, [q0] the firm's system of quality control. [q1] Every registered firm maintains [q1b] quality objectives, policies, and procedures [q2] supporting [q2b] ethics and [q2c] independence compliance across the firm.

## Six PCAOB rules to lock in (recap)

```screen
# What the PCAOB adds
recap
- @r1 :ban: Contingent fees | __@z1=yellow* Always banned__ for issuer clients
- @r2 :shield: Aggressive tax deals | No confidential, listed, or __@z2* weak deals__
- @r3 :users: Oversight returns | Barred for __@z3=yellow* executives__; directors OK
- @r4 :clock: Promotion rule | __@z4* 180 days__ if already in process
- @r5 :file-text: Advance approval | Tax: __@z5* scope & fees__; ICFR: scope
- @r6 :scale: EI 1000 & QC 1000 | No __@z6=yellow* reckless omissions__ or yielding
```

Let's review all six PCAOB rules. [r1] Contingent fees are [z1] always banned for issuer audit clients. [r2] Aggressive tax deals are barred if confidential, listed, or firm-recommended [z2] below more-likely-than-not. [r3] Personal returns are barred for [z3] oversight executives and immediate family, with an exception for outside directors and certain affiliates. [r4] After a promotion into an oversight role, you get [z4] 180 days to finish only if already in process. [r5] Before preapproval, tax work requires [z5] written scope and fees plus documented discussion, while ICFR omits fee structure. [r6] And under {EI|E I} 1000 and QC 1000, firms and associated persons cannot make [z6] reckless omissions or subordinate judgment.

## Where to go next (outro)

For public companies, getting audit committee approval is only half the test; the service and the people behind it still have to clear the PCAOB's rules. [links] The full chapter is free on cpabear.com, with practice questions and a simulation. [next] Next, we leave public companies behind and check independence in government audits under the Yellow Book and benefit plan audits under ERISA. [date] See you there.
