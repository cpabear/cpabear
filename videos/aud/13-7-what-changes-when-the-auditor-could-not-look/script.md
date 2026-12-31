---
number: 13.7
title: What changes when // the auditor could not look
subtitle: A qualified opinion for a scope limitation, line by line
bear: coffee
voice: Rob
spoken: shine
strip: Nonissuer opinion | Nonissuer basis | Issuer (PCAOB) | Client limits
links: Sample Audit Reports: the chapter and its practice questions
---

## When the archive door stays locked (hook)

```screen
# The auditor __@ti1 could not look__. Now what?
[left 38]
image scope-limitation-locked-door 1:1 w=480
[right]
big @sl __@sl2* Scope limitation__
list plain
- @no Auditor cannot obtain // __@no2 sufficient appropriate evidence__
- @uk You do __@uk2=yellow not know__ whether // the balance is misstated
- @qu Material, not pervasive? // Issue a __@qu2* qualified opinion__
--- @dif
# One word separates __@ti2 two qualified reports__
buckets h=180
- @m1 ![pen-change] Material misstatement
  - @m1 Auditor __@m1b knows__ numbers are wrong
  - @m1 Says __@m1c "except for the effects"__
- @m2 ![scope-limitation-locked-door] Scope limitation
  - @m2 Auditor __@m2b cannot tell__ if wrong
  - @m2 Says __@m2c* "except for the possible effects"__
--- @case
# Meet __@ti3 Kodiak Retail Corp.__
[left 38]
image globe 1:1 w=460
[right]
big Kodiak Retail Corp. (Year 1 and Year 2)
list plain
- @c1 Audited by __@c1b Bear Partners LLP__ // (report dated March 6, Year 3)
- @c2 Owns 30% of __@c2b Nordic Gear Corp.__ // (equity-method affiliate)
- @c3 Affiliate __@c3b=yellow denied access__ to records, // management, and auditors
--- @size
# Why __@ti4 qualified__ instead of a disclaimer?
stack max=25000 Unverified investment (12% of assets)
- @sz1 green 3000 __@sz1b $3,000,000__ ;; __@sz1c Nordic Gear Corp.__
stack max=25000 Kodiak Retail Corp. total assets
- @sz2 gray 25000 __@sz2b $25,000,000__ ;; $22,000,000 verified
text @sz3 Material, yet confined to __@sz3b* one asset and one income line__
```

What changes in an audit report when the door stays locked and [ti1] the auditor could not look? [sl] That is a [sl2] scope limitation. [no] The auditor cannot obtain [no2] sufficient appropriate evidence. [uk] You do [uk2] not know whether the numbers are wrong; you simply can't verify them. [qu] When possible effects are material yet confined, not pervasive, you issue a [qu2] qualified opinion. [dif] Watch how [ti2] one word splits two qualified reports. [m1] For a misstatement, the auditor [m1b] knows the balance is wrong and writes [m1c] "except for the effects." [m2] For a scope limitation, the auditor [m2b] cannot tell, so the report says [m2c] "except for the possible effects." [case] Trace every line on [ti3] Kodiak Retail Corp. [c1] [c1b] Bear Partners LLP audits Year 1 and Year 2, dated March 6, Year 3. [c2] Kodiak owns 30% of [c2b] Nordic Gear Corp., a foreign equity-method affiliate. [c3] Nordic Gear Corp. [c3b] denied access to its records, management, and auditors, and alternative tests failed. [size] Why [ti4] qualified instead of a disclaimer? [sz1] The unverified investment in [sz1c] Nordic Gear Corp. is [sz1b] $3,000,000 in Year 2 and $2,750,000 in Year 1. [sz2] Against Kodiak's [sz2b] $25,000,000 in total assets, that is 12%, while everything else checked out. [sz3] Possible effects are material yet confined to [sz3b] one asset and one income line. [title] Today we'll [noniss] read the nonissuer opinion line by line, check [basis] the basis wording trap, switch to [issuer] issuer rules, compare [client] client-imposed limits, and cover [gov] governance notice and split-year reports.

## The nonissuer opinion, line by line (noniss)

```screen
# Nonissuer (AICPA / GAAS): __@ti1 heading and opening__
strip 1
[left 56]
doc Report of Independent Auditors ;; Kodiak Retail Corp.
- @h1 Heading: __@h1b=line* Qualified Opinion__
- @op1 __@op1b=line We have audited__ the financial
- @op1 statements of Kodiak Retail Corp...
[right]
big @n0 Under AICPA / GAAS
list plain
- @n1 Heading adds // __@n1b "Qualified"__
- @n2 Keeps // __@n2b* "We have audited"__
--- @opw
# The golden sentence: __@ti4 "possible effects"__
[left 56]
doc Qualified Opinion ;; Paragraph 2
- @op2 In our opinion, __@op2b=line* except for the__
- @op2 __@op2b=line* possible effects__ of the matter
- @op2 in __@op2c Basis for Qualified Opinion__,
- @op3 the statements __@op3b present fairly__...
[right]
note @n3 "__@n3b* Possible__" signals missing evidence ;; Without it, the phrase means a known misstatement
--- @ban1
# Banned phrase 1: __@ti2=yellow never qualify the scope__
[left 38]
image signing-no 1:1 w=460
[right]
list
- (x@b1) @b1 __@b1b=yellow "except for the limitation on__ // __@b1b=yellow the scope of our audit"__
- (v@b2) @b2 Qualification attaches to // __@b2b* possible effects on statements__, // never to the audit scope itself
--- @ban2
# Banned phrase 2: __@ti5=yellow no piecemeal disclaimers__
[left 38]
image torn-report 1:1 w=460
[right]
list
- (x@b3) @b3 __@b3b=yellow "we do not express an opinion__ // __@b3b=yellow on the investment"__
- (v@b4) @b4 Qualify the __@b4b* statements as a whole__, // never disclaim one single account
--- @whyq
# Why this case lands on __@ti6 qualified__
stairs
- @w1 Unable to obtain // __@w1b enough evidence__? | @w1n No > __@w1x Clean opinion__
- @w2 Possible effects // __@w2b material__? | @w2n No > __@w2x Clean opinion__
- @w3 Confined and // __@w3b not pervasive__? | @w3n No > __@w3x=yellow Disclaimer__
- @w4 (end) __@w4b* Qualified__ // __@w4b* opinion__
--- @rem
# Qualified vs. disclaimer __@ti3 on line one__
buckets h=180
- @r1 ![report] Qualified opinion
  - @r1 Says // __@r1b* "We have audited"__
  - @r1 Confined to one asset // and one income line
- @r2 ![adverse-vs-disclaimer-twin] Disclaimer of opinion
  - @r2 Says // __@r2b=yellow* "We were engaged to audit"__
  - @r2 Possible effects are // __@r2c material and pervasive__
```

Start with Kodiak Retail Corp. as a nonissuer under [n0] American Institute of Certified Public Accountants, or AICPA, Generally Accepted Auditing Standards, or GAAS. Look at the [ti1] heading and opening line. [h1] Section one becomes [h1b] Qualified Opinion, [n1] adding [n1b] "Qualified." [op1] Sentence one keeps [op1b] "We have audited," [n2] never [n2b] "engaged to audit." [opw] Read the [ti4] golden sentence. [op2] "In our opinion, [op2b] except for the possible effects of the matter described in [op2c] Basis for Qualified Opinion, [op3] the statements [op3b] present fairly." [n3] That word [n3b] "possible" signals missing evidence rather than a known error. [ban1] Watch banned phrase one: [ti2] never qualify the scope itself. [b1] Writing [b1b] "except for the limitation on the scope of our audit" is always wrong. [b2] A qualification attaches to [b2b] possible effects on the financial statements, never the audit. [ban2] Watch banned phrase two: [ti5] no piecemeal disclaimers. [b3] Never say [b3b] "we do not express an opinion on the investment." [b4] Because piecemeal opinions confuse readers, you must qualify the [b4b] statements as a whole instead of carving out one line. [whyq] Walk down the stairs to confirm why Kodiak lands on [ti6] qualified. [w1] Unable to get [w1b] enough evidence? [w1n] No means [w1x] clean. [w2] Possible effects [w2b] material? [w2n] No means [w2x] clean. [w3] Confined and [w3b] not pervasive? [w3n] No means a [w3x] disclaimer. [w4] Three yeses give a [w4b] qualified opinion. [rem] Contrast that with a disclaimer [ti3] on line one. [r1] A qualified report keeps [r1b] "We have audited" because we still express an overall opinion. [r2] A disclaimer changes to [r2b] "We were engaged to audit," when missing evidence is [r2c] material and pervasive.

## Basis section and the GAAS trap (basis)

```screen
# Nonissuer: __@ti1 Basis for Qualified Opinion__
strip 2
strip done 1 @bs0 "Except for possible effects"
[left 56]
doc Basis for Qualified Opinion ;; Paragraph 1
- @p1 Investment: __@p1b $3,000,000__ (Year 2)
- @p1b2 Equity earnings: __@p1c $250,000__
- @p2 __@p2b Denied access__ to records; unable
- @p2c __@p2d* to determine__ needed adjustments.
[right]
list plain
- @a1 Names affected // __@a1b balances__
- @a2 Gives __@a2b reasons__ // for inability
- @a3 No exact // __@a3b adjustment__ known
--- @comp
# How Basis Paragraph 1 __@ti4 differs from misstatement__
buckets h=180
- @cm1 ![pen-change] Misstatement basis
  - @cm1 Describes the GAAP departure
  - @cm1 __@cm1b* Quantifies exact effects__ // on assets, tax, income, equity
- @cm2 ![magnifier] Scope limitation basis
  - @cm2 Gives __@cm2b* reasons__ for missing evidence
  - @cm2 Says auditor was __@cm2c unable to determine__ // whether adjustments were needed
--- @gaas
# Biggest nonissuer trap: __@ti2 the GAAS paragraph__
[left 56]
doc Basis for Qualified Opinion ;; Paragraph 2
- @g1 __@g1b=line* We conducted our audits in__
- @g1 __@g1b=line* accordance with GAAS.__
- @g2 Evidence obtained is sufficient for
- @g3 our __@g3b* qualified__ audit opinion.
[right]
list
- (v@t1) @t1 States __@t1b* without qualification__ // that the audit followed GAAS
- (x@t2) @t2 __@t2b=yellow Never__ starts "Except as // discussed above" (PCAOB only)
- (v@t3) @t3 Adds __@t3b "qualified"__ at the end
--- @same
# What stays __@ti3 completely unchanged__?
[left 38]
image checklist 1:1 w=460
[right]
list ticks
- @s1 __@s1b Responsibilities of Management__ // section stays identical
- @s2 __@s2b Auditor's Responsibilities__ // section stays identical
- @s3 Unlike a disclaimer, which // __@s3b rewrites__ auditor responsibilities
--- @kam
# What if engaged for __@ti5 Key Audit Matters (KAMs)__?
[left 38]
image magnifier 1:1 w=460
[right]
list plain
- @km1 Qualified report __@km1b still includes__ // the KAM section when engaged
- @km2 Scope limitation is __@km2b=yellow not repeated__ // inside the KAM section
- @km3 KAM section simply __@km3b* refers__ // to Basis for Qualified Opinion
```

[bs0] Move to Section 2: [ti1] Basis for Qualified Opinion. [p1] Paragraph 1 names the [a1] [a1b] affected balances: [p1b] $3,000,000 in Year 2 and $2,750,000 in Year 1, [p1b2] plus [p1c] $250,000 and $200,000 of equity earnings. [p2] It gives the [a2] [a2b] reasons we lacked evidence: [p2b] denied access to records, management, and auditors. [p2c] And it closes saying we were unable [p2d] to determine whether any [a3] [a3b] adjustments were necessary. [comp] Notice how that [ti4] differs from a misstatement basis. [cm1] A misstatement basis describes the GAAP departure and [cm1b] quantifies exact effects on assets, tax, income, and equity. [cm2] A scope limitation basis gives the [cm2b] reasons for missing evidence and states we were [cm2c] unable to determine needed adjustments. [gaas] Now spot the [ti2] biggest nonissuer trap: Paragraph 2. [g1] Sentence one reads [g1b] "We conducted our audits in accordance with GAAS." [t1] Nonissuer reports state [t1b] without qualification that the audit followed GAAS. [t2] It [t2b] never starts "Except as discussed above," and never drops the paragraph. [g2] The last sentence says our evidence supports [g3] our [g3b] [t3] [t3b] qualified audit opinion. [same] What stays [ti3] completely unchanged? [s1] [s1b] Management's Responsibilities and [s2] [s2b] Auditor's Responsibilities stay identical word for word, [s3] unlike a disclaimer which [s3b] cuts down and rewrites the auditor's responsibility paragraphs. [kam] And if the client voluntarily engaged us to report [ti5] Key Audit Matters, or KAMs, [km1] a qualified report [km1b] still keeps the KAM section, [km2] does [km2b] not re-describe the scope limitation there, [km3] and simply [km3b] refers readers to Basis for Qualified Opinion.

## Now switch to an issuer under PCAOB (issuer)

```screen
# Issuer (PCAOB): __@ti1 three structural shifts__
strip 3
strip done 2 @is0 GAAS kept unqualified
[left 38]
image pcaob-board 1:1 w=460
[right]
big Public Company Accounting // Oversight Board (PCAOB)
list numbers
- @p1 Section headings stay __@p1b* standard__ // ("Opinion on the Financial Statements")
- @p2 Explanation sits right __@p2b* after opinion__ // (not inside Basis for Opinion)
- @p3 Scope limit is named in // __@p3b* two separate places__
--- @op
# PCAOB place 1: __@ti2 Opinion and next paragraph__
[left 58]
doc Opinion on the Financial Statements ;; PCAOB
- @o1 In our opinion, __@o1b=line* except for the__
- @o1 __@o1b=line* effects of the adjustments, if any__,
- @o2 as might have been determined...
[right]
list plain
- @o3 Longer wording: // __@o3b* "adjustments, if any"__
- @o4 Explanatory paragraph // sits __@o4b right after opinion__
--- @op2
# PCAOB place 2: __@ti4 Basis for Opinion__
[left 58]
doc Basis for Opinion ;; PCAOB
- @b1 __@b1b=line* Except as discussed above__, we
- @b1 conducted our audits in accordance
- @b1 with the standards of the PCAOB.
[right]
note @bn PCAOB modifies scope wording with // __@bn2* "Except as discussed above"__ ;; AICPA leaves the GAAS sentence unqualified
--- @cam
# Critical Audit Matters (CAMs) __@ti5 under PCAOB__
cards h=200
- @cm1 ![report] Qualified PCAOB report ;; __@cm1b* CAM section still included__ // (__@cm1c same basic elements__ required)
- @cm2 ![adverse-vs-disclaimer-twin] Adverse or disclaimer ;; __@cm2b=yellow* CAM requirements do not apply__
--- @cmp
# Nonissuer vs. issuer __@ti3 side by side__
table Element | Nonissuer (AICPA) | Issuer (PCAOB)
- @k1 Headings | __@k1b Qualified Opinion__ | Standard (__@k1c no "Qualified"__)
- @k2 Opinion | __@k2b* "possible effects"__ | __@k2c* "adjustments, if any"__
- @k3 Standards | __@k3b Unqualified__ GAAS | __@k3c* "Except as discussed above"__
- @k4 CAMs / KAMs | Optional KAMs | __@k4b* CAMs still required__
```

[is0] Flip one fact: suppose Kodiak Retail Corp. is an issuer under Public Company Accounting Oversight Board, or PCAOB, standards. [ti1] Watch three structural shifts. [p1] Section headings stay [p1b] standard, never adding "Qualified." [p2] The explanation goes in a separate paragraph placed [p2b] right after the opinion. [p3] And PCAOB names the limit in [p3b] two separate places. [op] Look at [ti2] place one. [o1] The opinion reads [o1b] "except for the effects of the adjustments, if any, [o2] as might have been determined to be necessary," [o3] using that longer [o3b] "adjustments, if any" phrase. [o4] Immediately below sits the explanatory paragraph, placed [o4b] right after the opinion and before Basis for Opinion. [op2] Now look at [ti4] place two inside Basis for Opinion. [b1] The scope paragraph opens [b1b] "Except as discussed above, we conducted our audits in accordance with the standards of the PCAOB." [bn] Adding [bn2] "Except as discussed above" is pure PCAOB; AICPA leaves the GAAS sentence unqualified. [cam] What about Critical Audit Matters, or CAMs, [ti5] under PCAOB rules? [cm1] A qualified report [cm1b] still includes the CAM section with the [cm1c] same basic elements, while the scope limit stays in its own explanatory paragraph. [cm2] CAM rules drop out [cm2b] only on an adverse opinion or disclaimer. [cmp] Lock all four contrasts [ti3] side by side. [k1] Headings add "Qualified" for [k1b] nonissuers, stay [k1c] standard for issuers. [k2] Nonissuers write [k2b] "possible effects"; issuers write [k2c] "adjustments, if any." [k3] Nonissuers keep [k3b] unqualified GAAS; issuers add [k3c] "Except as discussed above." [k4] And issuers keep [k4b] CAMs on a qualified opinion.

## When management locks the door (client)

```screen
# Circumstance vs. __@ti1 client-imposed limit__
strip 4
strip done 3 @cl0 PCAOB = two places
buckets h=180
- @c1 ![globe] Circumstance-imposed
  - @c1a Fire destroys records, or // foreign affiliate refuses access
  - @c1b2 Judge strictly by __@c1b possible effects__
- @c2 ![scope-limitation-locked-door] __@c2b=yellow* Client-imposed__
  - @c2a Management bars confirmations // or blocks subsidiary files
  - @c2c2 Raises __@c2c fraud and integrity__ doubts
--- @iss
# Issuer (PCAOB): __@ti2 client-imposed restriction__
[left 38]
image signpost 1:1 w=460
[right]
big Strict PCAOB presumption
list plain
- @i1 Significant restriction imposed by // management: __@i1b=yellow* generally should disclaim__
- @i2 Applies even when only one material // account is blocked (e.g., receivables)
- @i3 Reassess __@i3b fraud risk__ and // whether to continue the engagement
--- @foot
# Classic PCAOB trap: __@ti5 no scope footnotes__
[left 38]
image notes 1:1 w=460
[right]
list
- (x@f1) @f1 Management offers to explain // the limit in a __@f1b=yellow financial statement note__
- (v@f2) @f2 __@f2b=yellow* Not appropriate__ under PCAOB rules
- (v@f3) @f3 Describing audit scope is the // __@f3b* auditor's responsibility__, never management's
--- @non
# Nonissuer (AICPA / GAAS): __@ti3 four steps__
svg h=340
<trail y="106" stops="st1 150, st2 550, st3 950, st4 1390" />
<icon name="message-circle" x="150" y="16" size="60" /><text x="150" y="182" text-anchor="middle" font-weight="500" hl="st1b">Ask</text><text x="150" y="236" text-anchor="middle" class="ax">Management to<tspan x="150" dy="44">lift the limit</tspan></text>
<icon name="users" x="550" y="16" size="60" /><text x="550" y="182" text-anchor="middle" font-weight="500" hl="st2b">Tell</text><text x="550" y="236" text-anchor="middle" class="ax">Those charged<tspan x="550" dy="44">with governance</tspan></text>
<icon name="search" x="950" y="16" size="60" /><text x="950" y="182" text-anchor="middle" font-weight="500" hl="st3b">Try</text><text x="950" y="236" text-anchor="middle" class="ax">Alternative<tspan x="950" dy="44">procedures</tspan></text>
<icon name="file-warning" x="1390" y="16" size="60" /><text x="1390" y="182" text-anchor="middle" font-weight="500" hl="st4b">Decide</text><text x="1390" y="236" text-anchor="middle" class="ax">Qualify, disclaim,<tspan x="1390" dy="44">or withdraw</tspan></text>
--- @split
# Same $3,000,000 block, __@ti6 two answers__
table If Kodiak Retail Corp.'s own CFO blocks access | Likely opinion
- @sp1 As an issuer (PCAOB) | __@sp1b=yellow* Generally disclaim__ an opinion
- @sp2 As a nonissuer (AICPA / GAAS) | __@sp2b* Qualified opinion__ // (material, not pervasive after 4 steps)
--- @pre
# What if management locks the door __@ti4 before acceptance__?
[left 38]
image signing-no 1:1 w=460
[right]
big Under AICPA (GAAS)
list
- (x@pr1) @pr1 Pre-acceptance limit causing a // __@pr1b=yellow* disclaimer__: __@pr1c=yellow* decline the audit__
- (v@pr2) @pr2 Exception: accept only if // __@pr2b law or regulation__ requires it
- (v@pr3) @pr3 Expected to cause only a // __@pr3b qualified opinion__? May still accept
```

[cl0] Change one big fact. [c1] Nordic Gear Corp.'s refusal was outside Kodiak's control. What if Kodiak's own CFO locked the door? That creates a [ti1] client-imposed limit. [c1a] A fire or foreign affiliate refusal is circumstance-imposed, [c1b2] judged strictly by [c1b] possible effects. [c2] A [c2b] client-imposed limit, where [c2a] management bars confirmations or subsidiary files, [c2c2] raises [c2c] fraud and integrity doubts. [iss] Under PCAOB rules for an issuer, [ti2] a client-imposed restriction hits hard. [i1] When management imposes a significant restriction, the auditor [i1b] generally should disclaim an opinion, [i2] even when only one material balance is blocked, [i3] and reconsiders [i3b] fraud risk and client continuance. [foot] Catch this PCAOB trap: [ti5] no scope footnotes. [f1] If management offers to explain the audit restriction in a [f1b] financial statement note, [f2] that is [f2b] not appropriate. [f3] Describing audit scope is always the [f3b] auditor's job, never management's. [non] Under AICPA GAAS for a nonissuer, walk [ti3] four steps. [st1] [st1b] Ask management to lift the limit. [st2] If they refuse, [st2b] tell those charged with governance. [st3] [st3b] Try alternative procedures. [st4] Then decide by possible effects: [st4b] qualify if material and not pervasive, or disclaim or withdraw where practicable if pervasive. [split] That creates [ti6] two different exam answers on the exact same $3,000,000 CFO block: [sp1] under PCAOB, [sp1b] generally disclaim; [sp2] under GAAS, [sp2b] qualified, because the effect stays material yet confined. [pre] And if management imposes a limit [ti4] before acceptance, [pr1] GAAS says if it will force a [pr1b] disclaimer, [pr1c] decline the audit before even starting, [pr2] unless [pr2b] law or regulation requires you to accept. [pr3] A limit expecting only a [pr3b] qualified opinion does not bar acceptance.

## Governance notice and split-year reports (gov)

```screen
# Before issuing: __@ti1 tell governance first__
strip done 4 @gv0 Client limits mapped
[left 38]
image board 1:1 w=460
[right]
big Required under both AICPA and PCAOB
list plain
- @g1 Describe the __@g1b* circumstances__ // leading to the expected modification
- @g2 Share the __@g2b* proposed wording__ // of the modified report
- @g3 Gives notice and lets governance act, // but grants __@g3b=yellow no veto__ over the opinion
--- @yr
# Different opinions for __@ti2 different years__
[left 38]
image calendar 1:1 w=460
[right]
big Suppose Year 1 had full evidence
table Comparative period | Opinion
- @y1 Year 1 statements | __@y1b* Unmodified__ (verified)
- @y2 Year 2 statements | __@y2b* Qualified__ (access denied)
text @y3 Basis section applies to __@y3b Year 2 alone__
--- @oth
# What if there is a __@ti3 second problem__ too?
[left 38]
image audit 1:1 w=460
[right]
list plain
- @o1 Even on an adverse opinion or disclaimer, // describe __@o1b* every known matter__ // requiring modification
- @o2 One pervasive flaw never hides // a __@o2b second scope limit__ or error
```

[gv0] Three closing rules round out the exam picture. First, under both AICPA and PCAOB standards, [ti1] tell governance before issuing a modified report. [g1] Explain the [g1b] circumstances leading to the modification [g2] and share the [g2b] proposed wording. [g3] That prevents surprises and lets the board intervene, though it gives [g3b] no veto over your opinion. [yr] Second, you can give [ti2] different opinions for different years in a comparative report. [y1] If Year 1 had full evidence, Year 1 gets an [y1b] unmodified opinion; [y2] if access failed only in Year 2, Year 2 gets a [y2b] qualified opinion, [y3] with the Basis section addressing [y3b] Year 2 alone. [oth] Third, what if there is a [ti3] second problem? [o1] Even when issuing an adverse opinion or disclaimer, the Basis section must describe [o1b] every known matter that would have required modification. [o2] One pervasive flaw never hides a [o2b] second scope limit or GAAP departure.

## The whole thing on one screen (recap)

```screen
# Scope-limitation qualified report __@ti1 in six lines__
strip off
recap
- @r1 :lock: Opinion | AICPA: __@z1* "except for the possible effects"__
- @r2 :file-text: Opening | Keeps __@z2* "We have audited"__ and unchanged duties
- @r3 :check-circle-2: GAAS line | AICPA keeps __@z3* unqualified__ GAAS; ends "qualified"
- @r4 :building-2: PCAOB | __@z4* "adjustments, if any"__; "Except as..." in Basis
- @r5 :shield-off: Client limit | PCAOB: __@z5=yellow* generally disclaim__; GAAS: 4 steps
- @r6 :users: Governance | Share circumstances and __@z6* proposed wording__ first
```

Here is a scope-limitation qualified report [ti1] in six lines. [r1] Under AICPA rules, write [z1] "except for the possible effects," never qualifying the scope itself. [r2] Keep [z2] "We have audited" and leave both responsibility sections unchanged. [r3] Keep the GAAS paragraph [z3] unqualified, adding "qualified" only at the end. [r4] For an issuer under PCAOB, keep standard titles, write [z4] "adjustments, if any," and open the scope paragraph "Except as discussed above." [r5] When management imposes a significant limit, PCAOB says [z5] generally disclaim, while GAAS walks through four steps. [r6] And before issuing, give governance the circumstances and [z6] proposed wording.

## Where to go next (outro)

One word, "possible," tells every reader the difference between a known error and a locked door. [links] The full chapter is free on cpabear.com, along with practice questions. [next] In the next video, we put the two worst reports side by side: an adverse opinion and a disclaimer of opinion. [date] See you there.
