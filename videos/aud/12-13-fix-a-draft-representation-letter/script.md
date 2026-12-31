---
number: 12.13
title: Fix a draft // representation letter
subtitle: What is missing, who signs, what date, and what a refusal does
bear: hub
voice: Rob
spoken: shine
strip: Date & signers | Core lines | Limits & list | Refusal
links: Written Representations: the chapter, practice questions, and a simulation
---

## Why every line in the letter matters (hook)

```screen
# One letter, __@ti1 six mistakes__ to fix
[left 38]
image five-audit-letters 1:1 w=480
[right]
big @rep __@rep2* Management representation letter__
list plain
- @c1 Confirms __@c1b management's responsibilities__ // for the financial statements
- @c2 Supports other evidence, // especially __@c2b management's intent__
- @c3 Required under both __@ai AICPA__ // and __@pc PCAOB__ standards
--- @nec
# __@ti2 Necessary__, but never enough alone
[left 38]
image letter-desk 1:1 w=460
[right]
list
- (v@n1) @n1 Required on every audit // for a __@n1b clean opinion__
- (x@n2) @n2 __@n2b=yellow* Never replaces__ audit procedures // like confirmations or counts
- (v@n3) @n3 Contradicts other evidence? // __@n3b* Investigate first__, never trust the letter
--- @cli
# Meet __@ti3 Grizzly Tech Corp.__
[left 38]
image office 1:1 w=460
[right]
big Grizzly Tech Corp.
list plain
- @g1 Private sensor maker audited by // __@g1b Bear Partners LLP__ (AICPA / GAAS)
- @g2 Comparative statements: // __@g2b* Year 1 and Year 2__
- @g3 A draft letter came back with // __@g3b=yellow six serious defects__
```

Near the end of an audit, management signs [rep] the [rep2] management representation letter. [c1] It puts [c1b] management's responsibilities in writing, [c2] and supports other evidence on matters like [c2b] intent, such as holding a bond to maturity. [c3] Both [ai] American Institute of Certified Public Accountants, or AICPA, rules and [pc] Public Company Accounting Oversight Board, or PCAOB, rules require it. Today we'll fix one draft with [ti1] six mistakes. [nec] First remember its role: [ti2] necessary, never sufficient. [n1] You can't issue a [n1b] clean opinion without it. [n2] Yet it [n2b] never replaces confirmations or inventory counts. [n3] If a line conflicts with our evidence, we [n3b] investigate first. [cli] Meet our client, [ti3] Grizzly Tech Corp. [g1] It's a private sensor maker audited by [g1b] Bear Partners LLP under AICPA Generally Accepted Auditing Standards, or GAAS. [g2] Our report covers [g2b] Year 1 and Year 2. [g3] A draft came back from management with [g3b] six serious defects. [title] Today we'll [draft] inspect the draft, fix [dates] the date, periods, and signers, add [core] the core lines, fix [limits] the materiality trap and error list, walk through [refuse] refusals, and check [issuer] issuer rules.

## Inspect the flawed draft (draft)

```screen
# First three defects: __@ti1 header, date, and scope__
[left 58]
doc Draft Letter (Top) ;; On Bear Partners LLP letterhead
- @d1 To: __@d1b=line Board of Directors__
- @d2 Date: __@d2b=line December 31, Year 2__
- @d3 Scope: Financial statements for __@d3b=line Year 2 only__
[right]
list numbers
- @d1 Wrong __@l1 letterhead__ and addressee
- @d2 Wrong __@l2 date__
- @d3 Missing __@l3 Year 1__
--- @d4
# Last three defects: __@ti3 fraud, list, and signer__
[left 58]
doc Draft Letter (Bottom) ;; Management edits
- @d4 No __@d4b=line material fraud__ involving management
- @d5 Disputed warranty error __@d5b=line removed__
- @d6 Signed: __@d6b=line Division Controller__
[right]
list plain
- @d4 4. Bad __@l4 fraud qualifier__
- @d5 5. Missing __@l5 error item__
- @d6 6. Wrong __@l6 signer__
--- @top
# Fix 1: __@ti2 whose letter__ is this?
buckets h=180
- @t1 ![letter] What the draft shows
  - @t1 Bear Partners LLP letterhead
  - @t1 Addressed to the __@t1b=yellow board__
- @t2 ![signing] What GAAS requires
  - @t2 __@t2b* Grizzly Tech Corp. letterhead__
  - @t2 Addressed __@t2c* to the auditor__
text @t3 The auditor drafts it, but __@t3b management owns it__
```

Inspect [ti1] the top of the draft first. [d1] It sits on Bear Partners letterhead addressed to the [d1b] board of directors: [l1] wrong letterhead and addressee. [d2] It's dated [d2b] December 31, Year 2: [l2] wrong date. [d3] It covers [d3b] Year 2 only: [l3] missing Year 1. [d4] Now look at the [ti3] bottom half. Management inserted [d4b] "material" before management fraud: [l4] bad qualifier. [d5] They [d5b] removed a disputed warranty error from the summary: [l5] missing item. [d6] And only the [d6b] division controller signed: [l6] wrong signer. [top] Start with Fix 1: [ti2] whose letter is this? [t1] The draft sits on our firm letterhead addressed to the [t1b] board. [t2] Even though the auditor writes the draft, the letter goes on [t2b] Grizzly Tech Corp. letterhead and is addressed [t2c] to the auditor, Bear Partners LLP. [t3] [t3b] Management owns this letter to us.

## Fix the date, periods, and signers (dates)

```screen
# Fix 2: __@ti1 date it on the report date__
strip 1
timeline -30..85 pad=0
- @yr year gray -30..0 Year 2
- @yr year gray 0..85 Year 3
- @b1 0 w=260 __@b1b Dec 31__ ;; Balance sheet
- @b2 67 w=260 __@b2b* March 8__ ;; Report date
- @b3 78 ^ w=260 __@b3b March 15__ ;; Release date
- @s1 span gray -30..0 Draft stops here
- @s2 span green row=2 -30..67 Required (AICPA & PCAOB): __@s2b* March 8__
text @gap December 31 leaves __@gap2=yellow nine weeks__ of subsequent events uncovered
--- @late
# What if management __@ti2 signs four days late__?
timeline 60..84 pad=0
- @lt1 67 w=260 March 8 ;; Fieldwork done
- @lt2 78 w=260 __@lt2b* March 12__ ;; Letter signed
- @lt3 span green 67..78 Extend search
note @ltn The report __@ltn2=yellow* cannot be dated earlier__ than the letter ;; Report date moves to __@ltn3* March 12__
--- @dual
# What if the report is __@ti6 dual-dated__?
buckets h=180
- @du1 ![letter] Nonissuer (AICPA / GAAS)
  - @du1 Must request letter as of __@du1b* second date__
  - @du1 Ask if earlier lines changed or // __@du1c other events__ occurred
- @du2 ![pcaob-board] Issuer (PCAOB)
  - @du2 Auditor __@du2b considers__ whether to // obtain an added representation
  - @du2 Focuses on the __@du2c dual-dated event__
--- @per
# Fix 3: __@ti3 every period__ in the report
[left 38]
image calendar 1:1 w=460
[right]
big Comparative report: Year 1 and Year 2
list plain
- @p1 Grizzly Tech Corp.'s CFO joined // in __@p1b April of Year 2__
- @p2 She says she cannot speak for Year 1
- @p3 Rule: current management covers // __@p3b* all periods reported on__
--- @sig
# Fix 6: __@ti4 who must sign__?
[left 38]
image signing 1:1 w=460
[right]
list
- (v@sg1) @sg1 __@sg1b* CEO and CFO__ (or equivalents) // with responsibility and knowledge
- (x@sg2) @sg2 Not a division controller // signing __@sg2b=yellow alone__
- (x@sg3) @sg3 Not outside legal counsel // (that is a __@sg3b separate letter__)
--- @qual
# May executives __@ti5 soften the opening__?
[left 58]
doc Acceptable Qualifier ;; Grizzly Tech Corp.
- @q1 We confirm, __@q1b=line* to the best of our__
- @q1 __@q1b=line* knowledge and belief__, having made
- @q2 such __@q2b inquiries__ as we considered
- @q2 necessary...
[right]
list plain
- @q3 __@q3b* Acceptable__ if signers have // proper responsibility
- @q4 Cannot use it to // __@q4b=yellow drop a required line__
```

Now Fix 2: [ti1] the date. [yr] Moving from Year 2 to Year 3, [b1] [b1b] December 31 is the balance sheet date, [b2] [b2b] March 8 is our report date, [b3] and [b3b] March 15 is the release date. [s1] Our draft stops at year-end. [gap] That leaves [gap2] nine weeks uncovered. [s2] Under both AICPA and PCAOB rules, the letter matches the auditor's report date, [s2b] March 8. [late] Watch a favorite exam twist: what if management [ti2] signs four days late? [lt1] Say fieldwork finishes March 8, [lt2] but executives sign [lt2b] March 12. [ltn] Because the letter is required evidence, the report [ltn2] cannot be dated earlier than the letter. The report date moves to [ltn3] March 12, [lt3] and we extend subsequent events procedures to March 12. [dual] What if you instead [ti6] dual-date a report for a single later event? [du1] For a nonissuer under AICPA GAAS, you must request written representations as of the [du1b] second date confirming whether any earlier line must change and whether any [du1c] other event belongs in the statements. [du2] For an issuer under PCAOB rules, the auditor [du2b] considers obtaining an extra representation covering the [du2c] dual-dated event. [per] Next is Fix 3: [ti3] the periods covered. [p1] Grizzly's CFO joined in [p1b] April of Year 2 [p2] and claims she can't sign for Year 1. [p3] No exception: current management covers [p3b] all periods reported on, both Year 1 and Year 2. [sig] That pairs with Fix 6: [ti4] who must sign? [sg1] Normally the [sg1b] CEO and CFO. [sg2] A division controller signing [sg2b] alone won't do, [sg3] and the lawyer's inquiry reply is a [sg3b] separate letter. [qual] Can executives [ti5] soften the opening? [q1] Yes: [q1b] "to the best of our knowledge and belief," [q2] after making [q2b] inquiries of division controllers. [q3] That wording is [q3b] acceptable, [q4] as long as they sign themselves and [q4b] drop no required line.

## Add the missing core lines (core)

```screen
# Four lines that __@ti1 hold up the audit__
strip 2
strip done 1 @cr0 March 8, Year 1-2, CEO + CFO
cards h=175
- @f1 ![notes] __@f1b* Fair // statements__ ;; Prepared under // U.S. GAAP
- @f2 ![locked-files] __@f2b* Internal // control__ ;; Designed and // maintained
- @f3 ![filing-cabinet] __@f3b* All records // and access__ ;; Given to the // auditor
- @f4 ![ledger] __@f4b* Every // transaction__ ;; Recorded in // the books
--- @cdoc
# Exact wording of __@ti5 the core duties__
doc Management's Responsibilities ;; Grizzly Tech Corp.
- @cd1 We have __@cd1b=line fulfilled our responsibilities__ for preparation // and fair presentation in accordance with U.S. GAAP.
- @cd2 We have provided __@cd2b=line access to all information__ and // unrestricted access to persons within Grizzly Tech Corp.
- @cd3 __@cd3b=line All transactions have been recorded__ and reflected.
--- @req1
# Required lines: __@ti2 fraud and laws__
[left 38]
image gavel 1:1 w=460
[right]
list plain
- @rq1 Controls to __@rq1b prevent and detect fraud__
- @rq2 Results of management's // __@rq2b fraud risk assessment__
- @rq3 Known or suspected fraud, // plus __@rq3b* allegations__ from anyone
- @rq4 Known or suspected __@rq4b noncompliance__ // with laws affecting statements
--- @req2
# Required lines: __@ti3 five account areas__
cards h=165
- @a1 ![checklist] __@a1b Uncorrected // errors__ ;; Summary // attached
- @a2 ![lawyer] __@a2b Lawsuits // and claims__ ;; Accounted // and disclosed
- @a3 ![scale] __@a3b Accounting // estimates__ ;; Reasonable // methods
- @a4 ![related-party-hidden-string] __@a4b Related // parties__ ;; All identities // disclosed
- @a5 ![calendar] __@a5b Subsequent // events__ ;; Adjusted or // disclosed
--- @opt
# What is __@ti4 optional__ in the letter?
[left 38]
image notes-check 1:1 w=460
[right]
list
- (v@op1) @op1 An agreed __@op1b* exception floor__ // (here $15,000) is optional
- (x@op2) @op2 Never optional: core lines, // fraud, or __@op2b=yellow five account areas__
- (v@op3) @op3 Add extra lines when needed, // like __@op3b going concern plans__
```

[cr0] Now check what the draft missed. Every audit requires four core responsibility lines that [ti1] hold up the audit. [f1] Preparing [f1b] fair statements under GAAP. [f2] Designing and maintaining [f2b] internal control. [f3] Giving [f3b] all records and unrestricted access. [f4] Recording [f4b] every transaction. [cdoc] Here is how [ti5] those core duties read. [cd1] Management confirms it [cd1b] fulfilled its responsibilities under GAAP, [cd2] provided [cd2b] access to all relevant information and staff, [cd3] and confirmed [cd3b] all transactions have been recorded. [req1] Next come required lines on [ti2] fraud and laws. [rq1] Controls to [rq1b] prevent and detect fraud, [rq2] management's [rq2b] fraud risk assessment, [rq3] known or suspected fraud plus [rq3b] allegations from employees, former staff, or regulators, [rq4] and known or suspected [rq4b] noncompliance with laws. [req2] Then come [ti3] five account areas. [a1] [a1b] Uncorrected misstatements are immaterial, with the summary attached. [a2] [a2b] Lawsuits and claims are disclosed. [a3] [a3b] Accounting estimates use appropriate methods. [a4] [a4b] Related parties are disclosed. [a5] [a5b] Subsequent events are adjusted or disclosed. [opt] What is [ti4] optional? [op1] A convenience [op1b] exception floor, like $15,000 here, can be dropped. [op2] Core lines, fraud, and the [op2b] five account areas cannot. [op3] Add extra lines when needed, such as [op3b] going concern plans.

## Fix the materiality trap and error list (limits)

```screen
# Fix 4: where __@ti1 "material"__ is banned
strip 3
strip done 2 @lm0 Core + fraud + 5 areas in
buckets h=180
- @m1 ![scale] May limit to material
  - @m1 __@m1b Lawsuits__ and claims
  - @m1 __@m1c Estimates__ and subsequent events
- @m2 ![boss] __@m2b=yellow* Never limit to material__
  - @m2 Management's responsibilities
  - @m2 Giving all records and access
  - @m2 Fraud by __@m2c=yellow* management__ or key control staff
--- @frd
# Why Grizzly Tech Corp.'s __@ti2 fraud line__ fails
[left 58]
doc Draft vs. Fixed ;; Fraud representation
- @fr1 Draft: No __@fr1b=yellow material__ fraud by management
- @fr2 Fixed: No knowledge of __@fr2b* any fraud__ by // management or key control staff
- @fr3 Others: only if __@fr3b material effect__
[right]
note @frn Management fraud matters at __@frn2=yellow* any dollar size__ ;; It undermines integrity across the whole audit
--- @dis
# Fix 5: the __@ti3 disputed $40,000__ stays on the list
stack max=300 Uncorrected misstatements ($110,000 total)
- @u1 gray 70 $70,000 ;; Two items accepted
- @u2 green 40 __@u2b $40,000__ ;; __@u2c* Disputed warranty__
stack max=300 Materiality ($300,000)
- @u3 gray 300 __@u3b $300,000__ ;; Overall audit materiality
--- @u4
# How to record __@ti5 management's disagreement__
[left 58]
doc Attached Summary Wording ;; Grizzly Tech Corp.
- @w1 "__@w1b=line We do not agree__ that item 3
- @w1 constitutes a misstatement because
- @w2 our warranty estimate is reasonable."
[right]
list plain
- @w3 Item __@w3b* stays on the summary__ // (all $110,000 evaluated)
- @w4 __@w4b* The auditor decides__ // what is a misstatement
--- @inc
# What if the letter __@ti4 contradicts__ our evidence?
[left 38]
image invoice 1:1 w=460
[right]
list numbers
- @in1 Perform procedures to // __@in1b* resolve the conflict__ first
- @in2 If unresolved, reevaluate // management's __@in2b integrity__
- @in3 Reconsider all other // representations and __@in3b the opinion__
```

[lm0] Now Fix 4: where [ti1] "material" is allowed and where it's banned. [m1] Once both sides agree on materiality, dollar limits can cover [m1b] lawsuits, [m1c] estimates, and subsequent events. [m2] They [m2b] never apply to management's responsibilities, providing all records, or fraud by [m2c] management or key control staff. [frd] That's why Grizzly's [ti2] draft fraud line fails. [fr1] Management slipped [fr1b] "material" in front of management fraud. [fr2] We fix it: no knowledge of [fr2b] any fraud by management or key control staff. [fr3] Only fraud by other staff uses a [fr3b] material effect cutoff. [frn] Management fraud matters at [frn2] any dollar size. [dis] Next is Fix 5: the [ti3] disputed warranty error. [u1] Grizzly accepts $70,000 of errors, [u2] but crossed off our [u2b] $40,000 [u2c] warranty understatement. [u3] Put it back: we evaluate all $110,000 against [u3b] $300,000 materiality. [u4] Here is how to handle [ti5] management's disagreement. [w1] They can add, [w1b] "We do not agree that item 3 is a misstatement [w2] because our estimate is reasonable." [w3] Yet the item [w3b] stays on the summary, [w4] because [w4b] the auditor decides what is a misstatement. [inc] One related trap: what if a signed line [ti4] contradicts our evidence? [in1] Never trust the letter over evidence, and don't immediately disclaim: [in1b] investigate to resolve the conflict first. [in2] If unresolved, reevaluate [in2b] integrity, [in3] other representations, and [in3b] the opinion.

## What a refusal does to the opinion (refuse)

```screen
# First three steps when management __@ti1 refuses__
strip 4
strip done 3 @rf0 Fraud + summary fixed
[left 38]
image signing-no 1:1 w=460
[right]
list numbers
- @s1 __@s1b Discuss__ the refusal with management
- @s2 Reevaluate management's __@s2b integrity__ // and reliability of all evidence
- @s3 Determine the effect on // __@s3b the audit opinion__
--- @aic
# Under AICPA (GAAS): __@ti2 which line__ is missing?
stairs
- @q1 Confirmed all four // __@q1b* core duties__? | @q1n No > __@q1x=yellow* Disclaim or withdraw__
- @q2 Do we __@q2b trust__ // those core lines? | @q2n No > __@q2x=yellow* Disclaim or withdraw__
- @q3 Provided the // __@q3b other lines__? | @q3n No > __@q3x* Qualify or disclaim__
- @q4 (end) Complete // letter
- @q5 (note) Qualified cannot fix // a core refusal
--- @cfo
# Example: CEO signs, __@ti3=yellow CFO refuses__
[left 38]
image board 1:1 w=460
[right]
list plain
- @cf1 CFO is responsible for // Grizzly Tech Corp.'s statements
- @cf2 Refuses over __@cf2b personal legal fears__
- @cf3 Core responsibility line is // __@cf3b=yellow missing__
- @cf4 Bear Partners LLP tells board, then // __@cf4b=yellow* disclaims or withdraws__
--- @othr
# Change one fact: refusal of __@ti4 another line__
[left 38]
image signpost 1:1 w=460
[right]
list plain
- @ot1 All four core duties are // __@ot1b signed and reliable__
- @ot2 Management refuses only one // specific line (e.g., __@ot2b an estimate__)
- @ot3 Weigh significance: __@ot3b* qualified__ // __@ot3b* opinion or disclaimer__
```

[rf0] Now suppose management pushes back and [ti1] refuses part of the fixed letter. Follow three steps. [s1] [s1b] Discuss the refusal with management. [s2] Reevaluate [s2b] integrity and the reliability of all evidence. [s3] Decide the effect on [s3b] the opinion. [aic] Under AICPA GAAS, it depends on [ti2] which line is missing. [q1] Did management confirm all four [q1b] core duties? [q1n] No means [q1x] disclaim or withdraw. [q2] Do we [q2b] trust those lines? [q2n] If serious integrity doubts say no, [q2x] disclaim or withdraw. [q3] Did they provide the [q3b] other lines? [q3n] No means [q3x] qualify or disclaim. [q4] Three yeses give a complete letter. [q5] Remember: a qualified opinion can never fix a core refusal, even with zero errors found. [cfo] Picture it: the CEO signs, [ti3] the CFO refuses [cf2] citing [cf2b] legal fears. [cf1] Because the CFO is responsible for the statements, [cf3] a core line is [cf3b] missing. [cf4] Bear Partners LLP tells the board and [cf4b] disclaims or withdraws. [othr] Change one fact: what if they refuse [ti4] another line? [ot1] If all four core lines are [ot1b] signed and reliable, [ot2] and management refuses only one item like [ot2b] an estimate, [ot3] we weigh its importance for a [ot3b] qualified opinion or disclaimer.

## Issuers and other engagements (issuer)

```screen
# Issuer financial statements __@ti1 under PCAOB__
strip done 4 @is0 Refusal rules mapped
[left 38]
image pcaob-board 1:1 w=460
[right]
big Any refused representation
list plain
- @p1 Scope limitation: __@p1b=yellow* no clean opinion__
- @p2 Ordinarily causes auditor to // __@p2b* disclaim or withdraw__
- @p3 Sometimes __@p3b qualified__, depending // on the line and circumstances
--- @icr
# Issuer integrated audit: __@ti4 stricter ICFR rule__
buckets h=180
- @ir1 ![signing-no] Refusing ICFR lines
  - @ir1 __@ir1b=yellow* Withdraw or disclaim only__
  - @ir1 Also reassess reliance on // financial statement letter
- @ir2 ![torn-report] Not allowed on ICFR
  - @ir2 __@ir2b=yellow* No qualified opinion__ // on internal control
--- @icf
# Extra lines in an __@ti2 integrated ICFR audit__
[left 38]
image locked-files 1:1 w=460
[right]
list plain
- @ic1 Evaluated ICFR against criteria // (like __@ic1b COSO__) with a conclusion
- @ic2 Did __@ic2b=yellow* not base__ assessment // on the auditor's tests
- @ic3 Disclosed __@ic3b all deficiencies__ // (marking significant ones and weaknesses)
- @ic4 Reported prior fixes and // __@ic4b post-year-end changes__
--- @oth
# Which __@ti3 other engagements__ need a letter?
buckets h=180
- @o1 ![letter] Representation letter required
  - @o1 Audits and __@o1b* reviews__ of statements
  - @o1 Attestation __@o1c* examinations and reviews__
- @o2 ![mailbox] __@o2b=yellow* No letter required__
  - @o2 Compilations (no assurance)
  - @o2 Preparations (no assurance)
```

[is0] Flip one fact: suppose Grizzly Tech Corp. were an issuer [ti1] under PCAOB standards. [p1] On financial statements alone, refusing a line is a scope limitation allowing [p1b] no clean opinion. [p2] It ordinarily leads to a [p2b] disclaimer or withdrawal, [p3] though [p3b] qualified can fit depending on the circumstances. [icr] In an integrated audit of internal control over financial reporting, or ICFR, the rule is [ti4] even stricter. [ir1] Refusing ICFR representations leaves only [ir1b] withdrawal or a disclaimer, and forces you to recheck the financial-statement letter. [ir2] There is [ir2b] no qualified opinion on ICFR. [icf] An [ti2] integrated ICFR audit also adds four lines. [ic1] Management evaluated ICFR against criteria like [ic1b] COSO. [ic2] It did [ic2b] not base its assessment on our tests. [ic3] It disclosed [ic3b] all deficiencies, flagging significant ones and material weaknesses. [ic4] And it reported prior fixes and [ic4b] post-year-end changes. [oth] Finally, which [ti3] other engagements need a letter? [o1] Assurance engagements do: audits, financial [o1b] reviews, interim reviews, and attestation [o1c] examinations and reviews. [o2] No-assurance work needs [o2b] no letter: compilations and preparations.

## The whole thing on one screen (recap)

```screen
# Fixing a representation letter __@ti1 in six lines__
strip off
recap
- @r1 :file-pen: Letterhead | Client letterhead, addressed __@z1* to the auditor__
- @r2 :calendar-check: Date | __@z2* Auditor's report date__ (report waits if signed late)
- @r3 :users: Signers and years | __@z3* CEO and CFO__, covering __@z3b* all periods reported on__
- @r4 :shield-alert: No material limit | Core duties, access, and __@z4=yellow* management fraud__
- @r5 :list-checks: Disputed error | __@z5* Stays on summary__; management may state reasons
- @r6 :ban: Core refusal | AICPA: __@z6=yellow* disclaim or withdraw__ (never qualified)
```

Here is how to fix any draft representation letter [ti1] in six lines. [r1] Put it on client letterhead, addressed [z1] to the auditor. [r2] Date it as of the [z2] auditor's report date; if management signs late, the report date moves too. [r3] Get signatures from the [z3] CEO and CFO covering [z3b] every period in the report. [r4] Never allow a materiality limit on core duties, access, or [z4] management fraud. [r5] Keep disputed misstatements [z5] on the attached summary, letting management add its reasons. [r6] And if management refuses a core responsibility line, [z6] disclaim an opinion or withdraw.

## Where to go next (outro)

A clean representation letter puts management on record for every period and right up to the report date, without replacing a single test of your own. [links] The full chapter is free on cpabear.com, along with practice questions and a simulation. [next] In the next video, we step past the release date to handle a test nobody did and a report reused in a stock offering. [date] See you there.
